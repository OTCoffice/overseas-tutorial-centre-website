// 規則卡專頁共用渲染：node scripts/render-rule-page.cjs <slug>；資料 content/<slug>.json
module.exports = slug => {
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content', slug + '.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent(a.waText);
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="${a.name}"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · ${a.eyebrow}</div><h1>${a.name}</h1><h2>${a.h2}</h2><p class="hero-sub">${a.heroSub}</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a>${a.applyHref ? `<a class="btn btn-primary" href="${a.applyHref}">${a.applyLabel}</a>` : ''}<a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = `<nav class="mm-crumb" aria-label="麵包屑"><a href="${a.parent}" class="page-parent-link">${a.parentName}</a> / ${a.name}</nav>`;
const body = hero + `<main id="directory">${crumb}${st.apHead(renderCardDirectory(a.directory))}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: a.slug + '-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: a.name, body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + st.rulecss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style>' + (a.applyHref ? '<style id="apply-now">html:root body:is(body,#otc-compact-layout) a[href*="%E7%B7%8A%E6%80%A5%E4%BB%A3%E8%BE%A6"],html:root body:is(body,#otc-compact-layout) .cd .cd-btns a.cd-s[href*="%E7%B7%8A%E6%80%A5%E4%BB%A3%E8%BE%A6"]{background:#b5272d!important;border-color:#b5272d!important;color:#fff!important;font-weight:700!important}</style>' : '') + '</head>').replace(/<a class="page-parent-link" href="[^"]*">/, `<a class="page-parent-link" href="${a.parent}">`);
const d = a.directory, counts = {};
for (const c of d.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
html = heroFacts(html, d.groups.map(g => ({ count: `${d.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor })), counts);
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
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">' + a.name + '</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
// 標準 hero 樣式與三個小按鈕（漏跑會令大標題變小）；簽證移民頁補頁底說明
const run = (f) => require('child_process').execFileSync(process.execPath, [path.join(__dirname, f), a.route.replace(/^\/zh\//, '').replace(/\/$/, '')], { stdio: 'inherit' });
run('apply-page-hero.cjs'); run('apply-legal-note.cjs');
if (!fs.readFileSync(out, 'utf8').includes('otc-page-hero.css')) throw Error('hero css missing ' + a.route);
};
if (require.main === module) process.argv.slice(2).forEach(module.exports);
