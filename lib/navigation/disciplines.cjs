// One primary discipline per course. The admission flags can overlap.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

function bindUclFilters() {
  const d = document.getElementById('directory');
  const tabs = [...d.querySelectorAll('.cd-tab[data-tab]')];
  const filters = [...d.querySelectorAll('[data-criterion]')];
  const cards = [...d.querySelectorAll('article.cd-card')];
  const sections = [...d.querySelectorAll('.cd-sec')];
  const search = d.querySelector('.cd-search');
  const words = new Map(cards.map(c => [c, c.textContent.toLowerCase()]));
  const criteria = new Set();
  let subject = 'all';
  function render() {
    const term = search.value.trim().toLowerCase();
    const counts = {};
    let n = 0;
    for (const card of cards) {
      const tags = (card.dataset.entry || '').split(' ');
      const shown = (subject === 'all' || card.dataset.tab === subject) &&
        [...criteria].every(key => tags.includes(key)) && (!term || words.get(card).includes(term));
      card.style.display = shown ? '' : 'none';
      card.hidden = !shown;
      if (shown) {
        n++;
        const id = card.dataset.sec;
        counts[id] = (counts[id] || 0) + 1;
      }
    }
    sections.forEach(h => {
      const count = counts[h.dataset.sec] || 0;
      h.style.display = count ? '' : 'none';
      h.hidden = !count;
      h.querySelector('em').textContent = count + ' 項';
    });
    [...tabs, ...filters].forEach(b => {
      const used = b.dataset.criterion ? criteria.has(b.dataset.criterion) : subject === b.dataset.tab;
      b.classList.toggle('on', used);
      b.setAttribute('aria-pressed', String(used));
    });
    d.querySelector('.cd-count').textContent = n;
    d.querySelector('.cd-empty').style.display = n ? 'none' : 'block';
    d.querySelector('[data-clear-ucl]').disabled = !(criteria.size || term || subject !== 'all');
  }
  function reset() {
    subject = 'all';
    search.value = '';
    criteria.clear();
  }
  function jump(hash, scroll) {
    const tab = tabs.find(b => '#sec-' + b.dataset.sec === hash);
    const criterion = filters.find(b => '#' + b.id === hash);
    const course = cards.find(c => c.id && '#' + c.id === hash);
    if (!tab && !criterion && !course && hash !== '#directory') return;
    reset();
    if (tab) subject = tab.dataset.tab;
    if (criterion) criteria.add(criterion.dataset.criterion);
    render();
    if (scroll) (course || d).scrollIntoView({block:'start'});
  }
  function changed() {
    render();
    if (/^#(?:sec-|topic-0$)/.test(location.hash)) history.replaceState(null, '', '#directory');
  }
  tabs.forEach(b => b.addEventListener('click', () => {subject = b.dataset.tab; changed();}));
  filters.forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.criterion;
    if (criteria.has(id)) criteria.delete(id);
    else criteria.add(id);
    changed();
  }));
  search.addEventListener('input', changed);
  d.querySelector('[data-clear-ucl]').addEventListener('click', () => {reset(); changed();});
  document.querySelectorAll('#hero-facts a[data-cd-tab]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      jump(link.hash, true);
      history.replaceState(null, '', link.hash);
      d.focus({preventScroll:true});
    });
  });
  window.addEventListener('hashchange', () => jump(location.hash, true));
  render();
  if (location.hash) {
    jump(location.hash, false);
    window.addEventListener('load', () => {
      if (/^#sec-(soc|hum|sci|low|hot)$/.test(location.hash)) d.scrollIntoView({block:'start'});
    }, {once:true});
  }
}

