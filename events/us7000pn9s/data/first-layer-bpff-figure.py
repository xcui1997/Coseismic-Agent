"""Render the Mandalay saved-model comparison; this does not run an inversion.

Run from any directory with Python, numpy, matplotlib, and scipy available. Inputs
are the archived geometry, qualified displayed BP peaks, three saved model STF
CSVs, and their metrics. Grid corners are reconstructed from native point-source
centres; first-layer-bpff-inputs.json binds them to the solution files.
"""
from pathlib import Path
import csv
import json
import hashlib
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
from matplotlib.colors import Normalize
from matplotlib.lines import Line2D

base=Path(__file__).resolve().parent
figdir=base.parent/'figures'
geometry=np.load(base/'first-layer-bpff-geometry.npz')
with (base/'bp-displayed-peaks.csv').open(newline='') as f:
    peaks=[x for x in csv.DictReader(f) if x['basic_quality_full']=='True' and x['array'] in ('AU','EU')]
models=[]
for key,metrics in [('original','agent-ff-original-metrics.json'),('expanded_180','agent-ff-expanded-metrics.json'),('expanded_110','agent-ff-duration-110-metrics.json')]:
    lat=geometry[f'{key}_latitude'];lon=geometry[f'{key}_longitude'];slip=geometry[f'{key}_slip']
    assert lat.shape==lon.shape==(slip.shape[0]+1,slip.shape[1]+1)
    models.append((key,lat,lon,slip,json.loads((base/metrics).read_text())))

def perimeter(lat,lon):
    return np.r_[np.c_[lon[0,:],lat[0,:]],np.c_[lon[1:,-1],lat[1:,-1]],np.c_[lon[-1,-2::-1],lat[-1,-2::-1]],np.c_[lon[-2:0:-1,0],lat[-2:0:-1,0]],np.array([[lon[0,0],lat[0,0]]])]

old=perimeter(models[0][1],models[0][2]);expanded=perimeter(models[1][1],models[1][2])
fig=plt.figure(figsize=(18,10),layout='constrained')
grid=fig.add_gridspec(2,3,height_ratios=[1.35,.70]); maps=[fig.add_subplot(grid[0,i]) for i in range(3)]; stf=fig.add_subplot(grid[1,:])
slipnorm=Normalize(0,max(float(m[3].max()) for m in models)); timenorm=Normalize(0,120)
for ax, (key,lat,lon,slip,metrics) in zip(maps,models):
    polygons=[]
    for j in range(slip.shape[0]):
        for i in range(slip.shape[1]):
            polygons.append([[lon[j,i],lat[j,i]],[lon[j,i+1],lat[j,i+1]],[lon[j+1,i+1],lat[j+1,i+1]],[lon[j+1,i],lat[j+1,i]]])
    pc=PolyCollection(polygons,array=slip.ravel(),cmap='magma_r',norm=slipnorm,edgecolors='none',zorder=2); ax.add_collection(pc)
    ax.plot(old[:,0],old[:,1],color='#cd3636',ls='--',lw=1.4,zorder=4)
    ax.plot(expanded[:,0],expanded[:,1],color='#146aa0',ls=':',lw=1.6,zorder=4)
    for name,marker in [('EU','^'),('AU','s')]:
        a=[p for p in peaks if p['array']==name]
        ax.scatter([float(p['longitude']) for p in a],[float(p['latitude']) for p in a],c=[float(p['source_center_s']) for p in a],cmap='viridis',norm=timenorm,marker=marker,s=19,linewidths=.18,edgecolors='k',zorder=5)
    ax.scatter([95.9363],[22.011],marker='*',c='#ffd34c',edgecolors='black',s=120,zorder=6)
    ax.set(xlim=(93.6,98.6),ylim=(18.3,23.7),xlabel='Longitude (°E)',ylabel='Latitude (°N)',title={'original':'Original NP2: 35 × 7','expanded_180':'Trial: 90 × 7; 180 s onset bound','expanded_110':'Trial: 90 × 7; 110 s onset bound'}[key])
    ax.set_aspect(1/np.cos(np.deg2rad(22)));ax.grid(alpha=.15)
