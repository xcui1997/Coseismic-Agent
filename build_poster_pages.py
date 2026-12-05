#!/usr/bin/env python3
"""Build the bilingual poster-event entry pages from the frozen FM summary."""
import html
import json
from pathlib import Path

root = Path(__file__).resolve().parent
ids = ('ak0219neiszm', 'us7000dflf', 'us6000jllz', 'us7000pn9s', 'us6000m0xl', 'us6000uee5')
names_zh = {'ak0219neiszm':'Chignik 2021', 'us7000dflf':'Kermadec 2021',
            'us6000jllz':'土耳其 Pazarcık 2023', 'us7000pn9s':'曼德勒 2025',
            'us6000m0xl':'能登 2024', 'us6000uee5':'Rat Islands 2026'}
catalog = {e['event_id']: e for e in json.loads((root / 'events/events.json').read_text())['events']}
frozen = root / 'events/poster-fm.json'
if not frozen.is_file():
    raise SystemExit('Missing events/poster-fm.json')
fm = {e['event_id']: e for e in json.loads(frozen.read_text())['events']}
assert set(ids) == set(fm)

def page(zh):
    tr = lambda en, cn: cn if zh else en
    entries = sorted((catalog[e] for e in ids), key=lambda e: e['rank'])
    rows = []
    for e in entries:
        eid = e['event_id']; f = fm[eid]
        name = names_zh[eid] if zh else e['name']
        report = f'events/{eid}/index-zh.html' if zh else f'events/{eid}/'
        if eid == 'us7000dflf': report += '?v=20261204r5'
        if eid == 'us6000jllz': report += '?v=20261204p4'
        if eid == 'us6000m0xl': report += '?v=20261204n3'
        status = tr('Report','报告') if eid in ('ak0219neiszm', 'us6000jllz') else tr('Draft','草稿')
        rows.append(f'<tr><th scope="row"><div class="poster-event"><img src="assets/poster_fm/{eid}.png" alt="{html.escape(e["name"])} full moment tensor mechanism" width="74" height="74"><span><a href="{report}">{html.escape(name)}</a><br><small>{status} · {eid}</small></span></div></th>'
                    f'<td>{e["origin_utc"][:10]}</td><td>{e["catalog_mw"]:.1f}</td><td>{f["mw"]:.3f}</td>'
                    f'<td>{f["t_weight"]:g}</td><td>{f["stability_p95_deg"]:.1f}°</td></tr>')
    return f'''<!DOCTYPE html>
<html lang="{'zh-CN' if zh else 'en'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{tr('Poster events | Coseismic-Agent','海报事件 | Coseismic-Agent')}</title>
<link rel="stylesheet" href="assets/style.css">
<style>.poster-table td,.poster-table th{{white-space:nowrap}}.poster-table small{{font-weight:400;color:#71838c}}.hero .subtitle{{margin-bottom:20px}}.poster-note{{max-width:960px;color:#526a75}}.poster-table th:first-child{{width:auto}}.poster-table td{{font-variant-numeric:tabular-nums}}.poster-event{{display:flex;align-items:center;gap:12px}}.poster-event img{{width:74px;height:74px;flex:none}}</style>
</head><body>
<header class="site-header"><div class="wrap header-inner"><a class="brand" href="{'index-zh.html' if zh else './'}">COSEISMIC <span>AGENT</span></a><div class="header-actions"><span class="header-note">{tr('Poster events','海报事件')}</span><nav aria-label="{tr('Select language','选择语言')}" class="language-switch"><a {'aria-current="page" ' if zh else ''}href="poster-zh.html" lang="zh-CN">中文</a><a {'' if zh else 'aria-current="page" '}href="poster.html" lang="en">English</a></nav></div></div></header>
<main><section class="hero wrap"><div class="eyebrow">COSEISMIC-AGENT <span> / </span> {tr('POSTER EVENTS','海报事件')}</div>
<h1>{tr('Selected earthquake reports','海报地震报告')}</h1><p class="subtitle">{tr('Six events · sorted by catalog magnitude','六个事件 · 按目录震级排列')}</p>
<p class="poster-note">{tr('The FM values below are from the research workflow’s station-validated T-weight search. The event pages retain their existing BP and finite-fault products; they have not all been recomputed using this round’s selected T weights.','下表的 FM 数值来自研究流程的留站验证与 T 分量权重搜索。事件页保留已有 BP 和有限断层产品；尚未按本轮选定的 T 权重统一重算。')}</p>
</section><div class="wrap content"><section class="section"><div class="section-head"><p class="kicker">{tr('EVENTS','事件')}</p><h2>{tr('Poster selection','海报选定事件')}</h2></div>
<div class="section-body"><div class="review-table-wrap"><table class="review-table poster-table"><thead><tr><th>{tr('Event / report','事件 / 报告')}</th><th>{tr('Date (UTC)','日期（UTC）')}</th><th>{tr('Catalog Mw','目录 Mw')}</th><th>{tr('Research FM Mw','研究 FM Mw')}</th><th>{tr('T weight','T 权重')}</th><th>{tr('Deletion p95','删站 p95')}</th></tr></thead><tbody>
{chr(10).join(rows)}
</tbody></table></div><p class="updated">{tr('Deletion p95 is the 95th-percentile Kagan-angle change after random removal of 10% of stations, with source fixed.','删站 p95 是固定震源参数、随机去除 10% 台站后，Kagan 角变化的第 95 百分位。')} <a href="events/poster-fm.json">{tr('FM summary data','FM 汇总数据')}</a> · <a href="{'index-zh.html' if zh else './'}">{tr('All events','全部事件')}</a></p></div></section></div></main>
<footer><div class="wrap">Coseismic-Agent <span>·</span> {tr('Poster events','海报事件')}</div></footer></body></html>\n'''

(root / 'poster.html').write_text(page(False), encoding='utf-8')
(root / 'poster-zh.html').write_text(page(True), encoding='utf-8')
