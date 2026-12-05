#!/usr/bin/env python3
"""Actual native FF gate + proposed overlay hook, isolated workspaces only."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import shutil
import unittest

from coseismic_agent.workspace.layout import build_event_workspace
from coseismic_agent.ff.boundary_gate import write_ff_boundary_extension_gate
from coseismic_agent.ff.bp_ff_boundary_diagnostic import write_bp_ff_boundary_diagnostic

BASE = Path('/data/xincui/Aspect/handoff/event_review_magnitude_20261203/13_us7000pn9s/public/data')
class OverlayTests(unittest.TestCase):
    def setUp(self):
        self.tmp = TemporaryDirectory()
        self.ws = build_event_workspace(self.tmp.name,'us7000pn9s')
        self.ws.ff_project.mkdir(parents=True)
        self.ws.bp_results.joinpath('qc').mkdir(parents=True)
        shutil.copy2(BASE/'ff-np2.txt',self.ws.ff_project/'Solution.txt')
        shutil.copy2(BASE/'ff-np2-geometry.json',self.ws.ff_project/'segments_data.json')
        self.gate_path = write_ff_boundary_extension_gate(self.ws,selected_plane='NP2')
        self.gate = json.loads(self.gate_path.read_text())
        self.gate_bytes = self.gate_path.read_bytes()
    def tearDown(self): self.tmp.cleanup()
    def bind_bp(self):
        for source,target in [('agent-boundary-audit.json','bp_ff_boundary_input_audit.json'),('bp-displayed-peaks.csv','bp-displayed-peaks.csv'),('bp-display-audit.json','bp-display-audit.json')]:
            shutil.copy2(BASE/source,self.ws.bp_results/'qc'/target)
    def test_real_inputs_generate_only_a_diagnostic(self):
        self.bind_bp()
        result=json.loads(write_bp_ff_boundary_diagnostic(self.ws,self.gate).read_text())
        self.assertEqual(result['status'],'diagnostic_candidate_only', result)
        self.assertEqual(result['bp_coverage_sensitivity_candidate']['stk_subfaults'],82)
        self.assertEqual(result['projection_counts_by_array']['EU']['qualified_south_of_nominal_edge'],29)
        self.assertFalse(result['promotion_allowed'])
        self.assertEqual(self.gate_bytes,self.gate_path.read_bytes())
    def test_missing_bp_cannot_form_a_candidate(self):
        result=json.loads(write_bp_ff_boundary_diagnostic(self.ws,self.gate).read_text())
        self.assertEqual(result['status'],'not_evaluated')
        self.assertIn('missing_input_artifacts',result['reason'])
        self.assertNotIn('bp_coverage_sensitivity_candidate',result)
        self.assertEqual(self.gate_bytes,self.gate_path.read_bytes())
    def test_changed_model_cannot_use_stale_bp_audit(self):
        self.bind_bp()
        model=self.ws.ff_project/'Solution.txt'
        model.write_text(model.read_text()+'\n')
        result=json.loads(write_bp_ff_boundary_diagnostic(self.ws,self.gate).read_text())
        self.assertEqual(result['status'],'not_evaluated')
        self.assertIn('model_hash_mismatch',result['reason'])
        self.assertNotIn('bp_coverage_sensitivity_candidate',result)
    def test_wrapper_contains_hook_after_native_gate_before_repair(self):
        import coseismic_agent.ff.wrapper as wrapper
        src=Path(wrapper.__file__).read_text()
        self.assertTrue(src.index('boundary_gate = write_ff_boundary_extension_gate(workspace, selected_plane=selected_plane)') < src.index('diagnostic_path = write_bp_ff_boundary_diagnostic(workspace, boundary_gate_payload)') < src.index('repaired_result, repaired_gate, repair_audit = _attempt_boundary_extension_repair('))

if __name__=='__main__': unittest.main()
