// 電機工程總頁＋各國分頁：node scripts/render-electrical-engineering.cjs（可重複執行；名單在 content/electrical-engineering-regions/，已核對詳卡在 content/electrical-engineering.json）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/electrical-engineering.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我想諮詢電機工程申請。\n申請本科還是碩士：\n現在學校及專業：\n成績（滿分制）：\n雅思／托福：\n想去的國家：');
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
${['fee:#b5272d:#74333a','free:#2f6b4f:#24533d','ask:#8a6d1f:#6d5618'].map(x => { const [k, a, b] = x.split(':'); return `html body .cd .cd-btns a.pb-${k},html body .cd .cd-btns a.pb-${k}:visited{background:${a}!important;color:#fff!important;font-weight:700}html body .cd .cd-btns a.pb-${k}:hover{background:${b}!important;color:#fff!important}`; }).join('')}${X}button.ar-wx{display:block;width:100%;margin:5px 0 0;padding:5px;min-height:30px;border:1px solid #b9d3c5;border-radius:5px;background:#eef5f0;color:#24533d;font:inherit;font-size:12px!important;font-weight:600;cursor:pointer}${X}button.ar-wx:hover{background:#dfece4}${X}button.ar-wx:focus-visible{outline:2px solid #2f6b4f;outline-offset:1px}${X}.cd-grid>.ar-c{grid-column:span 4}${X}.cd-grid>.ar-r{grid-column:span 4}${X}.ar-c .pb-facts dd{overflow-wrap:anywhere}.ar-peers{max-width:1180px;margin:18px auto 26px;padding:0 20px;font-size:13px;line-height:2}.ar-peers a{color:#174f68;white-space:nowrap}${X}.otc-pay-note{font-size:11px!important;margin:5px 0 0!important}
@media(max-width:1000px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:span 6}${X}.cd-grid>.pb-s{grid-column:span 4}}@media(max-width:700px){${X}.cd-grid>.cd-card:not(.pb-s):not(#x){grid-column:1/-1}${X}.cd-grid>.pb-s{grid-column:span 6;padding:9px 8px!important}}</style>`;
const st = require('../content/card-page-styles.cjs');
const { regions, BASE } = require('../content/electrical-engineering-regions/index.cjs');
const root = path.resolve(__dirname, '..');
const GRAY = fs.readFileSync(path.join(root, 'content/cd-graybar.css.html'), 'utf8');
const total = regions.reduce((n, r) => n + r.n, 0), schoolTotal = regions.reduce((n, r) => n + r.schools, 0);
const AREA = [['as', '亞洲中東', '港新日韓台、大陸、東南亞、印度、土耳其、中東'], ['uk', '英國愛爾蘭', '本科三年、碩士一年，多數免代辦費'], ['eu', '歐洲各國', '德法意西葡、荷比、北歐、中歐、東歐、俄羅斯'], ['na', '北美拉美', '美國、加拿大、墨西哥、巴西等'], ['oc', '澳紐非洲', '澳洲、紐西蘭、南非、埃及等']];
const written = [];
function write(p) {
  const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="${p.h1}"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 電機工程</div><h1>${p.h1}</h1><h2>${p.sub}</h2><p class="hero-sub">${p.intro}</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
  const body = hero + `<main id="directory"><nav class="mm-crumb" aria-label="麵包屑">${p.crumb}</nav>${st.apHead(renderCardDirectory(p.dir, { render: p.render || render }))}${p.after || ''}</main>`;
  let html = pageShell({ title: p.title, current: 'services', bodyClass: 'electrical-engineering-page', lang: 'zh-Hant', locale: 'zh', path: p.path, description: p.desc, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: 1200, imageHeight: 600, imageAlt: '電機工程', body });
  if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', () => GRAY + '</head>');
  html = html.replace('</head>', () => st.apcss + st.rulecss + pbcss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, `<a class="page-parent-link" href="${p.parent}">`);
  for (const [t, k] of [['評估報價', 'fee'], ['免費代辦', 'free']]) html = html.replace(new RegExp(`class="cd-s"([^>]*)>${t}</a>`, 'g'), `class="cd-s pb-${k}"$1>${t}</a>`);
  const counts = {}; for (const c of p.dir.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
  html = heroFacts(html, p.dir.tabs.map(t => ({ count: p.hubCount?.[t.id] || `${counts[t.id]} 項`, value: t.label, note: '', href: '#' + p.dir.groups.find(g => p.dir.cards.some(c => c.group === g.id && c.tab === t.id)).anchor })), counts);
  if (p.script) html = html.replace('</body>', () => p.script + '</body>');
  const out = path.join(root, p.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, p.path.endsWith('/electrical-engineering/uk/') ? html.replace('其他評估報價。</div>', '其他評估報價。專科生想讀一年制，看<a href="/zh/services/uk-engineering-top-up/">工程升本</a>。</div>') : html);
  written.push({ type: 'Page', title: p.title, url: p.path, desc: p.desc, name: p.h1 });
}
// 各國分頁
for (const r of regions) {
  const facts = { tab: 'info', group: 'info', id: 'info-' + r.slug, region: r.zh, title: '先看重點', chips: [], wide: true,
    desc: `<p class="ap-top"><span class="ap-uni">${r.zh}電機 <i>${esc(r.en)}</i></span><span class="ap-v tbd">${r.range}</span></p><p class="ap-en">Before you apply</p><div class="ap-g"><b>要點</b><dl>${r.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div><p class="ap-hl"><b>重點：</b>${r.hl}</p>`,
    more: `<h4>${r.zh}電機</h4><ul>${r.facts.map(([k, v]) => `<li>${k}：${v}</li>`).join('')}</ul><p class="cd-source">OTC 中文整理，日期：2026-12-25。以學校和官方最新公告為準。</p><ul>${r.src.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>` };
  const peers = AREA.map(([k, l]) => `<b>${l}：</b>` + regions.filter(x => x.area === k).map(x => x === r ? `<b>${x.zh}</b>` : `<a href="${x.path}">${x.zh}</a>`).join(' · ')).join('<br>');
  const cnt = `${r.schools} 所院校`;
  write({ path: r.path, h1: r.name, sub: cnt, intro: r.hl, parent: BASE, title: `${r.zh}電機工程留學｜${cnt}：學科排名、學費、學制｜海外督導 OTC`,
    desc: `${r.zh}電機、電子工程本科與碩士名錄：${cnt}，列學科排名、學費、學制、授課語言和英文要求，可直接找 OTC 代辦。${r.hl}`,
    crumb: `<a href="/zh/subject-planning/">學科規劃</a> / <a href="${BASE}" class="page-parent-link">電機工程</a> / ${r.name}`,
    dir: { title: `${r.zh}院校`, subtitle: `${cnt}。右上角為 QS 2027 世界大學綜合排名，「學科榜」為 QS 2026 電機與電子工程排名。學費按國際生標準，取自公開課程名錄（第三方），遞交前逐項核對。`, searchPlaceholder: '學校、城市、方向', tipLabel: '代辦費', tip: r.pay === 'free' ? '標「免費代辦」的院校，學生不用付代辦費；其他評估報價。' : '評估報價，先免費看成績。', groupTitle: r.name,
      tabs: [{ id: 'info', label: '先看重點' }, ...r.groups.map(g => ({ id: g.id, label: g.label }))], groups: [{ id: 'info', label: '先看重點', desc: '', anchor: 'sec-info' }, ...r.groups], cards: [facts, ...(r.slug === 'hong-kong' ? a.directory.cards.filter(c => c.id === 'r-score').map(c => ({ ...c, tab: 'info', group: 'info' })) : []), ...r.cards] },
    after: `<nav class="ar-peers" aria-label="其他國家">${peers}</nav>` });
}
// 總頁：路線對照＋國家入口＋申請要點。搜尋校名可找到所屬國家（data-keywords）。
const keep = a.directory.cards.filter(c => (c.tab === 'rule' && c.id !== 'r-score') || c.tab === 'svc');
const entry = r => ({ entry: true, tab: r.area, group: r.area, id: 'c-' + r.slug, r });
const hubRender = c => {
  if (!c.entry) return renderCard(c);
  const r = c.r, names = [...new Set(r.cards.map(x => x.title))];
  return `<article class="cd-card pb-s ar-c" data-tab="${c.tab}" data-sec="${c.group}" id="${c.id}" data-keywords="${esc(r.cards.map(x => x.title + ' ' + x.en + ' ' + (x.loc || '') + ' ' + x.prog).join(' '))}">
<div class="pb-top"><span lang="en">${esc(r.en)}</span><b>${r.schools} 所</b></div><h3><a href="${r.path}" style="color:inherit;text-decoration:none">${r.name}</a></h3><p class="pb-prog">${names.slice(0, 5).join('、')}${names.length > 5 ? `等 ${names.length} 所` : ''}</p>
<dl class="pb-facts"><dt>學費</dt><dd class="pb-fee">${r.range}</dd><dt>學制</dt><dd>${r.len}</dd><dt>授課</dt><dd>${r.lang}</dd></dl>
<template class="cd-more"><h4>${r.name}（${r.schools} 所院校）</h4>${r.names.map((g, i) => `<p><b>${g}：</b>${[...new Map(r.cards.filter(x => x.group === 'g' + (i + 1)).map(x => [x.title, `<a href="${r.path}#${x.id}">${x.title}</a>`])).values()].join('、')}</p>`).join('')}</template>
<div class="cd-btns"><a class="cd-s" href="${r.path}">查看院校</a></div></article>`;
};
const g0 = a.directory.groups, pick = id => g0.find(g => g.id === id);
const hubGroups = [pick('rule'), ...AREA.map(([id, label, desc]) => ({ id, label, desc, anchor: 'sec-' + id })), pick('svc')];
const moved = Object.fromEntries(regions.flatMap(r => r.cards.filter(c => c.id.startsWith('ee-')).map(c => [c.id, r.slug])));
moved['r-score'] = 'hong-kong';
const oldSec = { 'sec-hkb': 'hong-kong', 'sec-hkm': 'hong-kong', 'sec-au': 'australia-nz' };
write({ path: a.route, h1: '電機工程', sub: `${regions.length} 個國家和地區分頁，${schoolTotal.toLocaleString('en-US')} 所院校`, intro: '電力、電子、晶片、通訊都收，本科和碩士一起列。先看規則，再點國家進去挑學校。', parent: '/zh/subject-planning/', title: a.titleZh, desc: a.summaryZh,
  crumb: '<a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / 電機工程', render: hubRender,
  hubCount: Object.fromEntries(AREA.map(([k]) => [k, regions.filter(r => r.area === k).reduce((n, r) => n + r.schools, 0) + ' 所'])),
  dir: { title: '按國家查', subtitle: `${schoolTotal.toLocaleString('en-US')} 所院校。點「查看院校」進入該國名單；搜尋校名，會找到所屬國家。`, searchPlaceholder: '國家、學校、城市', tipLabel: '先說結論', tip: a.directory.tip, groupTitle: '全部', tabs: [{ id: 'rule', label: '先看規則' }, ...AREA.map(([id, label]) => ({ id, label })), { id: 'svc', label: '委託服務' }], groups: hubGroups,
    cards: [...keep.filter(c => c.tab === 'rule'), ...AREA.flatMap(([k]) => regions.filter(r => r.area === k).map(entry)), ...keep.filter(c => c.tab === 'svc')] },
  script: `<script>(()=>{const h=location.hash.slice(1),m=${JSON.stringify(moved)},s=${JSON.stringify(oldSec)};if(m[h])location.replace('${BASE}'+m[h]+'/#'+h);else if(s[h])location.replace('${BASE}'+s[h]+'/')})()</script>` });
if (!a.titleZh.includes(schoolTotal.toLocaleString('en-US')) || a.count !== schoolTotal) throw Error('electrical-engineering.json 的院校數要改成 ' + schoolTotal);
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
run('scripts/apply-page-hero.cjs', 'subject-planning/electrical-engineering');
run('scripts/apply-pay-note.cjs', ...written.map(w => path.join(root, w.url, 'index.html')));
console.log(written.length, 'pages', total, 'cards', schoolTotal, 'schools');
