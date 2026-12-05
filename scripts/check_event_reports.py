#!/usr/bin/env python3
"""Check changed event reports; standard library only, no scientific judgment.

Examples:
  python3 scripts/check_event_reports.py --events us7000pn9s us6000qw60
  python3 scripts/check_event_reports.py --changed BASE HEAD

A complete event deletion is not checked. A partial deletion fails. --changed
uses the Git diff between the supplied commits, including renames and deletes.
Checks are limited to changed event directories; old events are not grandfathered
when modified. Shared asset changes alone do not trigger every event's check.
"""
from __future__ import annotations
import argparse
import json
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT=Path(__file__).resolve().parent.parent
ORDER=('overview','panel-automatic','automatic','mechanism','bp','fault','automatic-integrated',
       'panel-agent','agent','agent-basic','agent-advanced','panel-nearfield','nearfield',
       'panel-science','scientific-exploration','references')
CONTENT=('mechanism','bp','fault','automatic-integrated','agent-basic','agent-advanced','nearfield')
SCIENCE_PREFIX='window.SCIENTIFIC_EXPLORATION = '
ID_PATTERN=re.compile(r'^[a-zA-Z0-9][a-zA-Z0-9_-]*$')
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids=[]; self.refs=[]; self.lang=None; self.stack=[]; self.content=set(); self.mounts=[]
        self.bp_arrays=set(); self.bp_matrix=False
    def handle_starttag(self,tag,attrs):
        d=dict(attrs); ident=d.get('id'); classes=set(d.get('class','').split())
        if tag=='html': self.lang=d.get('lang','')
        if ident:
            self.ids.append(ident)
            if ident=='scientific-exploration': self.mounts.append((tag,classes))
        in_bp=any(item[1]=='bp' for item in self.stack)
        if in_bp:
            if tag=='button' and d.get('data-bp-array'): self.bp_arrays.add(d['data-bp-array'].lower())
            if tag=='img' and ident=='bp-matrix' and d.get('src'): self.bp_matrix=True
        for attr in ('href','src'):
            if d.get(attr): self.refs.append((attr,d[attr]))
        # An actual image is meaningful content; empty markup alone is not.
        if tag=='img' and d.get('src'):
            self.content.update({x[1] for x in self.stack if x[1]}.intersection(CONTENT))
        if tag not in VOID: self.stack.append((tag,ident,classes))
    def handle_data(self,data):
        if not data.strip() or any('section-head' in x[2] or x[0] in ('script','style') for x in self.stack):return
        self.content.update({x[1] for x in self.stack if x[1]}.intersection(CONTENT))
    def handle_startendtag(self,tag,attrs): self.handle_starttag(tag,attrs); self.handle_endtag(tag)
    def handle_endtag(self,tag):
        # Recover safely from optional closing tags by popping to the matching tag.
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:]; break

def nonempty(value): return isinstance(value,str) and bool(value.strip())
def bilingual(value): return isinstance(value,dict) and all(nonempty(value.get(k)) for k in ('en','zh'))

