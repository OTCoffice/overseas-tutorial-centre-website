const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./london-design-jobs.json');
module.exports = () => {
  const html = require('./professional-service-page.cjs')(a);
  const tabs = ['求職網站', '展會活動', '求職做法', '工作簽證', '相關頁面'].map(t => ({ id: t, label: t }));
  const groups = [
    { id: 'sites', label: '求職網站', desc: '設計及創意職缺網站', anchor: 'sec-sites' },
    { id: 'events', label: '展會活動', desc: '畢業展、設計週、講座與協會', anchor: 'sec-events' },
    { id: 'howto', label: '求職做法', desc: '內推與主動聯繫', anchor: 'sec-howto' },
    { id: 'visa', label: '工作簽證', desc: '畢業工簽、技術工簽與擔保名單', anchor: 'sec-visa' },
    { id: 'related', label: '相關頁面', desc: '作品網站與設計人才簽證', anchor: 'sec-related' }
  ];
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '倫敦求職', subtitle: '設計求職網站、展會人脈、求職做法與工作簽證；按頁籤篩選，或搜尋關鍵詞。精選目錄，非完整名單。',
    searchPlaceholder: '搜尋 UX、工簽、展會', groupTitle: '設計求職',
    tabs, groups, tipLabel: '先說清楚', tip: 'OTC 協助整理求職材料，不保證面試、錄取或簽證結果；簽證規則以 GOV.UK 最新公佈為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-2">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + dir + html.slice(end)).replace('</head>', graybar + '</head>');
};
