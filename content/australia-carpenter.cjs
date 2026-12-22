const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-carpenter.json');
const W = '/zh/services/australia-carpenter/#topic-4';
const heroMobile = `<style id="hero-mobile-22">@media(max-width:735px){
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-size:22px!important;line-height:1.35!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.hero-sub){font-size:12px!important;line-height:1.6!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions,#hero-facts.hf-compact){display:flex!important;flex-flow:row wrap!important;gap:4px!important;justify-content:flex-start!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions a.btn,#hero-facts.hf-compact>a){box-sizing:border-box!important;display:inline-flex!important;flex:0 0 auto!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;width:max-content!important;min-width:0!important;min-height:22px!important;height:22px!important;padding:0 7px!important;margin:0!important;font-size:12px!important;line-height:1!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a::before{left:2px!important;top:5px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact :is(.hf-note,.hf-more){display:none!important}
}</style>`;
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/runxue/">潤學合集</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/runxue/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["路線總覽", "學英語", "技能評估", "找雇主", "擔保簽證", "工資生活", "上工規矩", "永居條件", "細木工留學", "服務問答"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '潤學案例', subtitle: '英語、評估、雇主、482 簽證、工資、工地規矩與 186 永居；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 雅思、482、白卡', groupTitle: '潤學案例',
    tabs, tipLabel: '先說清楚', tip: '雇主擔保不能用錢買，給錢換擔保違法；OTC 不賣擔保、不包工作、不包簽證和永居。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + heroMobile + "</head>");
};
