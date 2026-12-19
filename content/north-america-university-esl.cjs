const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./north-america-university-esl.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/language-school-alliance/">');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 大學語校</nav>', '<nav aria-label="麵包屑"><a href="/zh/language-school-alliance/">語校聯盟</a> / 大學語校</nav>');
    const tabs = a.dir.tabs.map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: a.dir.title, subtitle: a.dir.subtitle,
    searchPlaceholder: a.dir.search, groupTitle: a.dir.group || '專業與要點', groups: a.groups,
    tabs, tipLabel: '先說清楚', tip: a.dir.tip,
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const apcss = require('./card-page-styles.cjs').apcss;
  const pageStyles = `<style id="na-esl-mobile">
#uiuc{scroll-margin-top:108px}
#topic-7:target,#topic-7:has(#uiuc:target){border-top-color:#ae9340;box-shadow:0 0 0 1px #ae9340}
#topic-7 .ap-g dd{min-width:0;overflow-wrap:anywhere}
html body.professional-page #directory input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;height:30px!important;min-height:0!important;padding:4px 8px!important;font-size:12px!important}
#directory input.cd-search::placeholder{font-size:12px}
html body.professional-page #directory input.cd-search:focus{font-size:16px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero h1{font:700 22px/1.25 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.eyebrow,h2,p,.actions .btn,#hero-facts a,#hero-facts .hf-value,#hero-facts .hf-count,#hero-facts .hf-note){font:400 12px/21px "Tiempos Text",Tiempos,Georgia,"Times New Roman","PingFang TC","PingFang SC","Microsoft JhengHei","Microsoft YaHei","Noto Sans TC","Noto Sans SC",serif!important}
@media(max-width:700px){
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions,#hero-facts.service-hero-panel){display:flex!important;flex-flow:row wrap!important;gap:4px!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;min-width:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions a.btn,#hero-facts.service-hero-panel>a){display:inline-flex!important;flex:none!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;min-width:0!important;width:max-content!important;height:22px!important;min-height:0!important;margin:0!important;padding:0 5px!important;white-space:nowrap!important;letter-spacing:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.service-hero-panel>a::before{top:50%!important;transform:translateY(-50%)!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts :is(.hf-note,.hf-more){display:none!important}
  .services-hero a:focus-visible{outline:2px solid #ffda85!important;outline-offset:1px}
}
</style>`;
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + apcss + pageStyles + "</head>");
};
