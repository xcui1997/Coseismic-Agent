#!/usr/bin/env python3
"""Tests of the diagnostic gate adapter on the retained, real inputs."""
import copy
import importlib.util
import json
from pathlib import Path
import unittest

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('agent_bpff_consistency', HERE / 'agent-bpff-consistency.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
gate = json.loads((HERE / 'agent-native-ff-boundary-gate.json').read_text())
audit = json.loads((HERE / 'agent-boundary-audit.json').read_text())

class ConsistencyTest(unittest.TestCase):
    def test_real_input_covers_both_projected_extrema_without_promotion(self):
        result = module.evaluate(gate, audit)
        self.assertEqual(result['status'], 'diagnostic_candidate_only')
        candidate = result['bp_coverage_sensitivity_candidate']
        south, north = result['qualified_bp_projected_range_km']
        self.assertLess(candidate['nominal_negative_edge_km'], south)
        self.assertGreater(candidate['nominal_positive_edge_km'], north)
        self.assertEqual(candidate['stk_subfaults'], 82)
        self.assertTrue(candidate['bp_informed'])

    def test_no_passed_bp_frames_cannot_generate_proposal(self):
        empty = copy.deepcopy(audit)
        for row in empty['bp'].values():
            row['noise_and_spatial_gate_frames'] = 0
            row['qualified_projected_range_km'] = None
        result = module.evaluate(gate, empty)
        self.assertEqual(result['status'], 'not_evaluated')
        self.assertNotIn('bp_coverage_sensitivity_candidate', result)

    def test_wrong_or_untriggered_ff_grid_is_rejected(self):
        mismatch = copy.deepcopy(gate)
        mismatch['recommended_candidate']['baseline']['stk_subfaults'] += 2
        with self.assertRaises(ValueError): module.evaluate(mismatch, audit)
        mismatch = copy.deepcopy(gate)
        mismatch['status'] = 'passed'
        with self.assertRaises(ValueError): module.evaluate(mismatch, audit)

if __name__ == '__main__': unittest.main()