def check_science(path):
    errors=[]
    try:
        text=path.read_text(encoding='utf-8').strip()
        if not text.startswith(SCIENCE_PREFIX) or not text.endswith(';'): raise ValueError('expected JSON assignment to window.SCIENTIFIC_EXPLORATION')
        d=json.loads(text[len(SCIENCE_PREFIX):-1])
        if not isinstance(d,dict): raise ValueError('top level must be an object')
    except (OSError,UnicodeError,ValueError) as exc:
        return [f'{path.name}: invalid or missing data: {exc}']
    for key in ('intro','reviewNote'):
        if not bilingual(d.get(key)): errors.append(f'D {key} requires English and Chinese text')
    if not isinstance(d.get('criteria'),list): errors.append('D criteria must be a list (empty is allowed)')
    raw=d.get('sources'); sources={}
    if not isinstance(raw,list): errors.append('D sources must be a list');raw=[]
    for i,source in enumerate(raw,1):
        if not isinstance(source,dict) or not nonempty(source.get('id')):
            errors.append(f'D source {i} requires an id');continue
        sid=source['id']
        if sid in sources:errors.append(f'D source id repeated: {sid}')
        sources[sid]=source
        if not (nonempty(source.get('title')) or bilingual(source.get('title'))):
            errors.append(f'D source {sid} requires a title string or bilingual title')
        url=source.get('url'); split=urlsplit(url) if isinstance(url,str) else None
        if not split or split.scheme not in ('http','https') or not split.netloc:
            errors.append(f'D source {sid} requires an HTTP(S) URL')
        if source.get('phase') not in ('pre','post'):errors.append(f'D source {sid} phase must be pre or post')
    questions=d.get('questions')
    if not isinstance(questions,list) or not questions:
        errors.append('D requires at least one research question');return errors
    seen=set()
    for i,q in enumerate(questions,1):
        if not isinstance(q,dict):errors.append(f'D question {i} must be an object');continue
        qid=q.get('id')
        if not nonempty(qid) or qid in seen:errors.append(f'D question {i} requires a unique id')
        if isinstance(qid,str):seen.add(qid)
        label=qid if nonempty(qid) else str(i)
        for key in ('category','title','finding','approach','hypotheses','test'):
            if not bilingual(q.get(key)):errors.append(f'D question {label}: {key} requires English and Chinese text')
        if 'background' in q and not bilingual(q['background']):
            errors.append(f'D question {label}: background requires English and Chinese text')
        for key,phase in (('preSources','pre'),('postSources','post')):
            entries=q.get(key)
            if not isinstance(entries,list):errors.append(f'D question {label}: {key} must be a list');continue
            for entry in entries:
                sid=entry if isinstance(entry,str) else entry.get('id') if isinstance(entry,dict) else None
                if not isinstance(sid,str) or sid not in sources:errors.append(f'D question {label}: unresolved {key} source {sid!r}');continue
                if sources[sid].get('phase')!=phase:errors.append(f'D question {label}: {key} source {sid} has wrong phase')
                if isinstance(entry,dict) and 'match' in entry and not bilingual(entry['match']):
                    errors.append(f'D question {label}: source {sid} match requires English and Chinese text')
        if 'researchHighlights' in q:
            highlights=q['researchHighlights']
            if not isinstance(highlights,list):
                errors.append(f'D question {label}: researchHighlights must be a list');continue
            for j,item in enumerate(highlights,1):
                entry_label=f'D question {label}: research highlight {j}'
                if not isinstance(item,dict):errors.append(f'{entry_label} must be an object');continue
                sid=item.get('sourceId')
                if not isinstance(sid,str) or sid not in sources or sources[sid].get('phase')!='post':
                    errors.append(f'{entry_label}: sourceId must resolve to a post-event source, got {sid!r}')
                for key in ('finding','learning'):
                    if not bilingual(item.get(key)):errors.append(f'{entry_label}: {key} requires English and Chinese text')
    return errors

def check_page(root,path,lang):
    errors=[];page=Page()
    try: page.feed(path.read_text(encoding='utf-8'));page.close()
    except (OSError,UnicodeError,ValueError) as exc:return None,[f'{path.name}: {exc}']
    if not page.lang or not page.lang.lower().startswith(lang):errors.append(f'{path.name}: html language must be {lang}')
    for sid in ORDER:
        if page.ids.count(sid)!=1:errors.append(f'{path.name}: expected one {sid} section, found {page.ids.count(sid)}')
    positions=[page.ids.index(sid) for sid in ORDER if sid in page.ids]
    if positions!=sorted(positions):errors.append(f'{path.name}: sections are out of canonical order')
    for sid in CONTENT:
        if sid in page.ids and sid not in page.content:errors.append(f'{path.name}: {sid} has no content or explicit missing state')
    if len(page.mounts)!=1 or page.mounts[0][0]!='section' or 'science-exploration' not in page.mounts[0][1]:
        errors.append(f'{path.name}: D requires the scientific-exploration section mount')
    if not any(urlsplit(ref).path=='scientific-exploration-data.js' for _,ref in page.refs):
        errors.append(f'{path.name}: missing scientific-exploration-data.js reference')
    if not any(attr=='src' and not urlsplit(ref).scheme and not urlsplit(ref).netloc
               and Path(urlsplit(ref).path).name=='scientific-exploration.js' for attr,ref in page.refs):
        errors.append(f'{path.name}: missing local scientific-exploration renderer')
    for attr,ref in page.refs:
        u=urlsplit(ref)
        if u.scheme or u.netloc or ref.startswith('//'):continue  # External availability is not checked.
        if u.path.startswith('/'):
            # Github Pages project sites include the repository name in site-absolute paths.
            parts=Path(unquote(u.path)).parts[1:]
            if parts and parts[0]=='Coseismic-Agent':parts=parts[1:]
            target=root.joinpath(*parts).resolve()
        else:target=(path.parent / unquote(u.path)).resolve() if u.path else path.resolve()
        if not target.is_relative_to(root.resolve()):errors.append(f'{path.name}: local link escapes site: {ref}');continue
        if target.is_dir():target=target/'index.html'
        if not target.is_file():errors.append(f'{path.name}: broken local {attr}: {ref}');continue
        if u.fragment and target==path.resolve() and unquote(u.fragment) not in page.ids:
            errors.append(f'{path.name}: missing local anchor: {ref}')
    return page,errors

