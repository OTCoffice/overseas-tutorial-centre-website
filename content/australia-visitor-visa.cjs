const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-visitor-visa.json');
const W = '/zh/services/australia-visitor-visa/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/visa/">簽證居留</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/visa/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["路線總覽", "601電簽", "600類別", "材料清單", "審核拒簽", "新規8503", "485家屬", "入境問話", "服務問答"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '訪客簽證', subtitle: '601 電簽、600 類別與材料、拒簽、8503 新規、485 新生兒、入境問話；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 601、8503、新生兒', groupTitle: '訪客簽證',
    tabs, tipLabel: '先說清楚', tip: '訪客簽不能工作、不能長住；能否入境由邊境人員決定。OTC 不包簽證、不包入境。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + "<section class=\"cv-intro\" id=\"diy-600\"><h2>600 旅遊簽證｜境外自行申請</h2><p>一般境外旅遊可自行透過官方 ImmiAccount 申請 Visitor 600 Tourist stream；申請及決定時均須在澳洲境外。先看護照是否適用 601 或 651，不能把不同類別的條件混用。</p><ol><li>準備護照身份頁、必要身份文件及英文翻譯。</li><li>說明真實旅遊目的、日期、住宿及返程計畫；探親訪友可加邀請信。</li><li>提供足以負擔停留及離境費用的資料：例如近三個月明細銀行對帳單、薪資、稅務或其他資產資料。</li><li>依實際情況附在職准假、在學、家庭或其他回國理由證明。避免借錢臨時製造流水或虛構行程；入境與停留須遵守批簽條件。</li></ol><p>例：計畫兩週旅遊，先將機票、十四晚住宿、交通、飲食及緊急預備金列明，以實際資金支付能力對照。不存在僅憑固定存款金額保證獲簽的做法；未批簽前不宜購買不可退款的行程。</p><p><small>核對 2026-12-21 ｜ <a href=\"https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas\">澳洲內政部：境外遊客簽證及材料</a> · <a href=\"https://online.immi.gov.au/lusc/login\">ImmiAccount</a></small></p></section>" + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
