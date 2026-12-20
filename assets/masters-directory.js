// A shared, progressively enhanced directory. The static page contains every card.
(() => {
  const root = document.getElementById('directory');
  if (!root?.querySelector('#masters-filter')) return;
  const all = selector => [...root.querySelectorAll(selector)];
  const tabs = all('.cd-tab'), options = all('.ms-options'), cards = all('.cd-card');
  const headings = all('.cd-sec'), query = root.querySelector('.cd-search');
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'ms-reset';
  reset.textContent = '清除搜尋';
  reset.addEventListener('click', () => { query.value = ''; update(); query.focus(); });
  query.after(reset);
  // Consecutive one-card topics share a row on wide screens.
  const singles = headings.map(h => {
    const c = h.nextElementSibling;
    return c && c.matches('.cd-card:not(.cd-mini,.cd-wide)') && !c.nextElementSibling?.matches('.cd-card') ? c : null;
  });
  singles.forEach((card, i) => {
    if (!card || ![singles[i-1], singles[i+1]].some(other => other?.dataset.tab === card.dataset.tab)) return;
    const tile = document.createElement('div');
    tile.className = 'ms-tile';
    headings[i].before(tile);
    tile.append(headings[i], card);
  });
  const normal = s => s.normalize('NFKC').trim().toLowerCase();
  const indexed = cards.map(card => {
    const details = card.querySelector('template.cd-more')?.content.textContent || '';
    const group = headings.find(h => h.dataset.sec === card.dataset.sec);
    return [card, normal([card.dataset.tab, group?.querySelector('strong')?.textContent, card.textContent, details].join(' '))];
  });
  const categoryOf = key => cards.find(c => c.dataset.sec === key)?.dataset.tab;
  let current = 'all', group = '';
  function update() {
    const term = normal(query.value), totals = new Map();
    reset.hidden = !query.value;
    let count = 0;
    for (const [card, text] of indexed) {
      const {tab, sec} = card.dataset;
      const show = (current === 'all' || current === tab) && (!group || group === sec) && text.includes(term);
      card.hidden = !show;
      if (show) {
        totals.set(sec, (totals.get(sec) || 0) + 1);
        count++;
      }
    }
    for (const heading of headings) {
      const n = totals.get(heading.dataset.sec) || 0;
      heading.hidden = !n;
      heading.querySelector('em').textContent = n + ' 項';
    }
    root.querySelector('.cd-count').textContent = count;
    root.querySelector('.cd-empty').style.display = count ? 'none' : 'block';
  }
  function select(tab, key = '', clear = false) {
    current = tab;
    group = key;
    if (clear) query.value = '';
    for (const button of tabs) {
      const active = button.dataset.tab === tab;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', String(active));
    }
    let title = tab === 'all' ? '全部項目' : tab;
    for (const row of options) {
      row.hidden = row.dataset.category !== tab;
      for (const button of row.children) {
        const active = button.dataset.group === key;
        button.setAttribute('aria-pressed', String(active));
        if (active && key && !row.hidden) title += ' · ' + button.textContent;
      }
    }
    root.querySelector('.cd-grouphead strong').textContent = title;
    update();
  }
  function move(tab, key, clear = false) {
    select(tab, key, clear);
    const target = group && cards.find(c => c.dataset.sec === group && c.id);
    const heading = group && headings.find(h => h.dataset.sec === group && h.id);
    history.replaceState(null, '', '#' + (heading?.id || target?.id || 'directory'));
  }
  tabs.forEach(b => b.addEventListener('click', () => move(b.dataset.tab, '')));
  options.forEach(row => row.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) move(row.dataset.category, button.dataset.group);
  }));
  query.addEventListener('input', update);
  // Handle existing direct links, including links shared before regrouping.
  function reveal() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const node = document.getElementById(id);
    if (!node || !root.contains(node)) return;
    const target = node.closest('.cd-card, .cd-sec');
    if (!target) return;
    const key = target.dataset.sec;
    const tab = categoryOf(key);
    if (!tab) return;
    select(tab, options.some(row => row.dataset.category === tab) ? key : '', true);
    const first = cards.find(c => !c.hidden);
    const destination = target === first || target.classList.contains('cd-sec') ? root : target;
    destination.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange', reveal);
  const hero = document.getElementById('hero-facts');
  hero?.addEventListener('click', e => {
    const link = e.target.closest('a[data-cd-tab]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    move(link.dataset.cdTab, '', true);
    root.scrollIntoView({block:'start'});
    tabs.find(b => b.dataset.tab === current)?.focus({preventScroll:true});
  }, true);
  select('all');
  // Native fragment scrolling can run after deferred scripts have executed.
  if (location.hash) {
    if (document.readyState === 'complete') reveal();
    else window.addEventListener('load', () => { reveal(); requestAnimationFrame(reveal); }, {once:true});
  }
})();
