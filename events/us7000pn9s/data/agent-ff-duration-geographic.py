"""Plot geographic BP / original and enlarged NP2, with separate model STF panel."""
from pathlib import Path
import csv
import importlib.util
import json
import subprocess
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
from matplotlib.colors import Normalize
from matplotlib.lines import Line2D

root=Path(__file__).resolve().parent; M=root.parent
base=M/'mandalay_bpff_expanded_20261204/events/us7000pn9s/ff/runs_consumer_v2/NP2/B_seed-7'
trial=root/'events/us7000pn9s/ff/runs_consumer_v2/NP2/B_seed-7'
peaks=M.parent/'event_review_magnitude_20261203/13_us7000pn9s/public/data/bp-displayed-peaks.csv'
spec=importlib.util.spec_from_file_location('overlay',M/'implementation/bpff_plot_overlay_v2.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
models=[(name,mod.ff_model(path)[0][0]) for name,path in [('180s cap',base),('110s cap',trial)]]
comparison=json.loads((root/'COMPARISON.json').read_text())
assert json.loads((trial/'RUN_STATUS.json').read_text())['status']=='completed_conditional_native'
with peaks.open(newline='') as f: bp=[r for r in csv.DictReader(f) if r['basic_quality_full']=='True']
fig=plt.figure(figsize=(13,11.8),layout='constrained'); gs=fig.add_gridspec(2,2,height_ratios=[1.7,1])
maps=[fig.add_subplot(gs[0,i]) for i in range(2)]; stf=fig.add_subplot(gs[1,:]);norm=Normalize(0,max(np.max(m['slip']) for _,m in models))
tnorm=Normalize(0,120)
region=[93.6,98.6,18.3,23.7]
coast=subprocess.run(['gmt','coast','-R93.6/98.6/18.3/23.7','-M','-Dl','-W'],capture_output=True,text=True)
segs=[];b=[]
for line in coast.stdout.splitlines():
    if line.startswith('>'):
        if b: segs.append(np.array(b));b=[]
    else:
        try: b.append([float(q) for q in line.split()[:2]])
        except ValueError: pass
if b:segs.append(np.array(b))

old=models[0][1]; oldborder=np.concatenate([np.column_stack((old['longitude'][0,:],old['latitude'][0,:])),np.column_stack((old['longitude'][1:,-1],old['latitude'][1:,-1])),np.column_stack((old['longitude'][-1,-2::-1],old['latitude'][-1,-2::-1])),np.column_stack((old['longitude'][-2:0:-1,0],old['latitude'][-2:0:-1,0])),np.array([[old['longitude'][0,0],old['latitude'][0,0]]])])
for ax,(name,m) in zip(maps,models):
    polys=[]
    for j in range(m['slip'].shape[0]):
        for i in range(m['slip'].shape[1]):
            polys.append([[m['longitude'][j,i],m['latitude'][j,i]], [m['longitude'][j,i+1],m['latitude'][j,i+1]], [m['longitude'][j+1,i+1],m['latitude'][j+1,i+1]], [m['longitude'][j+1,i],m['latitude'][j+1,i]]])
    pc=PolyCollection(polys,array=m['slip'].ravel(),norm=norm,cmap='magma_r',edgecolors='none',zorder=2);ax.add_collection(pc)
    for line in segs: ax.plot(line[:,0],line[:,1],color='#9eaaa8',lw=.5,zorder=0)
    ax.plot(oldborder[:,0],oldborder[:,1],color='#d63730',lw=1.2,ls='--',zorder=4)
    for array,marker in [('EU','^'),('AU','s')]:
        rr=[r for r in bp if r['array']==array]
        ax.scatter([float(r['longitude']) for r in rr],[float(r['latitude']) for r in rr],c=[float(r['source_center_s']) for r in rr],
            cmap='viridis',norm=tnorm,marker=marker,edgecolors='k',linewidths=.15,s=24,alpha=.83,zorder=5)
    ax.scatter([95.9363],[22.011],marker='*',s=110,c='#ffd257',edgecolors='black',zorder=6)
    ax.set(xlim=region[:2],ylim=region[2:],xlabel='Longitude (°E)',ylabel='Latitude (°N)',title=f'{name} NP2: {m["seg"]["stk_subfaults"]}×{m["seg"]["dip_subfaults"]} cells')
    ax.set_aspect(1/np.cos(np.deg2rad(22)));ax.grid(alpha=.14)
handles=[Line2D([0],[0],marker=m,color='none',markerfacecolor='#357487',markeredgecolor='k',label=a,markersize=7) for a,m in [('EU','^'),('AU','s')]]
handles+=[Line2D([0],[0],color='#d63730',ls='--',label='180s cap grid boundary')]
maps[0].legend(handles=handles,loc='lower left',framealpha=.9,fontsize=8)
fig.colorbar(plt.cm.ScalarMappable(norm=norm,cmap='magma_r'),ax=maps,orientation='horizontal',fraction=.036,pad=.07,shrink=.6,label='NP2 slip (m)')
fig.colorbar(plt.cm.ScalarMappable(norm=tnorm,cmap='viridis'),ax=maps,orientation='horizontal',fraction=.035,pad=.02,shrink=.6,label='BP native window center (s; uncalibrated)')
for name,_ in models:
    key={'180s cap':'baseline','110s cap':'trial'}[name];z=np.load(root/(key+'_moment_rate.npz'));q=comparison['results'][key]['moment_rate']
    col={'180s cap':'#9d4a26','110s cap':'#166f8b'}[name]
    stf.plot(z['time_s'],z['moment_rate_Nm_s']/1e19,lw=2,color=col,label=f"{name}: t90={q['t90_s']:.1f}s, t95={q['t95_s']:.1f}s, t99={q['t99_s']:.1f}s; at 90s: {100*q['cumulative_moment_fraction_at_90s']:.1f}%")
    stf.axvline(q['t95_s'],color=col,ls='--',lw=1)
stf.set(xlabel='Time from FF model origin (s)',ylabel='Moment rate (10¹⁹ N m/s)',title='Panel 2  |  Model moment-rate functions; dashed lines mark t95')
stf.grid(alpha=.18);stf.set_ylim(top=stf.get_ylim()[1]*1.35);stf.legend(loc='upper left',frameon=False)
fig.suptitle('Panel 1  |  Mandalay BP and user-guided onset cap sensitivity (NP2, seed −7)',fontsize=15)
fig.text(.01,-.01,'BP points pass the displayed noise and spatial gates; no BP time calibration or independent resolution is established. 110s bounds cap rupture-time search; not an observed end time.',fontsize=9)
for ext in ['png','pdf']:fig.savefig(root/f'FF_BP_DURATION_GEOGRAPHIC.{ext}',dpi=190,bbox_inches='tight')
plt.close(fig)