def check_event(root,event):
    errors=[];folder=root/'events'/event
    if not folder.is_dir():return [f'event directory missing: {folder}']
    pages={}
    for name,lang in (('index.html','en'),('index-zh.html','zh')):
        page,err=check_page(root,folder/name,lang);errors.extend(err)
        if page:pages[lang]=page
    if len(pages)==2:
        # Compare canonical section IDs, not language-specific internal figure IDs.
        for sid in ORDER:
            if pages['en'].ids.count(sid)!=pages['zh'].ids.count(sid):
                errors.append(f'English and Chinese section mismatch: {sid}')
    # When complete paired waveform data are declared, require the array
    # selector and alignment matrices; individual waveform pages are optional.
    manifest=folder/'data'/'bp-alignment-all-waveforms-manifest.json'
    if manifest.is_file():
        try:
            data=json.loads(manifest.read_text(encoding='utf-8'))
            entries=data['arrays']
            if not isinstance(entries,dict): raise ValueError('arrays must be an object')
            expected={str(k).lower() for k,v in entries.items() if isinstance(v,dict) and isinstance(v.get('records'),int) and v['records']>0}
            if not expected: raise ValueError('no non-empty waveform arrays')
        except (OSError,ValueError,KeyError,TypeError) as exc:
            errors.append(f'{manifest.name}: invalid waveform manifest: {exc}'); expected=set()
        for lang,page in pages.items():
            for array in sorted(expected):
                if array not in page.bp_arrays: errors.append(f'{lang}: BP alignment array {array} missing switch')
                if not (folder/'figures'/f'bp_alignment_matrix_{array}.webp').is_file(): errors.append(f'{lang}: BP alignment matrix image for {array} missing')
            if expected and not page.bp_matrix: errors.append(f'{lang}: BP alignment matrix not displayed')
    errors.extend(check_science(folder/'scientific-exploration-data.js'))
    return errors

def changed_events(root,base,head):
    if base and set(base)=={'0'}:
        base=subprocess.check_output(['git','hash-object','-t','tree','/dev/null'],cwd=root,text=True).strip()
    names=subprocess.check_output(['git','diff','--no-renames','--name-only','-z',base,head,'--','events/'],cwd=root)
    ids=set()
    for raw in names.split(b'\0'):
        if not raw:continue
        parts=raw.decode('utf-8','surrogateescape').split('/')
        if len(parts)>=3 and parts[0]=='events' and ID_PATTERN.fullmatch(parts[1]):ids.add(parts[1])
    # Deliberate removal of a whole event directory cannot be validated.
    return sorted(e for e in ids if (root/'events'/e).exists())

def main():
    p=argparse.ArgumentParser(description=__doc__)
    group=p.add_mutually_exclusive_group(required=True)
    group.add_argument('--events',nargs='+',metavar='EVENT_ID')
    group.add_argument('--changed',nargs=2,metavar=('BASE','HEAD'))
    p.add_argument('--site-root',type=Path,default=ROOT,help='site checkout root (for local tests)')
    args=p.parse_args();root=args.site_root.resolve()
    try: events=changed_events(root,*args.changed) if args.changed else args.events
    except (subprocess.CalledProcessError,OSError) as exc:
        print(f'FAIL: cannot determine changed events: {exc}',file=sys.stderr);return 2
    if any(not ID_PATTERN.fullmatch(e) for e in events):print('FAIL: invalid event ID',file=sys.stderr);return 2
    if not events:print('PASS: no changed event reports');return 0
    failures=0
    for event in events:
        errors=check_event(root,event);failures+=bool(errors)
        print(('FAIL ' if errors else 'PASS ')+event)
        for error in errors:print('  - '+error)
    print(f'{len(events)-failures}/{len(events)} reports pass structural checks; scientific correctness is not assessed')
    return 1 if failures else 0
if __name__=='__main__':sys.exit(main())
