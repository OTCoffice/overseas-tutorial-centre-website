// 日本美大陶瓷大學院：content/singapore-uec.json → 分區卡片目錄＋hero 色塊（與分區一一對應）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/singapore-uec.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，想諮詢 UEC 升讀新加坡。\n高中組別：\nUEC 成績：\n想讀科系：');
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="獅城升學"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 本科升學</div><h1>獅城升學</h1><h2>UEC 獨中生｜公立・藝術・私立院校</h2><p class="hero-sub">理工文憑還是直讀大學：申請日期、入學要求、學費津貼和三年工作義務，附官方來源。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = '<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/services/" class="page-parent-link">服務總覽</a> / 獅城升學</nav>';
const body = hero + `<main id="directory">${crumb}${st.apHead(renderCardDirectory(a.directory))}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'singapore-uec-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '獅城升學', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/services/">');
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
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">獅城升學</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
