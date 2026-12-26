const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./nursing-writing-coaching.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  const groups = ['作業類型', '寫作步驟', '評分規範', '輔導服務'].map(label => ({ id: label, label }));
  const tabs = groups.map(g => ({ id: g.label, label: g.label }));
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '寫作目錄', subtitle: '各類護理作業、寫作步驟、評分規範和一對一輔導。',
    searchPlaceholder: '搜尋 評估、配分、週誌', groupTitle: '全部內容',
    tabs, tipLabel: '先說清楚', tip: '只教寫法和點評，不代寫。傳資料前請先刪除病人姓名、病歷號和醫院名稱。',
    cards, footer: '配分和格式取自公開的學校與學會文件，實際以授課老師或主辦單位要求為準。'
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  let start = html.indexOf('<section><h2 id="topic-0">');
  if (start < 0) start = html.indexOf('<section><h2>服務對象</h2>');
  if (start < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const css = '<style id="cd-compact-search">html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>';
  return (html.slice(0, start) + intro + dir2 + html.slice(start)).replace('</head>', css + graybar + S.apcss + S.rulecss + '</head>');
};
