// 日本語校頁：分區卡片目錄＋精選院校課程卡（ap 格式）＋小卡；node scripts/render-japan-language-directory.cjs
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const { apcss, apHead, rulecss } = require('../content/card-page-styles.cjs');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content/japan-language-directory.json'), 'utf8'));
const file = path.join(__dirname, '..', data.file);
let html = fs.readFileSync(file, 'utf8');
const ms = html.indexOf('<main'), me = html.indexOf('</main>', ms) + 7;
if (ms < 0 || me < 7) throw Error('main not found');
let tail = html.slice(me).replace(/^\s*<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script><script src="\/assets\/cd-detail\.js[^"]*" defer><\/script>/, '');
let head = html.slice(0, ms).replace(/<style>\s*\.cd\{max-width:1120px[\s\S]*?<\/style>$/, '')
  .replace(/<nav class="band service-review-strip">[\s\S]*?<\/nav>/, '');
html = head + apHead(renderCardDirectory(data.directory)) + tail;
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace(/<style id="ap-facts">[\s\S]*?<\/style>|<style id="rule-card">[\s\S]*?<\/style>/g, '');
html = html.replace('</head>', apcss + rulecss + '</head>');
html = html.replace(/<style id="jpl-compact">[\s\S]*?<\/style>/g, '').replace('</head>', `<style id="jpl-compact">
html:root body:is(body,#otc-compact-layout) #directory .cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px!important;padding:4px 8px!important;font-size:12px!important;flex:0 0 auto!important}
#directory .cd-search::placeholder{font-size:12px}
html:root body:is(body,#otc-compact-layout) #directory .cd-search:focus{font-size:16px!important}
html:root body:is(body,#otc-compact-layout) :is(.services-hero .service-hero-layout .eyebrow,.services-hero .service-hero-layout h2,.services-hero .service-hero-layout .hero-sub,.services-hero .service-hero-layout .actions .btn,.services-hero .service-hero-layout #hero-facts.hf-compact :is(a,.hf-value,.hf-count,.hf-note),#directory .cd-card .cd-desc p){font-family:"Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif!important;font-size:12px!important;line-height:1.65!important;font-weight:400!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important;font-size:22px!important;line-height:1.35!important;font-weight:700!important}
@media(max-width:735px){
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions,#hero-facts.hf-compact){display:flex!important;gap:4px!important;flex-wrap:wrap!important;justify-content:flex-start!important;min-width:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions .btn,#hero-facts.hf-compact>a){box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;height:22px!important;min-height:22px!important;width:max-content!important;min-width:0!important;padding:0 4px!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{padding-left:8px!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a::before{top:5px!important;left:2px!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact .hf-note{display:none!important}
}
</style>` + '</head>');
const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, data.directory.cards.length, 'cards');
