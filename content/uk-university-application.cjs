const { renderMastersDirectory } = require('./masters-directory.cjs');
const renderCardDirectory = directory => renderMastersDirectory(require('./masters-destinations.cjs')('uk-university-application', directory));
const a = require('./uk-university-application.json');
const W = '/zh/services/uk-university-application/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/study/">');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 英國申請</nav>', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/study/" class="page-parent-link">留學申請</a> / 英國申請</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '英國院校', subtitle: '26 所英國大學，按地區篩選或搜尋校名。',
    searchPlaceholder: '搜尋 曼徹斯特、倫敦、均分', groupTitle: '按類瀏覽', groups: a.groups,
    tipLabel: '先說清楚', tip: '學費為第三方整理的碩士起價，均分、雅思每年更新，以各校當年官網為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看說明</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + dir + html.slice(end)).replace("</head>", css + graybar + "<link rel=\"stylesheet\" href=\"/assets/study-work-guide.css?v=20261219b\"><style id=\"uk-entry-layout\">html:root body:is(body,#otc-compact-layout).professional-page .page-hero.services-hero:has(#hero-facts) .service-hero-layout :is(.eyebrow,h2,p,.actions .btn,#hero-facts.hf-compact>a,#hero-facts.hf-compact>a .hf-value,#hero-facts.hf-compact>a .hf-count,#hero-facts.hf-compact>a .hf-note),html:root body:is(body,#otc-compact-layout).professional-page .cd .cd-card .cd-desc>p:not(.ap-top,.ap-en){font:var(--swg-font)!important;letter-spacing:normal!important}html:root body:is(body,#otc-compact-layout).professional-page .page-hero.services-hero h1{font:700 22px/1.36 \"Noto Serif CJK TC\",\"Noto Serif TC\",\"Songti TC\",serif!important}html:root body:is(body,#otc-compact-layout).professional-page .page-hero.services-hero .actions{flex-flow:row wrap!important;align-items:center!important;justify-content:flex-start!important;gap:4px!important}</style>" + "</head>");
};
