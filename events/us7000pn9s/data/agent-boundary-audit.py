#!/usr/bin/env python3
"""Recompute the saved NP2 edge and displayed BP along-strike diagnostic.

Run in this directory with Python 3: python3 agent-boundary-audit.py
The windows overlap, and projection outside the grid is not a 2-D polygon test.
"""
from pathlib import Path
import csv
import hashlib
import json

here = Path(__file__).resolve().parent
model = here / 'ff-np2.txt'
geometry = here / 'ff-np2-geometry.json'
peaks = here / 'bp-displayed-peaks.csv'
text = model.read_text()
header = '#Lat. Lon. depth slip rake strike dip t_rup t_ris t_fal mo'
rows = [[float(x) for x in line.split()] for line in text.split(header, 1)[1].splitlines() if line.strip() and not line.lstrip().startswith('#')]
segment = json.loads(geometry.read_text())['segments'][0]
nx, ny = segment['stk_subfaults'], segment['dip_subfaults']
assert len(rows) == nx * ny
# Solucion.txt native order is down-dip rows of along-strike cells.
slip_south = [rows[i*nx][3] / 100 for i in range(ny)]
south_moment = sum(rows[i*nx][10] for i in range(ny))
north_moment = sum(rows[i*nx + nx - 1][10] for i in range(ny))
total_moment = sum(row[10] for row in rows)
delta = segment['delta_strike']
south_edge = -(segment['hyp_stk'] - 0.5) * delta
north_edge = (nx - segment['hyp_stk'] + 0.5) * delta
with peaks.open(newline='') as stream:
    bp = list(csv.DictReader(stream))
result = {
  'event_id': 'us7000pn9s',
  'scope': 'Saved A NP2, not an expanded-grid re-inversion; BP displayed native 0–120 s noise-exceeding windows.',
  'geometry': {'along_strike_cells': nx, 'down_dip_cells': ny, 'cell_width_km': delta, 'hypocentral_cell_1_based': segment['hyp_stk'], 'nominal_south_edge_km': south_edge, 'nominal_north_edge_km': north_edge},
  'boundary': {'south_edge_slip_m': slip_south, 'south_edge_moment_fraction': south_moment / total_moment, 'north_edge_moment_fraction': north_moment / total_moment},
  'bp': {},
  'limitations': ['10 s BP windows overlap by 9 s, so frame counts are not independent samples.', 'The along-strike scalar projection against nominal model edges is a diagnostic and not a geographic polygon containment test.', 'BP quality gates do not establish resolution or calibrate its time axis; a peak outside the grid does not by itself demonstrate physical slip there.', 'The nonzero boundary slip motivates a larger-grid sensitivity experiment but does not prove where the rupture stopped.'],
  'inputs_sha256': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in (model, geometry, peaks)},
}
for array in ('NA', 'EU', 'AU'):
    all_frames = [r for r in bp if r['array'] == array]
    assert all(r['noise_exceedance'] == 'True' for r in all_frames)
    good = [r for r in all_frames if r['basic_quality_full'] == 'True']
    distances = [float(r['along_strike_km']) for r in good]
    result['bp'][array] = {'noise_exceeding_frames': len(all_frames), 'noise_and_spatial_gate_frames': len(good), 'qualified_south_of_nominal_edge': sum(x < south_edge for x in distances), 'qualified_north_of_nominal_edge': sum(x > north_edge for x in distances), 'qualified_projected_range_km': [min(distances), max(distances)] if distances else None}
output = here / 'agent-boundary-audit.json'
output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(result, ensure_ascii=False, indent=2))
