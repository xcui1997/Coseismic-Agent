(() => {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  // Fourth step (D) uses the exploration section id, so pages with three tabs (English) still resolve it by element.
  const versions = ['automatic', 'agent', 'agent-review', 'nearfield', 'scientific-exploration'];

  function updateLanguageLinks(index) {
    // Keep the current section when it belongs to the selected version. A tab
    // click can leave an older section hash in the URL, so fall back to the
    // selected version when that section is inside another, hidden panel.
    const hash = location.hash.slice(1);
    const target = document.getElementById(hash);
    const targetPanel = target && panels.find(panel => panel === target || panel.contains(target));
    const fragment = target && (!targetPanel || targetPanel === panels[index]) ? hash : versions[index];
    document.querySelectorAll('.language-switch a').forEach(link => {
      const page = link.getAttribute('href').split('#')[0];
      link.setAttribute('href', `${page}#${fragment}`);
    });
  }

  function activate(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    updateLanguageLinks(index);
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activate(index);
      const top = panels[index].getBoundingClientRect().top + window.scrollY - document.querySelector('.section-nav').offsetHeight - 12;
      window.scrollTo({top: Math.max(0, top), behavior: 'smooth'});
    });
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') target = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(target, true);
    });
  });

  document.querySelectorAll('.analysis-link').forEach(link => {
    link.addEventListener('click', () => activate(versions.indexOf('nearfield')));
  });

  const arrayButtons = [...document.querySelectorAll('[data-bp-array]')];
  const alignmentGroups = [...document.querySelectorAll('[data-alignment-pages]')];
  const matrix = document.getElementById('bp-matrix');
  const matrixLink = document.getElementById('bp-matrix-link');
  arrayButtons.forEach(button => button.addEventListener('click', () => {
    arrayButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const array = button.dataset.bpArray;
    alignmentGroups.forEach(group => { group.hidden = group.dataset.alignmentPages !== array; });
    matrix.src = `figures/bp_alignment_matrix_${array}.webp`;
    matrix.alt = `${array.toUpperCase()} array: all waveform records before and after CC alignment`;
    matrixLink.href = matrix.src;
  }));

  function versionForHash() {
    const hash = location.hash.slice(1);
    const named = versions.indexOf(hash);
    if (named >= 0 && named < tabs.length) return named;
    const target = document.getElementById(hash);
    return target ? panels.findIndex(panel => panel === target || panel.contains(target)) : -1;
  }
  const requested = versionForHash();
  activate(requested >= 0 ? requested : 0);
  if (location.hash === '#scientific-exploration') {
    window.addEventListener('load', () => setTimeout(() => {
      document.getElementById('scientific-exploration')?.scrollIntoView({behavior: 'instant'});
    }, 100), {once: true});
  }
  window.addEventListener('hashchange', () => {
    const index = versionForHash();
    if (index >= 0) activate(index);
    else updateLanguageLinks(tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
  });
})();

// Generic per-array panels from the template (data-array-group): one panel visible at a time.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-array-group]').forEach(group => {
    const buttons = [...group.querySelectorAll('[data-array-key]')];
    const panels = [...group.querySelectorAll('[data-array-panel]')];
    const show = key => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.arrayKey === key)));
      panels.forEach(p => { p.hidden = p.dataset.arrayPanel !== key; });
    };
    buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.arrayKey)));
  });
});
