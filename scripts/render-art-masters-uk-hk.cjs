// 藝術碩士（英國・港澳）：content/art-masters-uk-hk.json → 分區卡片目錄＋hero 色塊（與分區一一對應）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/art-masters-uk-hk.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('我想諮詢藝術碩士申請（英國／港澳）。\n本科專業：\n方向：\n目標院校：');
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="藝術碩士"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 碩士申請</div><h1>藝術碩士</h1><h2>英國與港澳｜插畫・童書・純藝術・設計・新媒體</h2><p class="hero-sub">比較英國 8 校 9 個插畫碩士的讀者方向、工坊與作品集，另查英港澳 12 個藝術課程的學費及入學要求。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/subject-planning/" title="返回上級：學科選擇">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p><a href="#illustration-guide" style="color:#ffe3a4">成人插畫與童書選科比較 ↓</a></p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = '<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科選擇</a> / 藝術碩士</nav>';
const illCSS = '<link rel="stylesheet" href="/assets/study-work-guide.css?v=20261219b"><style id="ill-layout">html:root body:is(body,#otc-compact-layout) .cd [data-sec="uk-illustration"] .ill-topic{font:var(--swg-font)!important;color:#27394b}html:root body:is(body,#otc-compact-layout) .cd [data-sec="uk-illustration"] .ap-g dd{min-width:0;overflow-wrap:anywhere}.cd .cd-card[data-sec="uk-illustration"] .ap-tags{margin-top:2px}.cd [data-sec="uk-illustration"] :is(.ap-head,.ap-uni,h3){overflow-wrap:anywhere;min-width:0}html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-sec="uk-illustration"] .cd-desc{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;overflow:visible!important;max-height:none!important;height:auto!important}html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-sec="uk-illustration"] .ap-g{margin-top:auto;padding-top:9px}.cd [data-sec="uk-illustration"] .ap-g dl{grid-template-columns:3.2em minmax(0,1fr)} .cd .cd-card[data-sec="uk-illustration"] p.ill-topic{margin:0 0 9px}.swg-art a:focus-visible{outline:2px solid #204461;outline-offset:1px}</style>';
const illScript = `<script>(()=>{const menu=document.querySelector('.cd-bar'),q=menu.querySelector('input');const guide=document.getElementById('illustration-guide');const reset=e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const h=document.getElementById(link.hash.slice(1));if(!h||!h.closest('.cd'))return;if(q.value||h.style.display==='none'){q.value='';menu.querySelector('[data-tab="all"]').click()}};guide.addEventListener('click',reset);document.getElementById('hero-facts')?.addEventListener('click',reset,true)})();</script>`;
const renderSubjects = d => st.apHead(renderCardDirectory(d))
 .replace(/<main class="cd" id="directory">/,'<section class="cd" id="directory">')
 .replace('</main>', '</section>')
 .replace("t==='all'||x.dataset.tab===t", "t==='all'||x.dataset.tab===t||(t==='illus'&&x.dataset.sec==='uk-illustration')")
 .replace("x.textContent.toLowerCase().includes(k)", "(x.textContent+' '+(x.querySelector('template')?.content.textContent||'')).toLowerCase().includes(k)");
const body = hero + `<main class="art-directory">${crumb}${a.illustrationIntro}${renderSubjects(a.directory)}${illScript}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'art-masters-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '藝術碩士｜英國插畫、童書及英港澳藝術課程', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + st.rulecss + illCSS + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/subject-planning/">');
html = html.replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習');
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
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">藝術碩士</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
