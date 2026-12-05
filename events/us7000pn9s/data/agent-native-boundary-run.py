#!/usr/bin/env python3
"""Run the existing Coseismic Agent FF boundary gate in a new isolated workspace."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil

p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--model',type=Path,required=True)
p.add_argument('--geometry',type=Path,required=True)
p.add_argument('--work-dir',type=Path,required=True,help='A NEW empty directory, never a real FF workspace')
p.add_argument('--output',type=Path,required=True)
a=p.parse_args()
# Do not allow an actual work directory or previous run to be overwritten.
a.work_dir.mkdir(parents=True,exist_ok=False)
from coseismic_agent.workspace.layout import build_event_workspace
from coseismic_agent.ff.boundary_gate import write_ff_boundary_extension_gate
ws=build_event_workspace(a.work_dir,'us7000pn9s')
ws.ff_project.mkdir(parents=True)
shutil.copy2(a.model,ws.ff_project/'Solution.txt')
shutil.copy2(a.geometry,ws.ff_project/'segments_data.json')
result=write_ff_boundary_extension_gate(ws,selected_plane='NP2')
shutil.copy2(result,a.output)
sha=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
print(json.dumps({'native_gate':str(a.output),'model_sha256':sha(a.model),'geometry_sha256':sha(a.geometry),'isolated_workspace':str(ws.root)},indent=2))
