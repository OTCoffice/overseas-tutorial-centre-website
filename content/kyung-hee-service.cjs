const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./kyung-hee-service.json');

const PAGE_STYLE=`<style id="khu-compact">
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
</style>`;
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 慶熙大學</nav>', '<nav aria-label="麵包屑"><a href="/zh/countries/south-korea/" class="page-parent-link">韓國留學</a> / 慶熙大學</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = a.groups.map(g => ({ id: g.label, label: g.label }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '慶熙資料', subtitle: '47 張卡，按頁籤篩選，或搜尋專業、學費、韓語等級。',
    searchPlaceholder: '搜尋 經營、三級、學費', groupTitle: '按類瀏覽', groups: a.groups,
    tabs, tipLabel: '資料年份', tip: '碩士按 2027 年春季簡章，本科學系可否插班按 2025 年春季簡章，學費按 2026 年。秋季簡章公布後以新版為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + S.apHead(dir) + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + PAGE_STYLE + "</head>");
};
