// 遊戲留學：content/game-design.cjs → 分區卡片目錄＋hero 色塊（與分區一一對應）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = require('../content/game-design.cjs');
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('想諮詢遊戲設計留學申請。\n想讀本科還是碩士：\n學校和專業：\n均分（滿分制）：\n雅思／托福：\n有沒有作品：');
const { renderCard } = require('../content/card-directory.cjs');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 院校小卡（2026-12-22）：學生不看外文官網，官方來源收進「詳情」，主按鈕為「委託申請」，價格放卡內「服務費」一行。資料改 content/game-design.cjs。
const render = c => !c.small ? renderCard(c) : `<article class="cd-card pb-s" data-tab="${esc(c.tab)}" data-sec="${esc(c.group)}" id="${esc(c.id)}">
<div class="pb-top"><span>${esc(c.loc)}</span>${c.badge ? `<b>${esc(c.badge)}</b>` : ''}</div>
<h3>${esc(c.title)}</h3><p class="pb-en" lang="en">${esc(c.en)}</p><p class="pb-prog">${esc(c.prog)}</p>
<dl class="pb-facts">${c.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd${k === '學費' ? ' class="pb-fee"' : k === '截止' ? ' class="pb-due"' : ''}>${esc(v)}</dd>`).join('')}</dl>
<template class="cd-more">${c.more}</template>
<div class="cd-btns"><a class="cd-s" href="${esc(c.secondary.href)}" target="_blank" rel="noopener" aria-label="${esc(c.title)} ${esc(c.secondary.label)}">${esc(c.secondary.label)}</a></div><button type="button" class="ar-wx" data-wx>微信 overseasus</button></article>`;
const X = 'html:root body:is(body,#otc-compact-layout) .cd ';
const pbcss = `<style id="pb-cards">${X}.cd-grid{grid-template-columns:repeat(12,minmax(0,1fr))!important;gap:12px}${X}.cd-grid>.cd-card{grid-column:span 4}${X}.cd-grid>.cd-card:is([data-sec="route"],[data-sec="svc"]){grid-column:span 3}${X}.cd-grid>.cd-wide{grid-column:1/-1}${X}.cd-grid>.pb-s{grid-column:span 3;padding:10px 11px!important;gap:3px!important;border-top-width:2px}
${X}.pb-top{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;font-size:11px!important;color:#6b7280;line-height:1.4}${X}.pb-top span{font-size:11px!important}${X}.pb-top b{flex:none;background:#74333a;color:#fff;font-size:10.5px!important;font-weight:700;padding:1px 6px;border-radius:3px}
${X}.pb-s h3{font-size:14px!important;font-weight:700;line-height:1.35;margin:2px 0 0!important}${X}.pb-en{font-family:Georgia,serif!important;font-size:11.5px!important;color:#74333a!important;margin:0!important;line-height:1.35}${X}.pb-prog{font-size:11.5px!important;color:#4b5563;margin:3px 0 0!important;line-height:1.45}
${X}.pb-facts{display:grid;grid-template-columns:auto 1fr;gap:1px 8px;margin:6px 0 8px!important;padding:6px 8px;background:#f7f5ef;border-radius:5px;font-size:12px!important;line-height:1.5}${X}.pb-facts dt{color:#6b7280;font-size:12px!important;white-space:nowrap}${X}.pb-facts dd{margin:0!important;color:#1b263d;font-size:12px!important}${X}.pb-facts dd.pb-fee{font-weight:700;color:#74333a}${X}.pb-facts dd.pb-due{font-weight:700}
${['fee:#1b263d:#2c3b5a','free:#2f6b4f:#24533d','ask:#8a6d1f:#6d5618'].map(x => { const [k, a, b] = x.split(':'); return `html body .cd .cd-btns a.pb-${k},html body .cd .cd-btns a.pb-${k}:visited{background:${a}!important;color:#fff!important;font-weight:700}html body .cd .cd-btns a.pb-${k}:hover{background:${b}!important;color:#fff!important}`; }).join('')}${X}button.ar-wx{display:block;width:100%;margin:5px 0 0;padding:5px;min-height:30px;border:1px solid #b9d3c5;border-radius:5px;background:#eef5f0;color:#24533d;font:inherit;font-size:12px!important;font-weight:600;cursor:pointer}${X}button.ar-wx:hover{background:#dfece4}${X}button.ar-wx:focus-visible{outline:2px solid #2f6b4f;outline-offset:1px}${X}.cd-grid>.ar-c{grid-column:span 4}${X}.cd-grid>.ar-r{grid-column:span 4}${X}.ar-c .pb-facts dd{overflow-wrap:anywhere}.ar-peers{max-width:1180px;margin:18px auto 26px;padding:0 20px;font-size:13px;line-height:2}.ar-peers a{color:#174f68;white-space:nowrap}${X}.otc-pay-note{font-size:11px!important;margin:5px 0 0!important}
@media(max-width:1000px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:span 6}${X}.cd-grid>.pb-s{grid-column:span 4}}@media(max-width:700px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:1/-1}${X}.cd-grid>.pb-s{grid-column:span 6;padding:9px 8px!important}}</style>`;
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="遊戲留學"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 學科規劃</div><h1>遊戲留學</h1><h2>${a.places} 個國家和地區，${a.schools} 所院校，${a.programmes} 個課程</h2><p class="hero-sub">本科和碩士一起列。先分清做策劃、美術還是程序，再比較學費、作品集和截止日。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = '<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / 遊戲留學</nav>';
const body = hero + `<main id="directory">${crumb}${st.apHead(renderCardDirectory(a.directory, { render }))}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'game-design-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: 1200, imageHeight: 600, imageAlt: '遊戲留學', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + st.rulecss + pbcss + `<style>@media(min-width:701px){${X}.cd-grid>.cd-card.cd-wide:not(#x):not(#y){grid-column:1/-1!important}}@media(min-width:1001px){${X}.cd-grid>.cd-card:not(.pb-s):not(.cd-wide):not(#x){grid-column:span 4!important}}</style>` + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/subject-planning/">');
for (const [t, k] of [['委託申請', 'fee'], ['免費代辦', 'free'], ['免費評估', 'free'], ['評估報價', 'fee']]) html = html.replace(new RegExp(`class="cd-s"([^>]*)>${t}</a>`, 'g'), `class="cd-s pb-${k}"$1>${t}</a>`);
const d = a.directory, counts = {};
for (const c of d.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
html = heroFacts(html, d.tabs.map(t => ({ count: `${counts[t.id]} 項`, value: t.label, note: '', href: '#' + d.groups.find(g => d.cards.some(c => c.group === g.id && c.tab === t.id)).anchor })), counts);
const out = path.join(__dirname, '..', a.file);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('ok', a.route, d.cards.length, 'cards');
// 搜尋、全站目錄、sitemap（單頁定向更新）
const root = path.resolve(__dirname, '..');
const entry = { type: 'Page', title: a.titleZh, url: a.route, desc: a.summaryZh };
for (const f of ['zh/search/index.html', 'search/index.html']) {
  const p = path.join(root, f), h = fs.readFileSync(p, 'utf8');
  const re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/, m = h.match(re);
  if (!m) throw Error('search data missing ' + f);
  const rows = JSON.parse(m[2]), i = rows.findIndex(r => r.url === a.route);
  if (i < 0) rows.unshift(entry); else rows[i] = { ...rows[i], ...entry };
  fs.writeFileSync(p, h.replace(re, (_, s, b, e) => s + JSON.stringify(rows).replace(/</g, '\\u003c') + e));
}
const dir = path.join(root, 'zh/site-directory/index.html'); let dd = fs.readFileSync(dir, 'utf8');
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">遊戲留學</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
require('child_process').execFileSync(process.execPath, ['scripts/apply-page-hero.cjs', 'subject-planning/game-design'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
