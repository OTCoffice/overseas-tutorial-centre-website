const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./bno-settlement.json');
const W = '/zh/services/bno-settlement/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/runxue/">潤學合集</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/runxue/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["永居流程", "學位認證", "英文考試", "豁免情形", "永居條件", "費用時間", "入籍護照", "服務內容", "常見問題"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '永居清單', subtitle: '學位認證、英文考試、豁免、離境日數與費用；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 學位、B1、180 日', groupTitle: '永居清單',
    tabs, tipLabel: '先說清楚', tip: '本頁只作資料整理；永居申請由本人遞交，個案法律意見由持牌移民顧問或律師提供。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}html body .cd .bno-t table{width:100%;border-collapse:collapse;font-size:13px;line-height:1.55}html body .cd .bno-t th,html body .cd .bno-t td{text-align:left;padding:6px 8px;border-bottom:1px solid #e4dcc8;white-space:normal!important;vertical-align:top}html body .cd .bno-t th{background:#f9f6ee;font-size:12px}html body .cd .bno-t .ap-yes{color:#2f6b4f;font-weight:700}html body .cd .bno-t .ap-no{color:#74333a;font-weight:700}@media(max-width:600px){html body .cd .bno-t td[data-l]::before{content:attr(data-l)"：";color:#6b7280;font-weight:400}html body .cd .bno-t table,html body .cd .bno-t tbody{display:block}html:root body:is(body,#otc-compact-layout) .cd .bno-t table:not(#x):not(#y) tr>td:nth-child(n){display:block!important;width:100%!important;box-sizing:border-box;padding:1px 0!important;border:0!important}html body .cd .bno-t td{padding:1px 0!important;line-height:1.6}html body .cd .bno-t thead{display:none}html body .cd .bno-t tr{display:block;padding:7px 0;border-bottom:1px solid #e4dcc8}html body .cd .bno-t td{display:block;padding:1px 0;border:0}html body .cd .bno-t td:first-child{font-weight:700;color:#1b263d}}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
