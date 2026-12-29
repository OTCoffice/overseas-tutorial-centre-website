// 建築留學總頁＋各國分頁：node scripts/render-architecture.cjs（可重複執行；名單在 content/architecture-regions/，已核對詳卡在 content/architecture.json）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const { renderTopicNote, style: topicNoteStyle } = require('../content/otc-topic-notes.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/architecture.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我是建築學背景，想諮詢留學申請。\n本科專業：\nGPA（滿分制）：\n雅思／托福：\n想去的國家：');
const { renderCard } = require('../content/card-directory.cjs');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 院校小卡（2026-12-22）：學生不看外文官網，官方來源收進「詳情」，主按鈕為「委託申請」，價格放卡內「服務費」一行。資料改 content/architecture.json。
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
const st = require('../content/card-page-styles.cjs');
const { regions, BASE } = require('../content/architecture-regions/index.cjs');
const root = path.resolve(__dirname, '..');
const GRAY = fs.readFileSync(path.join(root, 'content/cd-graybar.css.html'), 'utf8');
const total = regions.reduce((n, r) => n + r.schools, 0);
const AREA = [['as', '亞洲中東', '日本、印度、馬來西亞、港台等'], ['uk', '英國愛爾蘭', 'RIBA 認證院校逐校列出'], ['eu', '歐洲大陸', '德法意西、荷比、北歐、中東歐'], ['na', '北美', '美國 NAAB 認證院校、加拿大'], ['oc', '大洋洲其他', '澳洲、紐西蘭、拉美、非洲']];
const written = [];
function write(p) {
  const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="${p.h1}"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 建築留學</div><h1>${p.h1}</h1><h2>${p.sub}</h2><p class="hero-sub">${p.intro}</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
  const topicNote = p.path === '/zh/subject-planning/architecture/mainland-china/' ? topicNoteStyle + renderTopicNote('architecture') : '';
  const body = hero + `<main id="directory"><nav class="mm-crumb" aria-label="麵包屑">${p.crumb}</nav>${topicNote}${st.apHead(renderCardDirectory(p.dir, { render: p.render || render }))}${p.after || ''}</main>`;
  let html = pageShell({ title: p.title, current: 'services', bodyClass: 'architecture-page', lang: 'zh-Hant', locale: 'zh', path: p.path, description: p.desc, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: 1200, imageHeight: 600, imageAlt: '建築留學', body });
  if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', () => GRAY + '</head>');
  html = html.replace('</head>', () => st.apcss + st.rulecss + pbcss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, `<a class="page-parent-link" href="${p.parent}">`);
  for (const [t, k] of [['委託申請', 'fee'], ['免費申請', 'free']]) html = html.replace(new RegExp(`class="cd-s"([^>]*)>${t}</a>`, 'g'), `class="cd-s pb-${k}"$1>${t}</a>`);
  const counts = {}; for (const c of p.dir.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
  html = heroFacts(html, p.dir.tabs.map(t => ({ count: p.hubCount?.[t.id] || `${counts[t.id]} 項`, value: t.label, note: '', href: '#' + p.dir.groups.find(g => p.dir.cards.some(c => c.group === g.id && c.tab === t.id)).anchor })), counts);
  if (p.script) html = html.replace('</body>', () => p.script + '</body>');
  const out = path.join(root, p.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html);
  written.push({ type: 'Page', title: p.title, url: p.path, desc: p.desc, name: p.h1 });
}
// 莫納什建築住宿與上課（2026-12-29，核對官網）
const monashLife = `<style>html:root body:is(body,#otc-compact-layout) .ar-life{max-width:1180px;margin:22px auto 0;padding:0 20px}html:root body:is(body,#otc-compact-layout) .ar-life h2{font-size:18px!important;margin:0 0 10px!important}html:root body:is(body,#otc-compact-layout) .ar-life .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}html:root body:is(body,#otc-compact-layout) .ar-life .c{background:#fbf9f4;border:1px solid #e4dcc8;border-radius:6px;padding:10px 12px;font-size:13px;line-height:1.7;color:#1b263d}html:root body:is(body,#otc-compact-layout) .ar-life .c b{display:block;color:#74333a}html:root body:is(body,#otc-compact-layout) .ar-life .s{font-size:11px;color:#6b7280;margin:8px 0 0!important}html:root body:is(body,#otc-compact-layout) .ar-life .s a{color:#174f68}@media(max-width:700px){html:root body:is(body,#otc-compact-layout) .ar-life .g{grid-template-columns:1fr}}</style><section class="ar-life" id="monash-life"><h2>莫納什建築：住哪裡、上什麼</h2><div class="g"><div class="c"><b>校區在 Caulfield</b>建築本科在 Caulfield 校區上課，Caulfield 火車站就在校區對面，市中心坐火車能到。</div><div class="c"><b>租哪一區</b>優先找 Caulfield、Caulfield North、Carnegie、Malvern 一帶，趕圖晚回家比較省事。想住市中心，先算通勤時間和租金。</div><div class="c"><b>工作室與模型</b>本科約一半時間在設計工作室，設計課會做實體模型；租房要留放模型和工具的地方。讀完本科可直升兩年建築碩士。</div></div><p class="s">核對：2026-12-29。<a href="https://www.monash.edu/study/courses/find-a-course/architectural-design-f2001/?international=true" target="_blank" rel="noopener">課程官方說明 ↗</a>　<a href="https://www.monash.edu/accommodation/students/off-campus-support-archived/caulfield-campus" target="_blank" rel="noopener">校區周邊 ↗</a></p></section>`;
// 各國分頁
for (const r of regions) {
  const n = r.schools;
  const facts = { tab: 'info', group: 'info', id: 'info-' + r.slug, region: r.zh, title: '先看重點', chips: [], wide: true,
    desc: `<p class="ap-top"><span class="ap-uni">${r.zh}建築 <i>${esc(r.en)}</i></span><span class="ap-v tbd">${r.range}</span></p><p class="ap-en">Before you apply</p><div class="ap-g"><b>要點</b><dl>${r.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div><p class="ap-hl"><b>重點：</b>${r.hl}</p>`,
    more: `<h4>${r.zh}建築</h4><ul>${r.facts.map(([k, v]) => `<li>${k}：${v}</li>`).join('')}</ul><p class="cd-source">OTC 中文摘要，核對：2026-12-23。以學校和官方最新公告為準。</p>${r.src.length ? `<ul>${r.src.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>` : ''}`,
    ...(r.src.length ? { primary: { label: '官方說明', href: r.src[0][1] } } : {}) };
  const peers = AREA.map(([k, l]) => `<b>${l}：</b>` + regions.filter(x => x.area === k).map(x => x === r ? `<b>${x.zh}</b>` : `<a href="${x.path}">${x.zh}</a>`).join(' · ')).join('<br>');
  write({ path: r.path, h1: r.name, sub: `${n} 所院校`, intro: r.hl, parent: BASE, title: `${r.zh}建築留學｜${n} 所院校：學費、學制、認證與申請｜海外督導 OTC`,
    desc: `${r.zh}建築留學院校名錄：${n} 所院校，列學費、學制、授課語言、入學要求和專業認證，可直接委託申請。${r.hl}`,
    crumb: `<a href="/zh/subject-planning/">學科規劃</a> / <a href="${BASE}" class="page-parent-link">建築留學</a> / ${r.name}`,
    dir: { title: `${r.zh}院校`, subtitle: `${n} 所院校。寫「以官網為準」的，評估時按你要讀的課程查清。`, searchPlaceholder: '學校、城市', tipLabel: '服務費', tip: '評估報價。標「免費申請」的院校，學生不用付服務費。', groupTitle: r.name,
      tabs: [{ id: 'info', label: '先看重點' }, ...r.groups.map(g => ({ id: g.id, label: g.label }))], groups: [{ id: 'info', label: '先看重點', desc: '', anchor: 'sec-info' }, ...r.groups], cards: [facts, ...r.cards] },
    after: (r.slug === 'australia-nz' ? monashLife : '') + `<nav class="ar-peers" aria-label="其他國家">${peers}</nav>` });
}
// 總頁：路線＋國家入口＋委託服務。搜尋校名可找到所屬國家（data-keywords）。
const keep = a.directory.cards.filter(c => c.tab === 'route' || c.tab === 'svc');
const entry = r => ({ entry: true, tab: r.area, group: r.area, id: 'c-' + r.slug, r });
const hubRender = c => {
  if (!c.entry) return renderCard(c);
  const r = c.r, names = [...new Set(r.cards.map(x => x.title))];
  return `<article class="cd-card pb-s ar-c" data-tab="${c.tab}" data-sec="${c.group}" id="${c.id}" data-keywords="${esc(r.cards.map(x => x.title + ' ' + x.en + ' ' + (x.loc || '')).join(' '))}">
<div class="pb-top"><span lang="en">${esc(r.en)}</span><b>${r.schools} 所</b></div><h3><a href="${r.path}" style="color:inherit;text-decoration:none">${r.name}</a></h3><p class="pb-prog">${names.slice(0, 4).join('、')}${names.length > 4 ? '等' : ''}</p>
<dl class="pb-facts"><dt>學費</dt><dd class="pb-fee">${r.range}</dd><dt>學制</dt><dd>${r.len}</dd><dt>授課</dt><dd>${r.lang}</dd></dl>
<template class="cd-more"><h4>${r.name}（${r.schools} 所）</h4>${r.names.map(g => `<p><b>${g}：</b>${[...new Set(r.cards.filter(x => x.group === 'g' + (r.names.indexOf(g) + 1)).map(x => `<a href="${r.path}#${x.id}">${x.title}</a>`))].join('、')}</p>`).join('')}</template>
<div class="cd-btns"><a class="cd-s" href="${r.path}">查看院校</a></div></article>`;
};
const order = ['route', 'as', 'uk', 'eu', 'na', 'oc', 'svc'];
const g0 = a.directory.groups;
const hubGroups = [...g0.filter(g => ['route', 'port'].includes(g.id)), ...AREA.map(([id, label, desc]) => ({ id, label, desc, anchor: 'sec-' + id })), g0.find(g => g.id === 'svc')];
const moved = Object.fromEntries(regions.flatMap(r => r.cards.filter(c => c.id.startsWith('ar-')).map(c => [c.id, r.slug])));
const oldSec = { 'sec-hkd': 'hong-kong', 'sec-hkm': 'hong-kong', 'sec-us': 'usa', 'sec-ca': 'canada', 'sec-au': 'australia-nz', 'sec-ukd': 'uk', 'sec-ukm': 'uk' };
a.titleZh = `建築留學｜${total} 所院校按國家查：學費、認證、作品集要求｜海外督導 OTC`;
a.summaryZh = `建築留學院校名錄：亞洲、英國、歐洲、北美、大洋洲等 ${regions.length} 個國家和地區分頁、${total} 所院校，列學費、學制、授課語言、專業認證和作品集要求，並分出不用作品集的管理類課程。`;
write({ path: a.route, h1: '建築留學', sub: `${regions.length} 個國家和地區分頁，${total} 所院校`, intro: '先分清續讀設計還是轉做管理，再點國家進去看院校、學費和認證。', parent: '/zh/subject-planning/', title: a.titleZh, desc: a.summaryZh,
  crumb: '<a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / 建築留學', render: hubRender,
  hubCount: Object.fromEntries(AREA.map(([k]) => [k, regions.filter(r => r.area === k).reduce((n, r) => n + r.schools, 0) + ' 所'])),
  dir: { title: '按國家查', subtitle: '點「查看院校」進入該國名單；搜尋校名，會找到所屬國家。', searchPlaceholder: '國家、學校、城市', tipLabel: '先說結論', tip: a.directory.tip, groupTitle: '全部', tabs: [{ id: 'route', label: '先看路線' }, ...AREA.map(([id, label]) => ({ id, label })), { id: 'svc', label: '委託服務' }], groups: hubGroups,
    cards: [...keep.filter(c => c.tab === 'route'), ...AREA.flatMap(([k]) => regions.filter(r => r.area === k).map(entry)), ...keep.filter(c => c.tab === 'svc')] },
  script: `<script>(()=>{const h=location.hash.slice(1),m=${JSON.stringify(moved)},s=${JSON.stringify(oldSec)};if(m[h])location.replace('${BASE}'+m[h]+'/#'+h);else if(s[h])location.replace('${BASE}'+s[h]+'/')})()</script>` });
// 搜尋、全站目錄、sitemap（定向更新）
for (const f of ['zh/search/index.html', 'search/index.html']) {
  const p = path.join(root, f), h = fs.readFileSync(p, 'utf8'), re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/, m = h.match(re);
  if (!m) throw Error('search data missing ' + f);
  const rows = JSON.parse(m[2]);
  for (const { name, ...e } of written) { const i = rows.findIndex(r => r.url === e.url); if (i < 0) rows.unshift(e); else rows[i] = { ...rows[i], ...e }; }
  fs.writeFileSync(p, h.replace(re, (_, x, b, y) => x + JSON.stringify(rows).replace(/</g, '\\u003c') + y));
}
const df = path.join(root, 'zh/site-directory/index.html'), mk = '<ul class="directory-list">'; let dd = fs.readFileSync(df, 'utf8');
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
for (const w of written) {
  if (!dd.includes('href="' + w.url + '"')) { if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + `<li data-directory-row><a href="${w.url}">${w.name}</a><small>中文內容</small></li>`); }
  if (!s.includes('com' + w.url + '</loc>')) s = s.replace('</urlset>', `  <url><loc>https://overseasuk.com${w.url}</loc></url>\n</urlset>`);
}
fs.writeFileSync(df, dd); fs.writeFileSync(sm, s);
const run = (...x) => require('child_process').execFileSync(process.execPath, x, { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
run('scripts/apply-page-hero.cjs', 'subject-planning/architecture');
console.log(written.length, 'pages', total, 'schools');
