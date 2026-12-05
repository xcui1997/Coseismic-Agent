"""Reproducible, non-blind comparison of a trial and its same-input baseline."""
from pathlib import Path
import hashlib, importlib.util, json
import numpy as np

M = Path(__file__).resolve().parent.parent
root = Path(__file__).resolve().parent
base = M / 'mandalay_bpff_expanded_20261204/events/us7000pn9s/ff/runs_consumer_v2/NP2/B_seed-7'
trial = root / 'events/us7000pn9s/ff/runs_consumer_v2/NP2/B_seed-7'

def hashfile(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def read_obs(path):
    lines = iter(path.read_text().splitlines()); records=[]
    for line in lines:
        if not line.strip(): continue
        assert line.startswith('name: ')
        name=line.split(': ',1)[1]; ch=next(lines).split(': ',1)[1]; dt=float(next(lines).split(': ',1)[1]); n=int(next(lines).split(': ',1)[1]); length=int(next(lines).split(': ',1)[1]); assert next(lines).strip()=='data:'
        records.append((name,ch,dt,length,np.fromiter((float(next(lines)) for _ in range(n)),dtype=float,count=n)))
    return records
def read_syn(path):
    lines=iter(path.read_text().splitlines()); result=[]
    for line in lines:
        if not line.strip(): continue
        header=line.split(); assert len(header)==4
        n=int(header[0]); dt=float(header[1]); name=header[2]; ch=header[3]
        result.append((name,ch,dt,np.fromiter((float(next(lines).split()[0]) for _ in range(n)),dtype=float,count=n)))
    return result
def metrics(run):
    out={}
    for kind in ('body','surf'):
        obs=read_obs(run/f'waveforms_{kind}.txt'); syn=read_syn(run/f'synthetics_{kind}.txt')
        assert len(obs)==len(syn)
        for a,b in zip(obs,syn):
            name,ch,dt,n,x=a; name2,ch2,dt2,y=b
            assert name==name2 and abs(dt-dt2)<1e-5 and ch2==('P' if ch=='BHZ' else 'SH')
            n=min(n,len(x),len(y));x=x[:n];y=y[:n]
            key=({'BHZ':'P','BHT':'SH'} if kind=='body' else {'BHZ':'Rayleigh','BHT':'Love'})[ch]
            corr=float(np.corrcoef(x,y)[0,1]); err=float(np.linalg.norm(x-y)/max(np.linalg.norm(x),1e-30))
            out.setdefault(key,[]).append({'station':name,'component':ch,'corr':corr,'relative_l2':err})
    return out

assert json.loads((trial/'RUN_STATUS.json').read_text())['status']=='completed_conditional_native'
bindings={}
for f in ['tensor_info.json','tele_waves.json','surf_waves.json','sampling_filter.json','annealing.txt','waveforms_body.txt','waveforms_surf.txt','instrumental_response.txt','channels_body.txt','channels_surf.txt','wavelets_body.txt','wavelets_surf.txt']:
    bindings[f]={'baseline':hashfile(base/f),'trial':hashfile(trial/f)}
    bindings[f]['identical']=bindings[f]['baseline']==bindings[f]['trial']
def raw_points(run,columns):
    rows=[]
    for line in (run/'point_sources.txt').read_text().splitlines():
        vals=line.split()
        if len(vals)==7: rows.append([float(v) for v in vals])
    return np.asarray(rows).reshape(7,columns,-1,7)
x=raw_points(base,90); y=raw_points(trial,90)
xyz_diff=float(np.max(np.abs(x[:,:,:,:3]-y[:,:,:,:3])))
time_diff=float(np.max(np.abs(x[:,:,:,4]-y[:,:,:,4])))
assert xyz_diff<1e-8 and time_diff<1e-8
spec=importlib.util.spec_from_file_location('overlay', M/'implementation/bpff_plot_overlay_v2.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
results={}
for label,run in [('baseline',base),('trial',trial)]:
    models,_=mod.ff_model(run); t,rate,q=mod.moment_rate(models); m=models[0];s=m['slip'];a=s>=.2*np.max(s)
    np.savez_compressed(root/f'{label}_moment_rate.npz',time_s=t,moment_rate_Nm_s=rate)
    cumulative=np.cumsum(rate)*(t[1]-t[0]); cumulative/=cumulative[-1]; q['t90_s']=float(np.interp(.90,cumulative,t)); q['cumulative_moment_fraction_at_90s']=float(np.interp(90,t,cumulative)); q['t99_s']=float(np.interp(.99,cumulative,t)); q['t99_minus_t05_s']=q['t99_s']-q['t05_s']
    mom=m['rows'][:,10].reshape(s.shape); total=mom.sum(); boundary=np.zeros(s.shape,dtype=bool); boundary[0,:]=boundary[-1,:]=True; boundary[:,0]=boundary[:,-1]=True
    q.update(outer_boundary_moment_fraction=float(mom[boundary].sum()/total), south_edge_moment_fraction=float(mom[:,0].sum()/total), north_edge_moment_fraction=float(mom[:,-1].sum()/total), upper_edge_moment_fraction=float(mom[0,:].sum()/total), lower_edge_moment_fraction=float(mom[-1,:].sum()/total))
    mets=metrics(run)
    results[label]={'grid':m['seg'], 'peak_slip_m':float(s.max()), 'active_edge_20pct':{'first':int(a[:,0].sum()),'last':int(a[:,-1].sum()),'upper':int(a[0,:].sum()),'lower':int(a[-1,:].sum())}, 'moment_rate':q, 'last_positive_s':float(t[rate>0][-1]), 'waveform_metrics':{k:{'n':len(rows),'median_correlation':float(np.median([r['corr'] for r in rows])),'median_relative_l2':float(np.median([r['relative_l2'] for r in rows]))} for k,rows in mets.items()},'per_trace':mets,'solution_sha256':hashfile(run/'Solucion.txt')}
    (root/f'{label}_metrics.json').write_text(json.dumps(results[label],indent=2)+'\n')
out={'status':'diagnostic search-cap sensitivity only; source provenance unknown; HELD', 'input_identity':bindings,'common_cells_test':{'old_shape':list(x.shape),'new_shape':list(y.shape),'new_common_column_slice':'0:90','max_abs_xyz_difference':xyz_diff,'max_abs_reference_time_difference_s':time_diff},'results':results}
(root/'COMPARISON.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps({'identity':{k:v['identical'] for k,v in bindings.items()},'results':{k:{x:y for x,y in v.items() if x!='per_trace'} for k,v in results.items()}},indent=2))
