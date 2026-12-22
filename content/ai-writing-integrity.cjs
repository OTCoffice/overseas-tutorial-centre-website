const { renderCardDirectory } = require('./card-directory.cjs');
const { apcss, rulecss } = require('./card-page-styles.cjs');
const a = require('./ai-writing-integrity.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['偵測原理','工具界線','學校政策','保留證據','被標記時','自己改稿','OTC服務','常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '要點目錄', subtitle: a.intro,
    searchPlaceholder: '搜尋查重、海報、Grammarly', groupTitle: '全部要點',
    tabs, tipLabel: '先說清楚', tip: '各校及各課程的 AI 規定不同，以課程大綱和學校書面規定為準；本頁不構成法律意見，OTC 提供真人改稿輔導，不代寫、不代改。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const g = a.poster;
  const intro = `<section id="poster-similarity" aria-labelledby="poster-title">
<div class="ps-meta"><h2 id="poster-title">${g.heading}</h2><time datetime="${a.updated}">本節核對於 ${a.updated}</time></div>
<p>${g.lead}</p>
<dl>${g.points.map(([term, explanation]) => `<div><dt>${term}</dt><dd>${explanation}</dd></div>`).join('\n')}</dl>
<div class="ps-links">${g.sources.map(([text, url]) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`).join('')}<a href="#directory">查看要點目錄 ↓</a></div>
</section>`;
  const localStyles = `<style id="otc-similarity-style">
html:root body.professional-page #poster-similarity{scroll-margin-top:86px;padding:14px 0 18px;color:#1b263d}
#poster-similarity .ps-meta{display:flex;flex-wrap:wrap;gap:6px 20px;align-items:baseline;justify-content:space-between;margin-bottom:6px}
html:root body.professional-page #poster-similarity h2{font-size:18px;line-height:1.5;color:#1b263d;border:0;padding:0;margin:0}
#poster-similarity time,#poster-similarity .ps-links{font-size:12px;color:#636b77}
html:root body.professional-page #poster-similarity p{font-size:14px;line-height:1.75;margin:0}
#poster-similarity dl{margin:12px 0 8px}
#poster-similarity dl>div{display:grid;grid-template-columns:148px minmax(0,1fr);gap:12px;border-top:1px solid #ded8cb;padding:10px 0}
#poster-similarity dt{color:#74333a;font-weight:700}
#poster-similarity :is(dt,dd){margin:0;font-size:14px;line-height:1.75}
#poster-similarity .ps-links{display:flex;align-items:baseline;gap:5px 16px;flex-wrap:wrap}
#poster-similarity a,#directory .cd-desc a{color:#74333a;text-underline-offset:3px;text-decoration:underline}
#poster-similarity a:focus-visible,#directory .cd-desc a:focus-visible{outline:2px solid #905d12;outline-offset:2px}
#directory{scroll-margin-top:84px}
html:root body.professional-page .services-hero .service-hero-layout h1{font-family:"Noto Serif TC","Noto Serif CJK TC",serif!important;font-weight:700!important}
html:root body:is(body,#otc-compact-layout).professional-page .service-hero-layout :is(.eyebrow,h2,p,.actions .btn),html:root body:is(body,#otc-compact-layout).professional-page #hero-facts.hf-compact>a :is(.hf-label,.hf-value,.hf-note,.hf-count),html:root body:is(body,#otc-compact-layout).professional-page #directory.cd .cd-card .cd-desc>p{font:400 12px/18px "Tiempos Text","Noto Serif TC",serif!important}
@media(max-width:720px){
#poster-similarity dl>div{grid-template-columns:1fr;gap:4px}
html:root body.professional-page .services-hero .service-hero-layout h1{font-size:22px!important;line-height:1.35!important}
html:root body:is(body,#otc-compact-layout).professional-page .services-hero .service-hero-layout :is(.actions,#hero-facts.hf-compact){display:flex!important;flex-wrap:wrap!important;gap:4px!important;align-items:center!important}
html:root body:is(body,#otc-compact-layout).professional-page .services-hero .service-hero-layout :is(.actions .btn,#hero-facts.hf-compact>a){box-sizing:border-box!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;width:max-content!important;min-width:0!important;min-height:22px!important;height:22px!important;padding:0 5px!important;white-space:nowrap!important;margin:0!important;line-height:18px!important}
html:root body:is(body,#otc-compact-layout).professional-page .services-hero #hero-facts.hf-compact>a :is(.hf-note,.hf-more,.hf-label){display:none!important}
html:root body:is(body,#otc-compact-layout).professional-page .services-hero #hero-facts.hf-compact>a :is(.hf-value,.hf-count){display:inline!important;letter-spacing:0!important}
}
</style>`;
  const css = `<style>html body .cd .cd-search{width:220px;max-width:100%;flex:0 1 220px;height:30px;padding:4px 8px;font-size:12px}html body .cd .cd-search::placeholder{font-size:12px}@media(max-width:600px){html body .cd .cd-search{width:220px;flex:0 1 220px}html body .cd .cd-search:focus{font-size:16px}}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const tail = html.slice(end).replace('id="topic-4"', 'id="consultation-materials"');
  const page = (html.slice(0, start) + intro + dir + tail)
    .replace('<a class="btn btn-secondary" href="/zh/site-directory/">', '<a class="btn btn-secondary btn-back" href="/zh/services/categories/learning/" title="返回上級：課程教學">← 返回上級</a>$&')
    .replace("t=b.dataset.tab;f()", "t=b.dataset.tab;if(t==='all')q.value='';f()")
    .replace("const h=r.querySelector(location.hash);if(h)h.scrollIntoView()", "const h=document.getElementById(location.hash.slice(1));if(h && r.contains(h))h.scrollIntoView()")
    .replace('</head>', css + graybar + apcss + rulecss + '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">' + localStyles + '</head>');
  return page;

};
