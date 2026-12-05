const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./a-level-photography-uk-degrees.json');
const W = '/zh/services/a-level-photography-uk-degrees/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
    const tabs = ['牛劍帝國', '倫敦名校', '其他名校', '選科組合', '申請要點'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '選科目錄', subtitle: '11 所英國名校的藝術、建築、傳媒、影視與藝術史專業；按頁籤篩選，或搜尋校名、專業。',
    searchPlaceholder: '搜尋 建築、愛丁堡、ABB', groupTitle: '專業與要點',
    tabs, tipLabel: '先說清楚', tip: '選科示例是規劃建議，不是大學規定；2029 年入學要求未公佈，以各校官網為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const apcss = '<style id="ap-facts">html:root body:is(body,#otc-compact-layout) .cd .cd-card h3 .ap-en{font-family:Georgia,"Times New Roman",serif!important;font-weight:600!important;font-size:.92em!important;color:#74333a!important;margin-left:4px}html body .cd .ap-g{margin:8px 0 0;padding:7px 9px;background:#f7f5ef;border-radius:5px}html body .cd .ap-g b{display:block;font-size:11px;color:#ae9340;letter-spacing:.06em;margin-bottom:3px}html body .cd .ap-g dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12.5px;line-height:1.55}html body .cd .ap-g dt{color:#6b7280;white-space:nowrap}html body .cd .ap-g dd{margin:0;color:#1b263d}html body .cd .ap-g dd.ap-fee{font-weight:700;color:#74333a}html body .cd .ap-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}html body .cd .ap-uni{font-size:12.5px;font-weight:700;color:#1b263d;line-height:1.45}html body .cd .ap-uni i{display:block;font-style:normal;font-weight:400;font-family:Georgia,serif;color:#6b7280;font-size:11.5px}html body .cd .ap-qs{flex:none;background:#74333a;color:#fff;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:4px;white-space:nowrap}html body .cd .ap-tags{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}html body .cd .ap-tags span{font-size:12px;padding:2px 8px;border:1px solid #e3d9bf;background:#fbf8f0;border-radius:4px;color:#1b263d}html body .cd .ap-hl{font-size:12.5px;margin:8px 0 0;color:#374151}</style>';
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + apcss + "</head>");
};