legend=[Line2D([0],[0],color='#cd3636',ls='--',label='Original grid boundary'),Line2D([0],[0],color='#146aa0',ls=':',label='Expanded grid boundary'),Line2D([0],[0],marker='^',color='none',markerfacecolor='#247a77',markeredgecolor='black',label='EU BP'),Line2D([0],[0],marker='s',color='none',markerfacecolor='#247a77',markeredgecolor='black',label='AU BP'),Line2D([0],[0],marker='*',color='none',markerfacecolor='#ffd34c',markeredgecolor='black',label='Epicentre')]
maps[0].legend(handles=legend,loc='upper right',fontsize=6.5,framealpha=.9)
fig.colorbar(plt.cm.ScalarMappable(norm=slipnorm,cmap='magma_r'),ax=maps,orientation='horizontal',fraction=.032,pad=.07,shrink=.65,label='Model slip (m); native subfault geometry')
fig.colorbar(plt.cm.ScalarMappable(norm=timenorm,cmap='viridis'),ax=maps,orientation='horizontal',fraction=.032,pad=.02,shrink=.65,label='BP native window center (s; uncalibrated)')
for (key,_,_,_,metrics),filename,color,label in zip(models,['agent-ff-original-moment-rate.csv','agent-ff-expanded-moment-rate.csv','agent-ff-duration-110-rate.csv'],['#a5462a','#874c96','#176e8b'],['Original 35 × 7','Expanded 90 × 7; 180 s bound','Expanded 90 × 7; 110 s bound']):
    values=np.genfromtxt(base/filename,delimiter=',',names=True); q=metrics['moment_rate'];t=values['time_s'];rate=values['moment_rate_Nm_s']/1e19
    stf.plot(t,rate,color=color,lw=2,label=f"{label}: t95 {q['t95_s']:.1f} s; cumulative at 90 s {q['cumulative_moment_fraction_at_90s']*100:.1f}%")
    stf.axvline(q['t95_s'],color=color,ls='--',lw=.9)
stf.axvline(90,color='#777777',lw=.8,ls=':',label='90 s reference')
stf.set(xlim=(0,185),ylim=(0,3.05),xlabel='Time from FF model origin (s)',ylabel='Moment rate (10¹⁹ N m/s)',title='Model moment rate (dashed: model t95)');stf.grid(alpha=.16);stf.legend(loc='upper center',bbox_to_anchor=(.5,-.26),ncol=2,fontsize=9,frameon=False)
fig.suptitle('BP–FF diagnostic: original grid and user-guided correction trial',fontsize=15)
fig.text(.01,-.07,'Later supervised sensitivity runs, NOT historical autonomous Agent correction. Input provenance unknown; all models HELD.\nBP windows overlap, times are uncalibrated, and guided trial geometry. The 110 s bound is not a measured end; it clips the earliest-time speed bounds of 11 cells.',fontsize=9)
figdir.mkdir(exist_ok=True)
for suffix,path in [('png',figdir/'agent_first_layer_bpff_correction.png'),('pdf',base/'agent-first-layer-bpff-correction.pdf')]:fig.savefig(path,dpi=180,bbox_inches='tight')
plt.close(fig)
inputs=['first-layer-bpff-geometry.npz','bp-displayed-peaks.csv','agent-ff-original-moment-rate.csv','agent-ff-duration-110-rate.csv','agent-ff-expanded-moment-rate.csv','agent-ff-original-metrics.json','agent-ff-expanded-metrics.json','agent-ff-duration-110-metrics.json','first-layer-bpff-inputs.json','first-layer-bpff-figure.py']
manifest={'status':'saved models, user-guided sensitivity, source provenance unknown, HELD','inputs':{n:hashlib.sha256((base/n).read_bytes()).hexdigest() for n in inputs},'outputs':{str(p.relative_to(base.parent)):hashlib.sha256(p.read_bytes()).hexdigest() for p in [figdir/'agent_first_layer_bpff_correction.png',base/'agent-first-layer-bpff-correction.pdf']},'caveats':['historical autonomous first-layer run did not produce this trial','BP timing uncalibrated; geometry selected after viewing BP, not independent validation','110 s is onset search bound, not physical termination','south-edge improvement does not cure lower-edge truncation or degraded body-wave fits']}
(base/'first-layer-bpff-figure-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
