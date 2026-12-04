#!/usr/bin/env python3
"""Regenerate the selected full-tensor beachballs using the frozen FM inputs.

Requires numpy, matplotlib, pyrocko. In the project environment run:
  python build_poster_mechanisms.py
The tensor in events/poster-fm.json uses Up, South, East coordinates (N m).
"""
import json
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from pyrocko import moment_tensor as MT
from pyrocko.plot import beachball

root = Path(__file__).resolve().parent
rows = json.loads((root/'events/poster-fm.json').read_text())['events']
out = root/'assets/poster_fm'
out.mkdir(parents=True, exist_ok=True)
# Identical USE -> NED transform used by campaign plot_priority_fm.py.
rot = np.array([[0., 0., -1.], [-1., 0., 0.], [0., 1., 0.]])
for row in rows:
    use = np.asarray(row['tensor_USE_Nm'], dtype=float)
    assert use.shape == (3,3) and np.allclose(use, use.T)
    moment = MT.MomentTensor(m=rot.T @ use @ rot)
    fig = plt.figure(figsize=(2, 2), dpi=150, facecolor='none')
    ax = fig.add_axes([0.02, 0.02, 0.96, 0.96], aspect='equal')
    ax.set_xlim(-1, 1); ax.set_ylim(-1, 1); ax.axis('off')
    beachball.plot_beachball_mpl(moment, ax, beachball_type='full',
        position=(0,0), size=1.75, size_units='data',
        color_t='#1f5971', color_p='white', linewidth=1.1)
    fig.savefig(out/f"{row['event_id']}.png", dpi=150, transparent=True)
    plt.close(fig)
