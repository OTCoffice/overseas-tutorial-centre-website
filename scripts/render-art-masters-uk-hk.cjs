// 藝術碩士：按地區、國家、專業、插畫方向逐層篩選（tab＝地區，country＝國家）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory, renderCard } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/art-masters-uk-hk.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('我想諮詢藝術碩士申請。\n本科專業：\n方向：\n目標院校：');
const hero = `<section class="page-hero services-hero" data-hero-size="compact" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="藝術碩士"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 碩士申請</div><h1>藝術碩士</h1><h2>英國、歐洲、美洲、亞洲、澳紐</h2><p class="hero-sub">${new Set(a.directory.cards.map(c=>c.country)).size} 個國家和地區、${a.directory.cards.length} 項藝術與設計碩士，先選地區再選國家，逐項比較學費、作品集和語言要求。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/subject-planning/" title="返回上級：學科規劃">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const artCSS = `<style id="art-layout">
.art-directory{max-width:1120px;margin:auto;color:#1b263d}
.art-nav,.art-nav nav,.art-filter,.art-search{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.art-nav{justify-content:space-between;margin:12px 20px 2px;color:#586477;font-size:12px}
.art-nav nav+nav{gap:16px}
.art-nav .page-parent-link::before{content:none}
.art-nav nav a:hover,.art-resources a:hover{text-decoration:underline}
#directory .art-filter button,#art-reset{width:max-content!important;flex:none!important}
.art-directory a:not(.cd-p){color:#185369;text-underline-offset:3px}
.art-directory :is(a,button,summary,input):focus-visible{outline:2px solid #1c6483;outline-offset:2px}
html:root body.art-masters-page .art-directory #directory [hidden]{display:none!important}
html:root body.art-masters-page #directory{padding:8px 20px 14px!important}
#directory .cd-head h2,.art-resources h2{font:700 17px/1.45 "Noto Serif CJK TC",serif;margin:5px 0 10px;border-left:3px solid #74333a;padding-left:9px}
#directory .cd-bar{gap:8px 16px;justify-content:space-between;margin:0 0 9px}
#directory .art-filter{gap:5px;margin:0}
#directory .art-filter b{font:600 12px/1.6 sans-serif;color:#38495e;min-width:4.4em}
#directory .art-search{gap:8px;flex-wrap:nowrap;max-width:100%}
#directory .art-search .cd-search{min-width:0!important;border-radius:6px}
#directory .art-filter button,#art-reset{box-sizing:border-box;display:inline-flex;align-items:center;min-height:30px;cursor:pointer;padding:3px 12px;border-radius:5px;border:1px solid #c9d0d6;background:#fff;color:#19354c;white-space:nowrap;font:var(--swg-font)!important}
#directory .art-filter button.on{background:#16334c;border-color:#16334c;color:white;box-shadow:inset 0 -2px #d3ad57}
#directory .art-filter button:hover:not(.on),#art-reset:hover{background:#f6f2e7;border-color:#ab9254}
#directory #art-countries,#directory #art-subjects,#directory #art-directions{padding:6px 0;border-top:1px solid #dde2e4;margin-bottom:5px}
#directory #art-countries .on{background:#7a5f1c;border-color:#7a5f1c}
#directory #art-subjects .on{background:#215a59;border-color:#215a59}
#directory #art-directions .on{background:#74333a;border-color:#74333a}
#directory .cd-grid>.cd-card .ap-g{margin-bottom:0}
#directory .cd-tip{font:var(--swg-font)!important;margin:6px 0 10px;padding:7px 11px}
#directory .cd-grouphead{font-size:13px;margin:8px 0}
#directory .cd-grid .cd-sec{margin-top:4px!important}
html:root body.art-masters-page #directory #illustration-guide{width:100%!important;grid-column:1/-1;margin:0!important}
#directory .art-anchor{display:block;position:absolute;top:0;left:0;scroll-margin-top:96px}
#directory .cd-card{position:relative;min-width:0;overflow-wrap:anywhere}
#directory .cd-card .ap-head{flex-wrap:wrap}
#directory .ap-uni{flex:1 1 145px}
#directory .ap-g dd{min-width:0;overflow-wrap:anywhere}
html:root body.art-masters-page #directory .cd-card .cd-desc{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;overflow:visible!important;max-height:none!important;height:auto!important}
#directory [data-subjects="插畫"] .ap-g{margin-top:auto}
#directory [data-subjects="插畫"] .ap-g dl{grid-template-columns:3.2em minmax(0,1fr)}
#directory .ill-topic{color:#27394b}
.art-resources{margin:0 20px;display:grid;grid-template-columns:2fr 1fr;gap:24px;border-top:1px solid #d8d4c7;padding:14px 0}
.art-resources :is(section,details,a){scroll-margin-top:96px}
.art-resources details,.art-resources section>a{border-bottom:1px solid #e0ded6;font:var(--swg-font)}
.art-resources summary,.art-resources section>a{cursor:pointer;padding:9px 2px;color:#174d61}
.art-resources section>a{display:flex;justify-content:space-between}
.art-resources details div{padding:0 13px 10px}
.art-resources details :is(p,h4,ul){margin:4px 0;font-size:12px;line-height:1.65}
.art-resources .cd-source{color:#606777}
.art-return{margin:6px 20px 22px;font-size:12px;display:inline-block}
@media(min-width:761px){
html:root body:is(body,#otc-compact-layout).art-masters-page .page-hero #hero-facts.service-hero-panel.hf-compact:not(:has(>a:nth-child(5))){grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:stretch!important}
}
@media(max-width:760px){
html:root body.art-masters-page #directory{padding-inline:14px!important}
.art-nav,.art-resources,.art-return{margin-inline:14px}
.art-resources{grid-template-columns:1fr;gap:12px}
#directory .art-filter button,#art-reset{padding-inline:9px}
#directory .art-filter{gap:4px}
#directory .art-filter b{min-width:4em}
#directory .art-search{width:auto}
}
</style>`;
// All filter values come from the course records. Guides and services live outside this collection.
const d = a.directory;
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const counts = Object.fromEntries(d.tabs.map(t => [t.id, d.cards.filter(c => c.tab === t.id).length]));
const ids = new Set();
for (const card of [...d.cards, ...a.comparisons, ...a.services]) {
  if (!card.id || ids.has(card.id)) throw Error('Missing or repeated item ID: ' + card.id);
  ids.add(card.id);
}
for (const c of d.cards) {
  if (!counts[c.tab] || !c.subjects?.length || !d.countries.some(x => x.id === c.country && x.tab === c.tab)) throw Error('Missing destination or subject: ' + c.id);
}
const tabs = d.tabs.filter(t => counts[t.id]);
const crumb = `<div class="art-nav"><nav aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / <a href="/zh/subject-planning/#sec-art">藝術設計</a> / 藝術碩士</nav>
<nav aria-label="延伸閱讀"><a href="#sec-cmp">選校與學歷認可</a><a href="#sec-svc">申請服務</a></nav></div>`;
const filterRow = (id, title, attr, values, all) =>
  `<div id="${id}" class="art-filter" role="group" aria-label="${title}" hidden><b>${title}</b>
  ${['', ...new Set(values)].map(v => `<button class="art-choice" type="button" data-${attr}="${esc(v)}" aria-pressed="${!v}">${esc(v || all)}</button>`).join('')}</div>`;
const countries = d.countries.filter(x => d.cards.some(c => c.country === x.id));
const countryRow = `<div id="art-countries" class="art-filter" role="group" aria-label="國家" hidden><b>國家</b>
  <button class="art-choice" type="button" data-country="" aria-pressed="true">全部國家</button>${countries.map(x => `<button class="art-choice" type="button" data-country="${esc(x.id)}" data-area="${esc(x.tab)}" aria-pressed="false">${esc(x.label)}</button>`).join('')}</div>`;
const afterBar = countryRow + filterRow('art-subjects','專業','subject',d.cards.flatMap(c=>c.subjects),'全部專業')
  + filterRow('art-directions','插畫方向','direction',d.cards.flatMap(c=>c.directions || []),'全部方向');
const groups = countries.map(x => ({id:x.id, label:x.label, desc:x.desc, anchor:'area-' + x.id}));
// 只提示最近六個未過期的截止日
const dueKey = s => { const m = s.match(/(\d+)\/(\d+)$/); return m ? +m[1] * 100 + +m[2] : 9999; };
const soonest = Object.values(d.deadlines).sort((x,y) => dueKey(x) - dueKey(y)).slice(0,6);
const render = c => {
  const guide = c.anchor === 'uk-illustration' ? a.illustrationIntro : '';
  const anchor = c.anchor ? `<span class="art-anchor" id="${esc(c.anchor)}"></span>` : '';
  const attrs = `data-country="${esc(c.country)}" data-deadline="${esc(d.deadlines[c.id] || '')}" data-subjects="${esc(c.subjects.join('|'))}" data-directions="${esc((c.directions || []).join('|'))}"`;
  return guide + renderCard(c).replace('<article class="cd-card"', `<article class="cd-card" ${attrs}`)
    .replace('<div class="cd-top">', anchor + '<div class="cd-top">');
};
const directory = st.apHead(renderCardDirectory({
  ...d, tip:soonest.join('、'), tabs, groups, cards:d.cards.map(c => ({...c, group:c.country}))
}, {render, afterBar, script:'<script src="/assets/cd-detail.js?v=20261130b" defer></script>'}))
  .replace('<main class="cd" id="directory">','<section class="cd" id="directory" aria-label="課程目錄">')
  .replace('</main>','</section>')
  .replace('<div class="cd-bar">','<div class="cd-bar"><div class="art-filter" role="group" aria-label="地區"><b>地區</b>')
  .replace('<input class="cd-search"', '</div><div class="art-search"><input class="cd-search"')
  .replace('aria-label="搜尋"></div>','aria-label="搜尋課程"><button type="button" id="art-reset">重設</button></div></div>')
  .replace(/(<div class="cd-tip"><b>.*?<\/b>)(.*?)(<\/div>)/,'$1<span class="art-deadlines">$2</span>$3')
  .replace('<div class="cd-grouphead">','<div class="cd-grouphead" role="status" aria-live="polite">')
  .replace('沒有符合的項目，換個關鍵詞試試。','沒有符合的課程。請更換關鍵詞，或按「重設」查看全部課程。');
const resources = `<div class="art-resources">
<section id="sec-cmp" aria-labelledby="art-compare"><h2 id="art-compare">選校與學歷認可</h2>
${a.comparisons.map(c=>`<details id="${esc(c.id)}"><summary>${esc(c.label)}</summary><div>${c.intro || ''}${c.more}</div></details>`).join('\n')}</section>
<section id="sec-svc" aria-labelledby="art-services"><h2 id="art-services">OTC 申請服務</h2>
${a.services.map(c=>`<a id="${esc(c.id)}" href="${esc(c.primary.href)}">${esc(c.label)} <span aria-hidden="true">→</span></a>`).join('\n')}</section>
</div><a class="art-return" href="#directory">返回課程目錄 ↑</a>`;

function activateArtDirectory() {
  const root = document.getElementById('directory');
  const find = selector => root.querySelector(selector);
  const list = selector => Array.from(root.querySelectorAll(selector));
  const guide = find('#illustration-guide');
  const search = find('.cd-search');
  const rows = list('.cd-card').map(node => {
    const area = node.dataset.tab;
    const country = node.dataset.country;
    const subjects = node.dataset.subjects.split('|');
    const directions = node.dataset.directions.split('|').filter(Boolean);
    const label = find('.cd-tab[data-tab="' + area + '"]').textContent;
    const place = find('[data-country="' + country + '"].art-choice').textContent;
    const words = [label, place, ...subjects, ...directions, node.textContent,
      node.querySelector('template')?.content.textContent || ''].join(' ').toLowerCase();
    return {node,area,country,subjects,directions,words};
  });
  let area = 'all', country = '', subject = '', direction = '';
  function select(button, active) {
    button.classList.toggle('on', active);
    button.setAttribute('aria-pressed', String(active));
  }
  function update() {
    const inArea = rows.filter(c => area === 'all' || c.area === area);
    const local = inArea.filter(c => !country || c.country === country);
    list('.cd-tab').forEach(b => select(b,b.dataset.tab === area));
    const many = new Set(inArea.map(c => c.country)).size > 1;
    find('#art-countries').hidden = area === 'all' || !many;
    list('.art-choice[data-country]').forEach(b => {
      b.hidden = !!b.dataset.country && b.dataset.area !== area;
      select(b,country === b.dataset.country);
    });
    find('#art-subjects').hidden = area === 'all';
    list('[data-subject]').forEach(b => {
      b.hidden = !!b.dataset.subject && !local.some(c => c.subjects.includes(b.dataset.subject));
      select(b,subject === b.dataset.subject);
    });
    const bySubject = local.filter(c => !subject || c.subjects.includes(subject));
    find('#art-directions').hidden = subject !== '插畫' || !bySubject.some(c => c.directions.length);
    list('[data-direction]').forEach(b => {
      b.hidden = !!b.dataset.direction && !bySubject.some(c => c.directions.includes(b.dataset.direction));
      select(b,direction === b.dataset.direction);
    });
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const visible = bySubject.filter(c => (!direction || c.directions.includes(direction)) &&
      words.every(w => c.words.includes(w)));
    rows.forEach(c => { c.node.hidden = !visible.includes(c); });
    list('.cd-sec').forEach(h => {
      const count = visible.filter(c => c.country === h.dataset.sec).length;
      h.hidden = !count;
      h.querySelector('em').textContent = count + ' 項';
    });
    const due = s => { const m = s.match(/(\d+)\/(\d+)$/); return m ? m[1] * 100 + +m[2] : 9999; };
    const deadlines = visible.map(c => c.node.dataset.deadline).filter(Boolean).sort((x,y) => due(x) - due(y)).slice(0,6);
    find('.cd-tip').hidden = !deadlines.length;
    find('.art-deadlines').textContent = deadlines.join('、');
    guide.hidden = !visible.some(c => c.area === 'uk' && c.subjects.includes('插畫'));
    if (guide.hidden) guide.open = false;
    find('.cd-count').textContent = visible.length;
    find('.cd-empty').style.display = visible.length ? 'none' : 'block';
  }
  // An explicit change of destination or subject starts a new branch.
  function choose(next, major = '', land = '') {
    area = next;
    country = land;
    subject = major;
    direction = '';
    update();
  }
  function clearHash() {
    if (location.hash) history.replaceState(history.state,'',location.pathname + location.search);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !b.matches('.cd-tab,.art-choice,#art-reset')) return;
    clearHash();
    if (b.id === 'art-reset') {
      search.value = '';
      guide.open = false;
      choose('all');
    } else if (b.matches('.cd-tab')) {
      choose(b.dataset.tab);
    } else if (b.hasAttribute('data-country')) {
      choose(area,'',b.dataset.country);
    } else if (b.hasAttribute('data-subject')) {
      choose(area,b.dataset.subject,country);
    } else {
      direction = b.dataset.direction;
      update();
    }
  });
  search.addEventListener('input', () => { clearHash(); update(); });
  // Hero shortcuts, including ones clicked after a zero-result search.
  const hero = document.getElementById('hero-facts');
  hero.addEventListener('click', e => {
    if (e.target.closest('a[data-cd-tab]')) search.value = '';
  }, true);
  function reveal(id) {
    const target = document.getElementById(id);
    if (!target || !target.closest('.art-directory') || target === root) return;
    const card = target.closest('.cd-card');
    if (target === guide || card || target.matches('.cd-sec')) {
      search.value = '';
      if (target === guide || card?.dataset.subjects.split('|').includes('插畫')) {
        choose('uk','插畫');
        guide.open = target === guide;
      } else {
        const id = card?.dataset.country || target.dataset.sec;
        const row = rows.find(c => c.country === id);
        choose(row.area,'',id);
      }
    }
    if (target.matches('details')) target.open = true;
    target.scrollIntoView({block:'start'});
  }
  function followHash() {
    if (location.hash) reveal(location.hash.slice(1));
  }
  window.addEventListener('hashchange', followHash);
  document.querySelector('.art-directory').addEventListener('click',e => {
    const link = e.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) followHash();
  });
  update();
  followHash();
}
const body = hero + `<main class="art-directory">${crumb}${directory}${resources}</main>
<script>(${activateArtDirectory.toString()})();</script>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'art-masters-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '藝術碩士｜英歐美澳亞藝術與設計課程', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', '<style id="cd-pay">html body .cd .cd-btns a[href*="buy.stripe.com"],html body .cd .cd-btns a[href*="buy.stripe.com"]:visited{background:#b5272d!important;color:#fff!important;font-weight:700}</style>' + st.apcss + st.rulecss + '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><link rel="stylesheet" href="/assets/study-work-guide.css?v=20261219b"></head>')
  .replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/subject-planning/">')
  .replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習');
html = heroFacts(html, tabs.map(t => ({
  tab:t.id, value:t.label, note:t.note, count: counts[t.id] + ' 項'
})), counts).replace('aria-label="重點數字"','aria-label="按地區查看課程"')
  .replace('</head>',artCSS + '</head>');
const out = path.join(__dirname, '..', a.file);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'apply-pay-note.cjs'), out], { stdio: 'inherit' });
console.log('ok', a.route, d.cards.length, 'cards');
// Directory-only rebuilds preserve the curated search descriptions and existing URLs.
if (!process.argv.includes('--page-only')) require('./index-art-masters-uk-hk.cjs');
