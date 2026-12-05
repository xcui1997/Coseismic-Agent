#!/usr/bin/env python3
"""Diagnostic postprocess for the actual native FF boundary gate.

No inversion, BP permission, scheduler, or scientific promotion is performed.
The BP-only coverage proposal is a sensitivity candidate, not a result.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def evaluate(gate, audit):
    if gate.get('status') != 'needs_one_sided_expansion_candidate':
        raise ValueError('expected native FF expansion gate to request a candidate')
    patch = gate.get('recommended_candidate') or {}
    base = patch.get('baseline') or {}
    g = audit.get('geometry') or {}
    if base.get('stk_subfaults') != g.get('along_strike_cells') or base.get('hyp_stk') != g.get('hypocentral_cell_1_based'):
        raise ValueError('FF gate and BP audit must reference the same baseline grid')
    d = g.get('cell_width_km')
    if not isinstance(d, (int, float)) or not math.isfinite(d) or d <= 0:
        raise ValueError('missing positive cell width')
    if not math.isclose(base.get('delta_strike_km', 0), d, rel_tol=1e-4, abs_tol=1e-4):
        raise ValueError('FF gate and BP audit strike spacing differs')
    if not (audit.get('inputs_sha256') or {}).get('ff-np2.txt'):
        raise ValueError('BP audit must have a bound model identity')
    eligible = []
    for arr, details in (audit.get('bp') or {}).items():
        r = details.get('qualified_projected_range_km')
        if details.get('noise_and_spatial_gate_frames', 0) and isinstance(r, list) and len(r) == 2:
            eligible.extend(float(x) for x in r)
    if not eligible or not all(math.isfinite(x) for x in eligible):
        return {'status':'not_evaluated', 'reason':'no_noise_and_spatial_quality_passed_bp_peaks', 'native_ff_gate':patch}
    south, north = min(eligible), max(eligible)
    lo, hi = g['nominal_south_edge_km'], g['nominal_north_edge_km']
    # Two additional cells form an explicit, illustrative buffer: not measured resolution.
    add_left = max(0, math.ceil((lo - south) / d) + 2) if south < lo else 0
    add_right = max(0, math.ceil((north - hi) / d) + 2) if north > hi else 0
    nx, hyp = base['stk_subfaults'], base['hyp_stk']
    candidate = {'stk_subfaults':nx + add_left + add_right, 'hyp_stk':hyp + add_left,
                 'add_negative_strike_cells':add_left, 'add_positive_strike_cells':add_right,
                 'delta_strike_km':d, 'strike_length_km':(nx + add_left + add_right)*d,
                 'nominal_negative_edge_km':lo - add_left*d, 'nominal_positive_edge_km':hi + add_right*d,
                 'buffer_cells':2, 'bp_informed':True}
    return {'status':'diagnostic_candidate_only',
            'native_ff_gate':patch, 'qualified_bp_projected_range_km':[south,north],
            'projection_counts_by_array':audit['bp'], 'bp_coverage_sensitivity_candidate':candidate,
            'actions':['run_candidate_only_in_isolated_workspace_after_input_and_GF_checks', 'compare_same_waveform_cohort_and_fit_metrics_to_baseline', 'rerun_edge_and_BP_consistency_checks', 'retain_diagnostic_hold_pending_independent_BP_validation'],
            'limitations':['not a first-layer scheduler execution; independent postprocess of actual native FF gate',
                           'BP peaks are diagnostic, not admitted as physical rupture endpoints or formal priors',
                           '10 s windows overlap by 9 s; frame counts are not independent measurements',
                           'along-strike projection is not 2-D fault-polygon containment',
                           '2-cell buffer is illustrative and not a measured resolution',
                           'candidate has not been inverted and may exceed available native GF or memory capacity',
                           'no duration or rupture-stop confirmation from uncalibrated BP time']}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--edge-gate',type=Path,required=True)
    parser.add_argument('--audit',type=Path,required=True)
    parser.add_argument('--model',type=Path,required=True, help='Exact saved FF model bound by the audit')
    parser.add_argument('--output',type=Path,required=True)
    args=parser.parse_args()
    gate=json.loads(args.edge_gate.read_text()); audit=json.loads(args.audit.read_text())
    if digest(args.model) != (audit.get('inputs_sha256') or {}).get('ff-np2.txt'):
        raise ValueError('FF model hash does not match the BP boundary audit')
    native_source=Path(gate.get('solution_file',''))
    if native_source.is_file() and digest(native_source) != digest(args.model):
        raise ValueError('native FF gate solution differs from supplied model')
    result=evaluate(gate,audit)
    result['input_sha256']={args.edge_gate.name:digest(args.edge_gate),args.audit.name:digest(args.audit),args.model.name:digest(args.model)}
    result['native_gate_source_hash_verified_at_execution']=native_source.is_file()
    args.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(result,ensure_ascii=False,indent=2))

if __name__=='__main__': main()
