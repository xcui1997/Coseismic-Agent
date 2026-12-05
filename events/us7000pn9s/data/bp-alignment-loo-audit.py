#!/usr/bin/env python3
"""Recompute BP within-array leave-one-out coherence for saved imaging inputs.

This is a descriptive training-window audit, not an independent validation of
BP locations or a before/after analysis of rejected records. Run with Python,
NumPy and SciPy, and provide --source-base if the original prepared NPZ files
have been relocated. No time alignment is performed here.
"""
import argparse
import hashlib
import json
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfiltfilt

DEFAULT_SOURCE = Path('/data/xincui/Aspect/handoff/three_layer_rupture_campaign_20261202/bp_noise/prepared/us7000pn9s')


def sha256(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for block in iter(lambda: f.read(1024 * 1024), b''):
            h.update(block)
    return h.hexdigest()


def leave_one_out_cc(traces):
    # Each demeaned trace has unit L2 norm before constructing its
    # leave-one-out equal-energy stack; Pearson CC is then evaluated at zero lag.
    x = traces - traces.mean(axis=1, keepdims=True)
    norm = np.linalg.norm(x, axis=1, keepdims=True)
    if np.any(norm == 0):
        raise ValueError('zero-energy trace in selected window')
    x = x / norm
    stack = x.sum(axis=0)[None, :] - x
    stack -= stack.mean(axis=1, keepdims=True)
    denom = np.linalg.norm(stack, axis=1)
    if np.any(denom == 0):
        raise ValueError('zero-energy leave-one-out stack')
    return (x * stack).sum(axis=1) / denom


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source-base', type=Path, default=DEFAULT_SOURCE)
    ap.add_argument('--output', type=Path, default=Path(__file__).with_name('bp-alignment-loo-audit.json'))
    args = ap.parse_args()
    sos = butter(4, [.5, 1.], btype='bandpass', fs=10, output='sos')
    out = {
        'description': 'Zero-lag within-array leave-one-out correlations before and after four-stage BP alignment for final imaging records only.',
        'limitations': 'Same final 3–11 s window as alignment; retained cohort only, so these are descriptive training-window consistency checks, not independent validation or evidence that discarded traces improved. Do not use to establish rupture location, duration, absolute clock or polarity.',
        'source_base': str(args.source_base),
        'processing': {'trace_pairing':'exact trace_uid; final xori must exactly equal imaging xori', 'sampling_hz':10,
            'filter':'fourth-order Butterworth 0.5–1 Hz, zero-phase; full trace before window crop',
            'nominal_p_sample':7200, 'window_samples_start_inclusive_end_exclusive':[7230,7310], 'window_seconds_including_start_excluding_end':[3,11],
            'statistic':'demean and L2-normalize each trace in the window; correlate at zero lag against equal-energy sum of all other selected traces in the array',
            'separate_before_after_stacks':True, 'additional_time_shifts':False, 'quantiles':[0.1,0.5,0.9]},
        'arrays':{}}
    for array in ('NA','EU','AU'):
        root = args.source_base / array
        paths = {'before':root/'native/velocity/processed/alignment_steps/stage_1/before.npz',
                 'after':root/'native/velocity/processed/alignment_steps/final_recentered.npz',
                 'imaging':root/'imaging/full/processed/ret_aligned.npz'}
        with np.load(paths['before']) as before, np.load(paths['after']) as after, np.load(paths['imaging']) as imaging:
            ids = after['trace_uid']; imaging_ids = imaging['trace_uid']; before_ids = before['trace_uid']
            if len(set(ids)) != len(ids) or len(set(imaging_ids)) != len(imaging_ids) or len(set(before_ids)) != len(before_ids):
                raise ValueError(f'{array}: duplicate trace_uid')
            bi = {u:i for i,u in enumerate(before_ids)}
            fi = {u:i for i,u in enumerate(ids)}
            if not all(u in bi for u in ids) or set(ids) != set(imaging_ids):
                raise ValueError(f'{array}: trace cohorts do not match')
            if not np.array_equal(after['xori'][[fi[u] for u in imaging_ids]], imaging['xori']):
                raise ValueError(f'{array}: final waveforms differ from imaging inputs')
            pre = sosfiltfilt(sos, before['xori'][[bi[u] for u in ids]], axis=1)[:,7230:7310]
            post = sosfiltfilt(sos, after['xori'], axis=1)[:,7230:7310]
            if not np.isfinite(pre).all() or not np.isfinite(post).all():
                raise ValueError(f'{array}: non-finite waveforms')
            before_cc = leave_one_out_cc(pre); after_cc = leave_one_out_cc(post)
            out['arrays'][array] = {
                'before_candidate_records':int(len(before_ids)), 'imaging_retained_records':int(len(ids)),
                'not_in_final_imaging_cohort':int(len(before_ids)-len(ids)),
                'before_cc_quantiles':np.quantile(before_cc,[.1,.5,.9]).tolist(),
                'after_cc_quantiles':np.quantile(after_cc,[.1,.5,.9]).tolist(),
                'median_individual_cc_change':float(np.median(after_cc-before_cc)),
                'individual_cc_increased_count':int(np.sum(after_cc>before_cc)),
                'individual_cc_decreased_count':int(np.sum(after_cc<before_cc)),
                'individual_cc_unchanged_count':int(np.sum(after_cc==before_cc)),
                'inputs':{k:{'path':str(p),'sha256':sha256(p)} for k,p in paths.items()}}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(out,indent=2,ensure_ascii=False)+'\n')
    print(args.output)
    for a,row in out['arrays'].items():
        print(f"{a}: n={row['imaging_retained_records']}, median {row['before_cc_quantiles'][1]:.3f} -> {row['after_cc_quantiles'][1]:.3f}, improved {row['individual_cc_increased_count']}")

if __name__=='__main__':
    main()
