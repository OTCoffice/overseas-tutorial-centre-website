const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./portfolio-website-support.json');
module.exports = () => {
  const html = require('./professional-service-page.cjs')(a);
  const tabs = ['服務內容', '按方向', '建站平台', '常見問題', '相關頁面'].map(t => ({ id: t, label: t }));
  const groups = [
    { id: 'svc', label: '服務內容', desc: '先立框架，再分類、寫介紹、製作與交接', anchor: 'sec-svc' },
    { id: 'direction', label: '按方向', desc: '營銷、運營、剪輯、設計等作品怎麼放', anchor: 'sec-direction' },
    { id: 'community', label: '作品社群', desc: '放作品、被招聘者搜到', anchor: 'sec-community' },
    { id: 'selfsite', label: '自建網站', desc: '自己的網域與版面', anchor: 'sec-selfsite' },
    { id: 'faq', label: '常見問題', desc: '沒作品、非設計生、中英版本', anchor: 'sec-faq' },
    { id: 'related', label: '相關頁面', desc: '設計求職與設計人才簽證', anchor: 'sec-related' }
  ];
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '作品網站', subtitle: '服務內容、按求職方向整理作品、建站平台與常見問題；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 營銷、剪輯、Framer', groupTitle: '作品網站',
    tabs, groups, tipLabel: '先說清楚', tip: 'OTC 協助整理作品網站，不保證面試、錄取或簽證結果；內容以本人提供的作品和資料為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-2">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + dir + html.slice(end)).replace('</head>', graybar + '</head>');
};
