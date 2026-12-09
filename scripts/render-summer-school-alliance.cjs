// 寒暑校總入口：以 content/summer-school-alliance.json 重建 hero 及正文卡片目錄（保留 head、導航、分享條及頁尾）
// 用法：node scripts/render-summer-school-alliance.cjs ；之後跑 apply-page-hero → apply-hero-facts → apply-page-hero
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/summer-school-alliance.json'), 'utf8'));
const file = path.join(__dirname, '..', data.file);
let html = fs.readFileSync(file, 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const PARENT = { href: '/zh/services/categories/study/#study-exchange', name: '留學申請' };
const D = data.directory;
const nCountry = D.cards.filter(c => c.country).length;
const nCamp = D.cards.filter(c => c.mini).length;

// 1. hero：整段替換（第一次為舊版學術 hero，之後為本腳本輸出）
const hs = html.search(/<section class="page-hero[^"]*(summer-alliance-academic-hero|" data-ssa-hero)/);
if (hs < 0) throw Error('hero not found');
const he = html.indexOf('</section>', hs) + 10;
const hero = `<section class="page-hero services-hero" data-ssa-hero><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 短期遊學</div><h1>寒暑校</h1><h2>寒校・暑校・遊學營</h2><p class="hero-sub">${nCamp} 個具體營隊寫明學費、年齡和期程，1 週起可讀，補習班、學校可整團；另有 ${nCountry} 個國家與地區方向。代辦不收代辦費。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="${PARENT.href}" title="返回上級：${PARENT.name}">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="寒暑校分區"></aside></div></div></section>`;
html = html.slice(0, hs) + hero + html.slice(he);

// 2. 正文：hero 之後到分享條之前，整段換成卡片目錄
const bs = html.indexOf('</section>', html.search(/<section class="page-hero[^"]*(summer-alliance-academic-hero|" data-ssa-hero)/)) + 10;
const be = html.indexOf('<div class="page-utility-bar"');
if (be < bs) throw Error('utility bar not found');
let tail = html.slice(be);
// 「詳情」彈窗：取站內專頁的簡介（專頁已核對內容）
for (const c of D.cards) {
  const href = c.secondary && c.secondary.href;
  if (!href || !href.startsWith('/zh/')) continue;
  const f = path.join(__dirname, '..', href.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(f)) throw Error('missing page ' + href);
  const t = fs.readFileSync(f, 'utf8');
  const d = (t.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!d) continue;
  c.more = `<p>${esc(unesc(d))}</p><p><small>來源：OTC 專頁整理；日期、費用以項目方最新公布為準。</small></p>`;
}
const STYLE = `<style id="ssa-page">html:root body:is(body,#otc-compact-layout) .cd .ssa-steps{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:6px 0 4px!important;padding:0!important;list-style:none}html:root body:is(body,#otc-compact-layout) .cd .ssa-steps li{background:#fbf9f4;border:1px solid #e4dcc8;border-radius:6px;padding:8px 10px!important;font-size:12px!important;line-height:1.6!important;color:#5b6472}html:root body:is(body,#otc-compact-layout) .cd .ssa-steps li b{display:block;color:#1b263d;font-size:12.5px;margin-bottom:2px;border-bottom:1px solid #ae9340;padding-bottom:2px}@media(max-width:900px){html:root body:is(body,#otc-compact-layout) .cd .ssa-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){html:root body:is(body,#otc-compact-layout) .cd .ssa-steps{grid-template-columns:1fr}}html:root body:is(body,#otc-compact-layout) .cd .ssa-links{margin:6px 0 0!important;font-size:12px!important}html:root body:is(body,#otc-compact-layout) .cd .ssa-links a{color:#74333a;font-weight:600;text-decoration:none}</style>`;
html = html.slice(0, bs) + '\n' + STYLE + renderCardDirectory(D) + '\n' + tail;
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace(/(class="page-parent-link"[^>]*href=")[^"]*("[^>]*>)[^<]*/, `$1${PARENT.href}$2← 返回上級：${PARENT.name}`);

// 3. hero 右側色塊：與分區一一對應
const counts = {};
for (const c of D.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const TABNOTE = D.tabNotes || {};
const hf = D.tabs.map(t => { const g = D.groups.find(g => D.cards.some(c => c.tab === t.id && c.group === g.id)); return { count: `${D.cards.filter(c => c.tab === t.id).length} 項`, value: t.label, note: TABNOTE[t.id] || (g && g.heroNote) || '', href: '#' + (g ? g.anchor : '') }; });
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, D.cards.length, 'cards');
