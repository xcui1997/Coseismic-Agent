"""Regression tests for event format gate (not scientific validation)."""
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
import check_event_reports as gate

class ReportGateTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.pub=self.root/'events'/'sample';self.pub.mkdir(parents=True)
        (self.root/'assets').mkdir();(self.root/'assets'/'scientific-exploration.js').write_text('// test')
        self.data={'intro':{'en':'intro','zh':'介绍'},'reviewNote':{'en':'note','zh':'说明'},'criteria':[],
                   'sources':[{'id':'s','title':'Source','url':'https://example.org','phase':'pre'}],
                   'questions':[{'id':'q','category':{'en':'c','zh':'类'},'title':{'en':'t','zh':'题'},
                     'finding':{'en':'f','zh':'发现'},'approach':{'en':'a','zh':'方法'},
                     'hypotheses':{'en':'h','zh':'假说'},'test':{'en':'test','zh':'测试'},
                     'preSources':['s'],'postSources':[]}]}
        self.write_data()
        for lang,name in [('en','index.html'),('zh','index-zh.html')]:self.write_page(lang,name)
    def tearDown(self):self.tmp.cleanup()
    def write_data(self):
        (self.pub/'scientific-exploration-data.js').write_text(gate.SCIENCE_PREFIX+json.dumps(self.data)+';')
    def write_page(self,lang,name):
        chunks=[]
        for sid in gate.ORDER:
            css=' class="science-exploration"' if sid=='scientific-exploration' else ''
            body='<p>Content</p>' if sid in gate.CONTENT else ''
            chunks.append(f'<section id="{sid}"{css}>{body}</section>')
        (self.pub/name).write_text(f'<html lang="{lang}"><head><script src="scientific-exploration-data.js"></script><script src="../../assets/scientific-exploration.js"></script></head><body>'+''.join(chunks)+'</body></html>')
    def test_complete(self):self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_optional_background_requires_both_languages(self):
        self.data['questions'][0]['background']={'en':'pre-event context','zh':'震前背景'};self.write_data()
        self.assertEqual(gate.check_event(self.root,'sample'),[])
        for language in ('en','zh'):
            with self.subTest(language=language):
                old=self.data['questions'][0]['background'].pop(language);self.write_data()
                self.assertTrue(any('background requires English and Chinese' in x for x in gate.check_event(self.root,'sample')))
                self.data['questions'][0]['background'][language]=old
    def valid_highlight(self):
        self.data['sources'].append({'id':'post','title':'Post-event study','url':'https://example.org/post','phase':'post'})
        self.data['questions'][0]['researchHighlights']=[{'sourceId':'post','finding':{'en':'finding','zh':'发现'},'learning':{'en':'learning','zh':'启示'}}]
    def test_valid_optional_research_highlight(self):
        self.valid_highlight();self.write_data()
        self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_highlight_missing_or_pre_event_source_fails(self):
        for source_id in ('missing','s',None):
            with self.subTest(source_id=source_id):
                self.data['questions'][0]['researchHighlights']=[{'sourceId':source_id,'finding':{'en':'f','zh':'发现'},'learning':{'en':'l','zh':'启示'}}]
                self.write_data()
                self.assertTrue(any('sourceId must resolve to a post-event source' in x for x in gate.check_event(self.root,'sample')))
    def test_highlight_bilingual_finding_and_learning_required(self):
        self.valid_highlight()
        for key,language in (('finding','zh'),('learning','en')):
            with self.subTest(key=key):
                value=self.data['questions'][0]['researchHighlights'][0][key][language]
                self.data['questions'][0]['researchHighlights'][0][key][language]=' '
                self.write_data()
                self.assertTrue(any(f'{key} requires English and Chinese' in x for x in gate.check_event(self.root,'sample')))
                self.data['questions'][0]['researchHighlights'][0][key][language]=value
    def test_malformed_research_highlights_fail(self):
        for value,expected in ((None,'researchHighlights must be a list'),({},'researchHighlights must be a list'),(['bad'],'research highlight 1 must be an object')):
            with self.subTest(value=value):
                self.data['questions'][0]['researchHighlights']=value;self.write_data()
                self.assertTrue(any(expected in x for x in gate.check_event(self.root,'sample')))
    def test_missing_bilingual_field_fails(self):
        del self.data['questions'][0]['finding']['zh'];self.write_data()
        self.assertTrue(any('finding requires English and Chinese' in x for x in gate.check_event(self.root,'sample')))
    def test_bad_reference_fails(self):
        self.data['questions'][0]['preSources']=['not-in-sources'];self.write_data()
        self.assertTrue(any('unresolved preSources' in x for x in gate.check_event(self.root,'sample')))
    def test_wrong_phase_fails(self):
        self.data['sources'][0]['phase']='post';self.write_data()
        self.assertTrue(any('wrong phase' in x for x in gate.check_event(self.root,'sample')))
    def test_empty_question_sources_are_allowed(self):
        self.data['questions'][0]['preSources']=[];self.data['sources']=[];self.write_data()
        self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_bilingual_source_title_is_allowed(self):
        self.data['sources'][0]['title']={'en':'Reference title','zh':'参考文献标题'};self.write_data()
        self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_incomplete_bilingual_source_title_fails(self):
        self.data['sources'][0]['title']={'en':'Reference title'};self.write_data()
        self.assertTrue(any('requires a title string or bilingual title' in x for x in gate.check_event(self.root,'sample')))
    def test_empty_section_fails(self):
        p=self.pub/'index.html';p.write_text(p.read_text().replace('<section id="bp"><p>Content</p></section>','<section id="bp"><p></p></section>'))
        self.assertTrue(any('bp has no content' in x for x in gate.check_event(self.root,'sample')))
    def test_waveform_manifest_exposes_missing_alignment_display(self):
        (self.pub/'data').mkdir()
        (self.pub/'data'/'bp-alignment-all-waveforms-manifest.json').write_text(json.dumps({'arrays':{'AU':{'records':3}}}))
        errors=gate.check_event(self.root,'sample')
        self.assertTrue(any('missing switch' in x for x in errors))
        self.assertTrue(any('matrix not displayed' in x for x in errors))
    def test_waveform_manifest_with_alignment_matrix_only(self):
        (self.pub/'data').mkdir(); (self.pub/'figures').mkdir()
        (self.pub/'data'/'bp-alignment-all-waveforms-manifest.json').write_text(json.dumps({'arrays':{'AU':{'records':3}}}))
        (self.pub/'figures'/'bp_alignment_matrix_au.webp').write_bytes(b'image')
        display=('<button data-bp-array="au">AU</button><img id="bp-matrix" src="figures/bp_alignment_matrix_au.webp">')
        for name in ('index.html','index-zh.html'):
            path=self.pub/name;path.write_text(path.read_text().replace('<section id="bp"><p>Content</p>', '<section id="bp"><p>Content</p>'+display))
        self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_local_science_renderer_is_allowed(self):
        (self.pub/'scientific-exploration.js').write_text('// local renderer')
        for name in ('index.html','index-zh.html'):
            p=self.pub/name;p.write_text(p.read_text().replace('../../assets/scientific-exploration.js','scientific-exploration.js'))
        self.assertEqual(gate.check_event(self.root,'sample'),[])
    def test_missing_local_science_renderer_fails(self):
        for name in ('index.html','index-zh.html'):
            p=self.pub/name;p.write_text(p.read_text().replace('../../assets/scientific-exploration.js','scientific-exploration.js'))
        self.assertTrue(any('broken local src: scientific-exploration.js' in x for x in gate.check_event(self.root,'sample')))
    def test_missing_page_fails(self):
        (self.pub/'index-zh.html').unlink()
        self.assertTrue(any('index-zh.html' in x for x in gate.check_event(self.root,'sample')))
    def test_broken_asset_fails(self):
        p=self.pub/'index.html';p.write_text(p.read_text().replace('</body>','<img src="figures/missing.png"></body>'))
        self.assertTrue(any('broken local src' in x for x in gate.check_event(self.root,'sample')))
    def test_section_order_fails(self):
        p=self.pub/'index.html';t=p.read_text().replace('id="mechanism"','id="TEMP"').replace('id="bp"','id="mechanism"').replace('id="TEMP"','id="bp"');p.write_text(t)
        self.assertTrue(any('out of canonical order' in x for x in gate.check_event(self.root,'sample')))
    def test_changed_scope_including_new_and_deleted_files(self):
        def git(*args):return subprocess.check_output(['git',*args],cwd=self.root,text=True).strip()
        git('init','-q')
        (self.root/'events'/'legacy').mkdir();(self.root/'events'/'legacy'/'bad.txt').write_text('old')
        git('add','.');git('-c','user.name=Test','-c','user.email=test@example.invalid','commit','-qm','base')
        base=git('rev-parse','HEAD')
        p=self.pub/'index.html';p.write_text(p.read_text()+'\n')
        git('add','.');git('-c','user.name=Test','-c','user.email=test@example.invalid','commit','-qm','changed')
        head=git('rev-parse','HEAD')
        self.assertEqual(gate.changed_events(self.root,base,head),['sample'])  # invalid legacy is untouched
        # A partially deleted report remains selected; fully deleted events are ignored.
        (self.pub/'index-zh.html').unlink();git('add','-A');git('-c','user.name=Test','-c','user.email=test@example.invalid','commit','-qm','delete one')
        self.assertEqual(gate.changed_events(self.root,head,git('rev-parse','HEAD')),['sample'])

if __name__=='__main__':unittest.main()
