"""Audit actual cell-by-cell moment tail and native rupture-time clipping."""
from pathlib import Path
import csv, hashlib, importlib.util, json
import numpy as np
root=Path(__file__).resolve().parent;M=root.parent
run=root/'events/us7000pn9s/ff/runs_consumer_v2/NP2/B_seed-7'
spec=importlib.util.spec_from_file_location('overlay',M/'implementation/bpff_plot_overlay_v2.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
m=mod.ff_model(run)[0][0]; s=m['seg'];ns=s['stk_subfaults'];nd=s['dip_subfaults']
points=[]
for line in (run/'point_sources.txt').read_text().splitlines():
    vals=line.split()
    if len(vals)==7:points.append([float(x) for x in vals])
p=np.asarray(points).reshape(nd,ns,-1,7)[:,:,4,:]
dt=.01;box=np.ones(max(1,int(max(s['delta_strike'],s['delta_dip'])/dt/s['rupture_vel'])));box/=len(box)
rows=[]
for j in range(nd):
    for i in range(ns):
        a=m['rows'][j*ns+i];t0,r,f,moment=[float(a[k]) for k in [7,8,9,10]];moment*=1e-7
        k=np.r_[(1-np.cos(np.pi*np.arange(0,r,dt)/r))/(r+f),(1+np.cos(np.pi*np.arange(0,f,dt)/f))/(r+f)]
        shape=np.convolve(box,k);tc=int(t0/dt)*dt+np.arange(len(shape))*dt
        after=float(shape[tc>=90].sum()/shape.sum());dist=float(p[j,i,3])
        rows.append(dict(row=j,column=i,latitude=float(p[j,i,0]),longitude=float(p[j,i,1]),depth_km=float(p[j,i,2]),along_strike_km=float(m['s'][i]),slip_m=float(m['slip'][j,i]),moment_Nm=moment,onset_s=t0,rise_s=r,fall_s=f,reference_distance_km=dist,ref_time_s=dist/float(s['rupture_vel']),earliest_time_s=dist/float(s['max_vel']),latest_time_s=dist/float(s['min_vel']),moment_after_90_Nm=moment*after))
with (root/'TAIL_AUDIT_CELLS.csv').open('w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
total=sum(a['moment_Nm'] for a in rows);tail=sum(a['moment_after_90_Nm'] for a in rows)
groups={}
for label,fn in [('north_side',lambda x:x['along_strike_km']>0),('south_side',lambda x:x['along_strike_km']<0),('north_outer_column',lambda x:x['column']==ns-1),('south_outer_column',lambda x:x['column']==0),('bottom_row',lambda x:x['row']==nd-1),('onset_ge_90',lambda x:x['onset_s']>=90),('onset_ge_140',lambda x:x['onset_s']>=140),('onset_ge_160',lambda x:x['onset_s']>=160)]:
    rr=[x for x in rows if fn(x)];groups[label]={'cell_count':len(rr),'fraction_of_total_moment':sum(x['moment_Nm'] for x in rr)/total,'fraction_of_post90_moment':sum(x['moment_after_90_Nm'] for x in rr)/tail}
clipping={}
for cap in [110,180]:
    clipping[str(cap)]={}
    for k in ['ref_time_s','earliest_time_s','latest_time_s']:
        rr=[x for x in rows if x[k]>cap];clipping[str(cap)][k]={'cells':len(rr),'fraction_cells':len(rr)/len(rows),'fraction_expanded180_solution_moment':sum(x['moment_Nm'] for x in rr)/total,'fraction_expanded180_solution_post90_moment':sum(x['moment_after_90_Nm'] for x in rr)/tail}
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
top=sorted(rows,key=lambda x:x['moment_after_90_Nm'],reverse=True)[:12]
o={'status':'diagnostic; bounds and cell metrics depend on 180 s run and do not establish physical late rupture','grid':f'{ns}x{nd}','total_moment_Nm':total,'moment_after_90_fraction':tail/total,'groups':groups,'clipping':clipping,'top_post90_cells':top,'onset_max_s':max(x['onset_s'] for x in rows),'rise_range_s':[min(x['rise_s'] for x in rows),max(x['rise_s'] for x in rows)],'fall_range_s':[min(x['fall_s'] for x in rows),max(x['fall_s'] for x in rows)],'semantics':'Per-cell post90 contribution uses same asymmetric-cosine+boxcar kernel as displayed moment rate. Fortran clips dist/v_ref, dist/v_max, dist/v_min independently at native t_latest; clip counts reflect central point and 110 s hypothetical bound on this grid, not an extrapolated 110 s solution. t_latest is rupture-onset reference/bound, not a final STF cutoff.','inputs_sha256':{str(run/f):sha(run/f) for f in ['Solucion.txt','segments_data.json','point_sources.txt','annealing.txt']}}
(root/'TAIL_AUDIT.json').write_text(json.dumps(o,indent=2)+'\n');print(json.dumps(o,indent=2))
