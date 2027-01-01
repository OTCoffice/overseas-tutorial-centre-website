const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./east-asia-postgraduate.json');
const W = '/zh/services/east-asia-postgraduate/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/study/">');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 東亞研究</nav>', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/study/" class="page-parent-link">留學申請</a> / 東亞研究</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['英國','北美','歐洲','亞太'].map(x => ({ id: x, label: x }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  // 每張院校卡都要有「立即諮詢」
  cards.forEach(c => { c.xlink = { label: '立即諮詢', href: 'https://wa.me/447947991572?text=' + encodeURIComponent('想諮詢東亞研究項目：' + c.zh + ' ' + c.prog) }; });
  // 博士／碩博卡附導師名錄（2027-01-01 規則）；只收查實的頁面
  const sup = require('./east-asia-supervisors.json');
  cards.forEach(c => { if (c.tag !== '碩士' && sup[c.zh]) c.mentor = sup[c.zh]; });
  const dir = renderCardDirectory({
    title: '院校集錦', subtitle: '按地區篩選，或搜尋學校、方向。',
    searchPlaceholder: '搜尋 日本研究、博士、柏林', groupTitle: '按類瀏覽', groups: a.groups,
    tabs, tipLabel: '先說清楚', tip: '學費、截止日每年更新，以各校當年官網為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot{flex-wrap:wrap}html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a.cdm-m{border:1px solid #74333a;border-radius:3px;padding:2px 7px}html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a.cdm-x{background:#74333a;color:#fff!important;border-radius:3px;padding:3px 9px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + dir + html.slice(end)).replace("</head>", css + graybar + "</head>");
};
