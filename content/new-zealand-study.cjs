const refineHero = require('./recent-hero.cjs');
const { renderCardDirectory } = require('./card-directory.cjs');
const { apcss, rulecss } = require('./card-page-styles.cjs');
const a = require('./new-zealand-study.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['中學','大學','專業升學','語言短期','簽證費用','常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '留學總覽', subtitle: '中學、大學、專業升學與短期項目；按頁籤篩選，或搜尋城市、專業。',
    searchPlaceholder: '搜尋 城市、專業、學校', groupTitle: '院校與申請',
    tabs, tipLabel: '先說清楚', tip: '本頁整理升學路徑；個別學校及課程以官方最新資料為準，OTC 不保證錄取或簽證批准。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd .cd-search{width:220px;max-width:100%;flex:0 1 220px;height:30px;padding:4px 8px;font-size:12px}html body .cd .cd-search::placeholder{font-size:12px}@media(max-width:600px){html body .cd .cd-search{width:220px;flex:0 1 220px}html body .cd .cd-search:focus{font-size:16px}}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const visaNote = '<details id="nz-student-visa-advice" style="max-width:1120px;margin:18px auto;padding:0 16px"><summary>學生簽證服務</summary><p>OTC 顧問於紐西蘭境外提供學生簽證建議時，可適用移民顧問牌照豁免；協助申請時，會如實申報代理參與。此豁免僅限學生簽證。<a href="https://www.immigration.govt.nz/study/for-education-providers/data-and-processing-times-for-international-student-visas/education-agent-performance-data/" target="_blank" rel="noopener">紐西蘭移民局說明</a></p></details>';
  return refineHero((html.slice(0, start) + intro + dir + html.slice(end)).replace("</head>", css + graybar + apcss + rulecss + "</head>"), a.path).replace('<div class="page-utility-bar"', visaNote + '<div class="page-utility-bar"');
};
