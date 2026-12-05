/* A compact, data-driven research agenda. Sources and scores are supplied by
   scientific-exploration-data.js; this component does not infer either. */
(() => {
  'use strict';
  const mount = document.getElementById('scientific-exploration');
  const data = window.SCIENTIFIC_EXPLORATION;
  if (!mount || !data) return;

  const zh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const local = value => {
    if (typeof value === 'string') return value;
    if (!value || typeof value !== 'object') return '';
    return (zh ? value.zh : value.en) || value.en || value.zh || '';
  };
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  };
  const addText = (parent, tag, className, value) => {
    const text = local(value);
    if (!text) return null;
    const element = node(tag, className, text);
    parent.append(element);
    return element;
  };
  const safeLink = (url) => {
    try {
      const parsed = new URL(url, location.href);
      return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : null;
    } catch (_) { return null; }
  };
  const sources = new Map((data.sources || []).map(source => [source.id, source]));
  const criteria = data.criteria || [];

  function citation(source, match) {
    const row = node('li', 'sx-source');
    const title = local(source.title);
    const url = safeLink(source.url);
    const name = node(url ? 'a' : 'span', 'sx-source-title', title);
    if (url) {
      name.href = url;
      name.target = '_blank';
      name.rel = 'noopener noreferrer';
    }
    row.append(name);
    const metadata = [local(source.authors), local(source.journal), source.date].filter(Boolean).join(' · ');
    if (metadata) row.append(node('span', 'sx-source-meta', metadata));
    if (local(match)) row.append(node('span', 'sx-source-match', local(match)));
    return row;
  }

  function sourceGroup(parent, title, entries, phase) {
    if (!entries || !entries.length) return;
    const group = node('div', 'sx-source-group');
    group.append(node('h5', '', title));
    const list = node('ul', 'sx-sources');
    entries.forEach(entry => {
      const id = typeof entry === 'string' ? entry : entry.id;
      const source = sources.get(id);
      if (!source || (source.phase && source.phase !== phase)) return;
      list.append(citation(source, typeof entry === 'string' ? null : entry.match));
    });
    if (list.childElementCount) {
      group.append(list);
      parent.append(group);
    }
  }

  function scoreDetails(question) {
    const scores = node('div', 'sx-scores');
    scores.setAttribute('aria-label', t('Provisional scoring', '初步评分'));
    let total = 0;
    let maximum = 0;
    let complete = criteria.length > 0;
    criteria.forEach(criterion => {
      const value = question.scores && question.scores[criterion.key];
      const max = Number(criterion.max);
      const valid = typeof value === 'number' && Number.isFinite(value) && Number.isFinite(max) && value >= 0 && value <= max;
      if (!valid) complete = false;
      if (valid) total += value;
      if (Number.isFinite(max)) maximum += max;
      const item = node('div', 'sx-score');
      item.append(node('span', '', local(criterion.label)));
      item.append(node('strong', '', valid ? `${value}/${max}` : '—'));
      scores.append(item);
    });
    return {scores, complete, total, maximum};
  }

  function questionCard(question, index) {
    const article = node('article', 'sx-question');
    const rank = node('div', 'sx-rank', String(question.rank || index + 1).padStart(2, '0'));
    rank.setAttribute('aria-hidden', 'true');
    const content = node('div', 'sx-question-content');
    const top = node('div', 'sx-question-top');
    top.append(node('span', 'sx-category', local(question.category)));
    const result = scoreDetails(question);
    if (result.complete) top.append(node('span', 'sx-total', `${t('Provisional score', '初评')} ${result.total}/${result.maximum}`));
    content.append(top);
    // Pre-event context: explicit background, else the declared pre-event sources' own summaries (no new text).
    const background = local(question.background) || (question.preSources || [])
      .filter(ref => (sources.get(ref.id) || {}).phase === 'pre').map(ref => local(ref.match)).filter(Boolean).join(' ');
    if (background) {
      const p = node('p', 'sx-background');
      p.append(node('strong', '', t('Pre-event context', '震前背景')), document.createTextNode(background));
      content.append(p);
    }
    addText(content, 'h4', 'sx-question-title', question.title);
    addText(content, 'p', 'sx-finding', question.finding);
    const plan = local(question.approach);
    if (plan) {
      const p = node('p', 'sx-approach');
      p.append(node('span', '', t('Explore', '探索方向')), document.createTextNode(plan));
      content.append(p);
    }

    // Published findings are supplied by the event data, never inferred here.
    // Post-event studies: explicit researchHighlights, else one card per declared post-event source with its summary.
    const highlights = (question.researchHighlights || []).length ? question.researchHighlights
      : (question.postSources || []).filter(ref => local(ref.match)).map(ref => ({ sourceId: ref.id, finding: ref.match }));
    highlights.forEach(highlight => {
      const source = sources.get(highlight.sourceId);
      if (!source || source.phase !== 'post') return;
      const box = node('div', 'sx-research-highlight');
      box.append(node('span', 'sx-research-label', t('Post-event research · key finding', '震后研究 · 核心发现')));
      const title = node('div', 'sx-research-title');
      const url = safeLink(source.url);
      const link = node(url ? 'a' : 'span', '', local(source.title));
      if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      title.append(link);
      const metadata = [local(source.authors), local(source.journal), source.date].filter(Boolean).join(' · ');
      if (metadata) title.append(node('span', 'sx-research-meta', metadata));
      box.append(title);
      addText(box, 'p', 'sx-research-finding', highlight.finding);
      const learning = local(highlight.learning);
      if (learning) {
        const p = node('p', 'sx-research-learning');
        p.append(node('strong', '', t('What we need to learn and test', '本项目要学习与检验')), document.createTextNode(learning));
        box.append(p);
      }
      content.append(box);
    });

    if (!highlights.length) {
      content.append(node('p', 'sx-research-pending', t('Post-event studies: not yet assessed for this question.', '震后研究：本问题尚未逐项评估。')));
    }
    // Competing explanations and the validation plan are shown expanded (compact layout 2026-12-04).
    const hypothesis = local(question.hypotheses);
    const test = local(question.test);
    if (hypothesis || test) {
      const methods = node('div', 'sx-methods');
      [[t('Competing explanations', '竞争解释'), hypothesis], [t('Validation', '验证方案'), test]].forEach(([label, text]) => {
        if (!text) return;
        const cell = node('div', 'sx-method');
        cell.append(node('h5', '', label), node('p', '', text));
        methods.append(cell);
      });
      content.append(methods);
    }
    const details = node('details', 'sx-question-details');
    const summary = node('summary', '', t('Assessment & sources', '评分与资料来源'));
    details.append(summary);
    const body = node('div', 'sx-detail-body');
    const audit = node('div', 'sx-audit');
    if (criteria.length) {
      audit.append(node('h5', '', t('Provisional assessment', '问题初评')));
      audit.append(result.scores);
      addText(audit, 'p', 'sx-score-note', question.scoreNote);
    }
    if (question.feedback) {
      const feedback = node('p', 'sx-feedback');
      feedback.append(node('strong', '', t('Scientist input', '研究者意见')));
      const message = local(question.feedback.text);
      feedback.append(document.createTextNode(message || t('Review pending', '等待研究者审查')));
      audit.append(feedback);
    }
    if (audit.childElementCount) body.append(audit);
    const refs = node('div', 'sx-source-groups');
    sourceGroup(refs, t('Pre-event context', '震前背景'), question.preSources, 'pre');
    sourceGroup(refs, t('Post-event research · evaluation', '震后研究 · 问题评价'), question.postSources, 'post');
    if (refs.childElementCount) body.append(refs);
    details.append(body);
    content.append(details);
    article.append(rank, content);
    return article;
  }

  const header = node('div', 'sx-header');
  header.append(node('p', 'kicker', 'SCIENTIFIC EXPLORATION'));
  header.append(node('h2', 'sx-heading', t('Questions for the next investigation', '下一步科学问题')));
  addText(header, 'p', 'sx-intro', data.intro);
  mount.append(header);

  const workflow = node('div', 'sx-workflow');
  [[t('01 · FORMULATE', '01 · 提出问题'), t('Pre-event context + this rupture', '震前背景 + 本次破裂')],
   [t('02 · ASSESS', '02 · 评价'), t('Published studies + scientist input', '发表研究 + 科学家意见')],
   [t('03 · TEST', '03 · 检验'), t('Competing explanations + observations', '竞争解释 + 观测验证')]]
    .forEach(([title, description]) => {
      const step = node('div', 'sx-step');
      step.append(node('span', '', title), node('strong', '', description));
      workflow.append(step);
    });
  mount.append(workflow);
  if (data.cutoff) {
    const note = node('p', 'sx-cutoff');
    note.textContent = `${t('Pre-event cutoff', '震前资料截止')} · ${data.cutoff}`;
    mount.append(note);
  }
  addText(mount, 'p', 'sx-review-note', data.reviewNote);

  // Optional event-specific context remains part of the data-driven D panel.
  // Older event data without these fields retain exactly the same rendering.
  (data.contextParagraphs || []).forEach(value => addText(mount, 'p', 'sx-intro', value));
  (data.contextFigures || []).forEach(figure => {
    const url = safeLink(local(figure.src));
    if (!url) return;
    const element = node('figure', '');
    const anchor = node('a', '');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    const img = node('img', '');
    img.src = url;
    img.alt = local(figure.alt) || local(figure.caption);
    img.loading = 'lazy';
    anchor.append(img);
    element.append(anchor);
    addText(element, 'figcaption', '', figure.caption);
    mount.append(element);
  });

  const questions = [...(data.questions || [])].sort((a, b) => (a.rank || 999) - (b.rank || 999));
  const list = node('div', 'sx-list');
  // All questions are shown expanded (compact layout 2026-12-04); only evidence/scoring stays collapsed per question.
  questions.forEach((question, i) => list.append(questionCard(question, i)));
  mount.append(list);
  if (local(data.methodNote)) {
    const detail = node('details', 'sx-method-note');
    detail.append(node('summary', '', t('How the questions are assessed', '评分与资料方法')));
    detail.append(node('p', '', local(data.methodNote)));
    mount.append(detail);
  }
})();