module.exports = (root) => {
  const file = path.join(root, 'zh/services/ucl-undergraduate/index.html');
  let page = fs.readFileSync(file, 'utf8');
  if (page.includes('data-ucl-disciplines="1"')) return;
  const groups = [
    ['soc','社會科學','社會、教育、經濟、管理與法律'],
    ['hum','人文藝術','語言、歷史、哲學、媒體與藝術'],
    ['sci','理工醫學','數理、電腦、工程、建築與醫學']
  ];
  // Retain the existing subject assignments. Use the course code, never a row index,
  // when placing programmes that were previously listed only under a threshold.
  const byCode = new Map([
    ['LL80','soc'], ['R991','hum'], ['X300','soc'], ['170C','sci'],
    ['F400','hum'], ['X302','soc'], ['X313','soc'], ['Q481','hum'], ['GL00','soc'],
    ['P300','hum'], ['G400','sci'], ['C800','soc'], ['K100','sci'], ['N290','soc'],
    ['H300','sci'], ['W100','hum'], ['M100','soc'], ['GLN0','sci']
  ]);
  const cards = [...page.matchAll(/<article class="cd-card"[^>]*>[\s\S]*?<\/article>/g)].map(([body]) => {
    const code = body.match(/<span>UCAS ([A-Z0-9]+)<\/span>/)[1];
    const sec = body.match(/data-sec="([^"]+)"/)[1];
    const rate = Number(body.match(/發錄取 (\d+)%/)[1]);
    const key = byCode.get(code) || sec;
    const group = groups.find(g => g[0] === key);
    assert(group, 'Unclassified UCL course ' + code);
    const flags = [];
    if (body.includes('class="ap-score">A-level ABB；')) flags.push('low');
    if (sec === 'hot') flags.push('hot');
    const attrs = 'data-tab="' + group[1] + '" data-sec="' + key + '"' +
      (flags.length ? ' data-entry="' + flags.join(' ') + '"' : '');
    return {code, key, rate, flags, body:body.replace(/data-tab="[^"]+" data-sec="[^"]+"/, attrs)};
  });
  assert.equal(cards.length, 51);
  assert.equal(new Set(cards.map(c => c.code)).size, cards.length);
  const entryCount = flag => cards.filter(c => c.flags.includes(flag)).length;
  const anchors = [], headings = [];
  const tabs = ['<button type="button" class="cd-tab on" data-tab="all" aria-pressed="true">全部</button>'];
  for (const [key, label, note] of groups) {
    const list = cards.filter(c => c.key === key).sort((a, b) => b.rate - a.rate);
    const n = list.length;
    const range = list[n-1].rate + '–' + list[0].rate + '%';
    anchors.push('<a href="#sec-'+key+'" data-cd-tab="'+label+'"><strong class="hf-value">'+label+'<span class="hf-count">（'+n+' 項）</span></strong><span class="hf-note">發錄取 '+range+'</span><span class="hf-more">看 '+n+' 項 →</span></a>');
    tabs.push('<button type="button" class="cd-tab" data-tab="'+label+'" data-sec="'+key+'" aria-pressed="false">'+label+'</button>');
    headings.push('<div class="cd-sec" data-sec="'+key+'" role="heading" aria-level="3" id="sec-'+key+'"><strong>'+label+'</strong><span>'+note+'</span><em>'+n+' 項</em></div>',...list.map(c => c.body));
  }
  function swap(re, content) {
    const pre = page;
    page = page.replace(re, () => content);
    assert.notEqual(page, pre, 'UCL source not recognized: ' + re);
  }
  const sourceSearch = page.match(/<input class="cd-search"[^>]+>/)[0];
  const criteria = [
    ['low', '低分門檻', 'A-level ABB，UCL 本科最低一檔分數線'],
    ['hot', '熱門難進', '申請人數多，分數達標也不一定錄取']
  ].map(([key,label,desc]) => '<button id="sec-'+key+'" type="button" class="ucl-criterion" data-criterion="'+key+'" aria-pressed="false" title="'+desc+'">'+label+'（'+entryCount(key)+'）</button>');
  swap(/<aside [^>]*id="hero-facts"[^>]*>[\s\S]*?<\/aside>/,
       '<aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="按學科選專業">'+anchors.join('')+'</aside>');
  swap('<section class="cd" id="directory">','<section class="cd" id="directory" data-ucl-disciplines="1" tabindex="-1" aria-label="UCL 本科學科與申請條件">');
  swap(/<div class="cd-bar">[\s\S]*?<\/div>/,
       '<div class="cd-bar" role="group" aria-label="學科">'+tabs.join('')+sourceSearch+'</div>\n'+
       '<div class="ucl-criteria" role="group" aria-label="申請條件，可複選">'+
       '<span>申請條件</span>'+criteria.join('')+'<button type="button" data-clear-ucl disabled>重設</button></div>');
  swap('<div class="cd-grouphead">全部要點','<div class="cd-grouphead" role="status" aria-live="polite">符合條件的專業');
  swap(/<div class="cd-grid">[\s\S]*?<\/article>\s*<\/div>\s*(?=<p class="cd-empty">)/,
       '<div class="cd-grid">'+headings.join('\n')+'</div>\n');
  swap(/<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\);[\s\S]*?<\/script>/,
       '<script>('+bindUclFilters.toString()+')();</script>');
  swap(/<script>\(\(\)=>\{const p=document\.getElementById\('hero-facts'\);[\s\S]*?<\/script>/,'');
  const css = fs.readFileSync(path.join(__dirname,'disciplines.css'),'utf8');
  swap('</head>', '<style id="ucl-disciplines-css">'+css+'</style>\n</head>');
  fs.writeFileSync(file, page);
};
