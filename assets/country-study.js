// Enhance the static directory. Every resource and deep link works without JS.
(() => {
  const main = document.querySelector('#destinations');
  const find = selector => main.querySelector(selector);
  const query = find('input[type=search]');
  const nav = [...main.querySelectorAll('[data-region]')];
  const choices = [...main.querySelectorAll('[data-kind]')];
  const empty = find('.dest-empty');
  const status = find('.dest-count');
  const storageKey = 'otc.countries.saved.v1';
  let area = '', kind = '';
  const fold = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
    .replace(/臺/g,'台').replace(/国/g,'國').replace(/韩/g,'韓').replace(/学/g,'學')
    .replace(/硕/g,'碩').replace(/实/g,'實').replace(/习/g,'習').replace(/职/g,'職')
    .replace(/门/g,'門').replace(/兰/g,'蘭').replace(/湾/g,'灣').replace(/[.·’']/g,'');
  const cards = [...main.querySelectorAll('.country-study-grid article')].map(el => {
    const info = el.querySelector('.dest-title').dataset;
    const region = el.closest('.country-study-region');
    const zone = el.closest('.dest-section').querySelector('h2').textContent;
    const city = el.querySelector('[data-zone]')?.dataset.zone.split('/').pop().replaceAll('_',' ') || '';
    const titles = [...el.querySelectorAll('a')].map(a=>a.title).join(' ');
    return {
      el, code:info.code, name:el.querySelector('h3').textContent,
      area:region.id, study:info.guide==='true', career:!!el.querySelector('.dest-work'),
      save:el.querySelector('.dest-save'),
      index:fold([el.textContent, titles, info.code==='XK'?'':city, info.alias, region.getAttribute('aria-label'),zone].join(' '))
    };
  });
  const byCode = new Map(cards.map(c=>[c.code,c]));
  // Full names take precedence over partial matches in headings like 英國與愛爾蘭.
  const exact = new Map([['uk','GB'],['usa','US']]);
  for (const c of cards) {
    for (const label of [c.code, c.name, c.el.querySelector('.dest-title small').textContent]) {
      exact.set(fold(label),c.code);
    }
  }
  const saved = new Set();
  try {
    const list = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(list)) list.forEach(code => { if (byCode.has(code)) saved.add(code); });
  } catch { /* Keep in memory if storage is disabled. */ }
  function mark(c) {
    const on = saved.has(c.code);
    c.save.hidden = false;
    c.save.setAttribute('aria-pressed', String(on));
    c.save.title = (on ? '取消收藏' : '收藏') + c.name;
  }
  function apply() {
    const term = fold(query.value.trim()).replace(/\s+/g,' ');
    const words = exact.has(term) ? [term] : term.split(' ').filter(Boolean);
    let n = 0;
    for (const c of cards) {
      const show = (!area || c.area === area) && (!kind || (kind==='saved' ? saved.has(c.code) : c[kind]))
        && words.every(word => exact.has(word) ? c.code===exact.get(word) : c.index.includes(word));
      c.el.hidden = !show;
      if (show) n++;
    }
    for (const group of main.querySelectorAll('.dest-section')) {
      const count = group.querySelectorAll('article:not([hidden])').length;
      group.hidden = count===0;
      group.querySelector('small').textContent = count+' 個目的地';
    }
    for (const group of main.querySelectorAll('.country-study-region'))
      group.hidden = !group.querySelector('.dest-section:not([hidden])');
    nav.forEach(a => {
      if (a.hash === '#'+area) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
    choices.forEach(el => el.setAttribute('aria-pressed', String(kind===el.dataset.kind)));
    find('.dest-options [data-reset]').setAttribute('aria-pressed', String(!area && !kind && !words.length));
    find('[data-kind="saved"] b').textContent = saved.size;
    status.textContent = n+' / '+cards.length+' 個目的地';
    empty.hidden = n!==0;
    if (!n) empty.querySelector('p').textContent = kind==='saved' && !saved.size
      ? '按卡片右上角的書籤，即可在這裏查看收藏的目的地。'
      : '找不到符合條件的目的地。試試其他名稱，或清除篩選。';
  }
  function setHash(hash) {
    if (location.hash!==hash) history.replaceState(history.state,'',location.pathname+location.search+hash);
  }
  function reset() {
    query.value=''; area=kind=''; setHash(''); apply();
  }
  cards.forEach(c => {
    mark(c);
    c.save.addEventListener('click', () => {
      if (saved.has(c.code)) saved.delete(c.code); else saved.add(c.code);
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
      mark(c);
      apply();
      if (c.el.hidden) find('[data-kind="saved"]').focus();
    });
  });
  nav.forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0) return;
    e.preventDefault();
    area = area === a.hash.slice(1) ? '' : a.hash.slice(1);
    setHash(area?'#'+area:'');
    apply();
  }));
  choices.forEach(el => el.addEventListener('click', () => {
    kind = kind===el.dataset.kind ? '' : el.dataset.kind;
    if (location.hash.startsWith('#destination-')) setHash('');
    apply();
  }));
  main.querySelectorAll('[data-reset]').forEach(btn=>btn.addEventListener('click', () => {
    reset();
    query.focus();
  }));
  query.addEventListener('input', () => {
    if (location.hash.startsWith('#destination-')) setHash('');
    apply();
  });
  function deepLink(){
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (target && target.matches('.country-study-region, .country-study-grid article')){
      area = target.matches('article') ? '' : id;
      kind=''; query.value='';
      apply();
      target.scrollIntoView({block:'start'});
    } else {
      if (!id) area='';
      apply();
    }
  }
  find('.dest-controls').hidden=false;
  window.addEventListener('hashchange',deepLink);
  deepLink();

  // One named location per card. Compute the time only for cards near the viewport.
  const visible = new Set(), clocks = new Map();
  function refresh() {
    const now = new Date();
    for (const el of visible) {
      const clock = el.querySelector('[data-zone]');
      if (!clock) continue;
      const zone = clock.dataset.zone;
      try {
        if (!clocks.has(zone)) clocks.set(zone,new Intl.DateTimeFormat('en-GB',{
          timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'
        }));
        clock.querySelector('time').textContent=clocks.get(zone).format(now);
        clock.hidden=false;
      } catch { clock.hidden=true; }
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      for (const e of entries) if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      refresh();
    },{rootMargin:'260px'});
    cards.forEach(c=>observer.observe(c.el));
  } else { cards.forEach(c=>visible.add(c.el)); }
  let timer;
  function tick(){
    clearTimeout(timer);
    if (document.hidden) return;
    refresh();
    timer=setTimeout(tick,60025-Date.now()%60000);
  }
  document.addEventListener('visibilitychange',tick);
  tick();
})();
