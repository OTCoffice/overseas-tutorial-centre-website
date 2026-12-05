const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-early-childhood.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  const groups = [
    { id: 'occ', label: '職業代碼', desc: '先確定自己屬哪個職業', heroNote: '老師、主管、托育員' },
    { id: 'visa', label: '簽證路徑', desc: '打分永居與雇主擔保', heroNote: '482、186、189、190' },
    { id: 'assess', label: '評估註冊', desc: 'ACECQA 評估及各州教師註冊', heroNote: 'ACECQA、VIT' },
    { id: 'vic', label: '維州政策', desc: '墨爾本所在州的提名與獎勵', heroNote: '190 名額 900 個' },
    { id: 'pay', label: '薪資補貼', desc: '政府加薪與擔保薪資門檻', heroNote: '政府加薪 15%' },
    { id: 'study', label: '讀書升級', desc: '學歷決定能走哪條路', heroNote: '證書、文憑、學士' }
  ];
  const tabs = groups.map(g => ({ id: g.label, label: g.label }));
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '幼教目錄', subtitle: '職業代碼、簽證路徑、評估註冊、維州政策、薪資補貼及讀書升級；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 482、ACECQA、維州', groupTitle: '路線與資料',
    tabs, groups, tipLabel: '先說清楚', tip: '先分清是幼教老師（學士）還是托育員（證書或文憑）：老師可走打分永居，托育員主要靠雇主擔保。',
    cards, footer: '精選資料，非完整清單；職業清單、名額及收費以澳洲內政部及州政府公佈為準。'
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  let start = html.indexOf('<section><h2 id="topic-0">');
  if (start < 0) start = html.indexOf('<section><h2>服務對象</h2>');
  if (start < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const css = '<style id="cd-compact-search">html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>';
  return (html.slice(0, start) + intro + dir + html.slice(start)).replace('</head>', css + graybar + '</head>');
};
