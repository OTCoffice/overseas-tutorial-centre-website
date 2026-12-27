// 暑期研究：content/summer-research.json → 分區卡片目錄＋hero 色塊（與分區一一對應）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/summer-research.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('想諮詢寒暑科研。\n學校及年級：\n專業：\n均分／GPA（滿分制）：\n想去的國家或項目：');
const { renderCard } = require('../content/card-directory.cjs');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 院校小卡（2026-12-22）：學生不看外文官網，官方來源收進「詳情」，主按鈕為「評估報價」。資料改 content/summer-research.json。
// 金額放大：第一段（＋之前）大字，其餘小字
const bigFee = v => { const i = v.indexOf('＋'); const h = i < 0 ? v : v.slice(0, i); if (!/\d/.test(h)) return esc(v); return `<strong>${esc(i < 0 ? v : v.slice(0, i))}</strong>${i < 0 ? '' : `<small>${esc(v.slice(i))}</small>`}`; };
// 臺灣實驗室小卡：366 項共用同一套條件，資料只存題目、學校、城市
const lab = c => `<article class="cd-card pb-s pb-lab" data-tab="tw" data-sec="${esc(c.group)}" id="${esc(c.id)}"><div class="pb-top"><span>${esc(c.loc)}</span></div><h3>${esc(c.title)}</h3><p class="pb-prog">${esc(c.sch)}</p><p class="pb-en" lang="en">${esc(c.en)}</p><p class="pb-lf"><strong>NT$15,000 起</strong>／月</p><template class="cd-more"><h4>${esc(c.title)}</h4><p>${esc(c.sch)}　${esc(c.en)}</p><ul><li>津貼：每月至少 NT$15,000</li><li>期間：二至六個月，寒暑都能去</li><li>對象：外國護照及僑生；陸港澳籍不收</li><li>自付：機票、簽證；住宿看學校</li></ul><p class="cd-source">題目為中文意譯；按 2026 年名單整理，2027 年是否續辦由實驗室決定。核對：${esc(a.checked)}。</p><ul><li><a href="https://teep.studyintaiwan.org/program/${esc(c.no)}" target="_blank" rel="noopener">官方課題頁</a></li></ul></template><div class="cd-btns"><a class="cd-s" href="https://wa.me/447947991572?text=${encodeURIComponent('評估報價：臺灣實驗室 ' + c.no)}" target="_blank" rel="noopener" aria-label="${esc(c.title)} 評估報價">評估報價</a></div></article>`;
const render = c => c.lab ? lab(c) : !c.small ? renderCard(c) : `<article class="cd-card pb-s" data-tab="${esc(c.tab)}" data-sec="${esc(c.group)}" id="${esc(c.id)}">
<div class="pb-top"><span>${esc(c.loc)}</span>${c.badge ? `<b>${esc(c.badge)}</b>` : ''}</div>
<h3>${esc(c.title)}</h3><p class="pb-en" lang="en">${esc(c.en)}</p><p class="pb-prog">${esc(c.prog)}</p>
<dl class="pb-facts">${c.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd${k === '資助' ? ' class="pb-fee"' : k === '截止' ? ' class="pb-due"' : ''}>${k === '資助' ? bigFee(v) : esc(v)}</dd>`).join('')}</dl>
<template class="cd-more">${c.more}</template>
<div class="cd-btns"><a class="cd-s" href="${esc(c.secondary.href)}" target="_blank" rel="noopener" aria-label="${esc(c.title)} ${esc(c.secondary.label)}">${esc(c.secondary.label)}</a></div></article>`;
const X = 'html:root body:is(body,#otc-compact-layout) .cd ';
const pbcss = `<style id="pb-cards">${X}.cd-grid{grid-template-columns:repeat(12,minmax(0,1fr))!important;gap:12px}${X}.cd-grid>.cd-card{grid-column:span 4}${X}.cd-grid>.cd-card:is([data-sec="route"],[data-sec="svc"],[data-sec="svcw"],[data-sec="svcl"]){grid-column:span 3}${X}.cd-grid>.cd-wide{grid-column:1/-1}${X}.cd-grid>.pb-s{grid-column:span 3;padding:10px 11px!important;gap:3px!important;border-top-width:2px}
${X}.pb-top{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;font-size:11px!important;color:#6b7280;line-height:1.4}${X}.pb-top span{font-size:11px!important}${X}.pb-top b{flex:none;background:#74333a;color:#fff;font-size:10.5px!important;font-weight:700;padding:1px 6px;border-radius:3px}
${X}.pb-s h3{font-size:14px!important;font-weight:700;line-height:1.35;margin:2px 0 0!important}${X}.pb-en{font-family:Georgia,serif!important;font-size:11.5px!important;color:#74333a!important;margin:0!important;line-height:1.35}${X}.pb-prog{font-size:11.5px!important;color:#4b5563;margin:3px 0 0!important;line-height:1.45}
${X}.pb-facts{display:grid;grid-template-columns:auto 1fr;gap:1px 8px;margin:6px 0 8px!important;padding:6px 8px;background:#f7f5ef;border-radius:5px;font-size:12px!important;line-height:1.5}${X}.pb-facts dt{color:#6b7280;font-size:12px!important;white-space:nowrap}${X}.pb-facts dd{margin:0!important;color:#1b263d;font-size:12px!important}${X}.pb-facts dd.pb-fee{font-weight:700;color:#74333a}${X}.pb-facts dd.pb-due{font-weight:700}${X}.pb-fee strong{display:block;font-size:17px!important;line-height:1.3;color:#b5272d;font-weight:800}${X}.pb-fee small{display:block;font-size:11.5px!important;color:#4b5563;font-weight:400;line-height:1.45}${X}[data-sec="disc"] .ap-g dd.ap-fee{font-size:14.5px!important;color:#b5272d!important}${X}.sv-price{font-size:22px!important;font-weight:800;color:#b5272d!important;line-height:1.2;margin:4px 0 6px!important}${X}.pb-lf{font-size:11.5px!important;color:#4b5563;margin:4px 0 7px!important}${X}.pb-lf strong{font-size:15px!important;color:#b5272d}${X}.pb-lab .cd-btns{margin-top:auto}${X}#sr-ethz-cs{border-top-color:#b5272d}
${['fee:#b5272d:#74333a','free:#2f6b4f:#24533d','ask:#8a6d1f:#6d5618'].map(x => { const [k, a, b] = x.split(':'); return `html body .cd .cd-btns a.pb-${k},html body .cd .cd-btns a.pb-${k}:visited{background:${a}!important;color:#fff!important;font-weight:700}html body .cd .cd-btns a.pb-${k}:hover{background:${b}!important;color:#fff!important}`; }).join('')}${X}.otc-pay-note{font-size:11px!important;margin:5px 0 0!important}
@media(max-width:1000px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:span 6}${X}.cd-grid>.pb-s{grid-column:span 4}}@media(max-width:700px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:1/-1}${X}.cd-grid>.pb-s{grid-column:span 6;padding:9px 8px!important}}</style>`;
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="寒暑科研"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外實習</div><h1>寒暑科研</h1><h2>${a.open} 個海外科研實習</h2><p class="hero-sub">寒假、暑假去海外實驗室、法律所、博物館做研究，多數有津貼。先看護照和學籍，再按學科、國家選。單項或全程代辦，評估報價。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = '<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/services/categories/careers/#internships" class="page-parent-link">海外實習</a> / 寒暑科研</nav>';
const body = hero + `<main id="directory">${crumb}${st.apHead(renderCardDirectory(a.directory, { render }))}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'summer-research-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '寒暑科研', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + st.rulecss + pbcss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/services/categories/careers/#internships">');
for (const [t, k] of [['評估報價', 'fee'], ['評估報價', 'fee'], ['免費評估', 'free'], ['先問時間', 'ask'], ['預約明年', 'ask']]) html = html.replace(new RegExp(`class="cd-s"([^>]*)>${t}</a>`, 'g'), `class="cd-s pb-${k}"$1>${t}</a>`);
const d = a.directory, counts = {};
for (const c of d.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
html = heroFacts(html, d.tabs.map(t => ({ count: `${counts[t.id]} 項`, value: t.label, note: t.note || '', href: '#' + d.groups.find(g => d.cards.some(c => c.group === g.id && c.tab === t.id)).anchor })), counts);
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
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">寒暑科研</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'apply-pay-note.cjs'), out], { stdio: 'inherit' });
