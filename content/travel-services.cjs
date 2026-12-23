const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./travel-services.json');
const W = '/zh/services/travel-services/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/living/">生活支援</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/living/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['服務項目', '家長赴英', '英國路線', '行程樣本', '收費標準', '常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '旅行服務', subtitle: '先選服務，再看路線和價格；接機、包車由 OTC 代為詢價聯絡。',
    searchPlaceholder: '搜尋 探校、湖區、接機', groupTitle: '旅行服務',
    tabs, tipLabel: '先說清楚', tip: 'OTC 只收規劃費和代辦費，不賣旅遊套裝；房費、車費、票款由您直接付給供應商。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  html = html.replace('<p>海外督導 OTC｜海圖規劃・留學諮詢</p>', '');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2 id="topic-0">選擇服務</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const pay = `<style id="ts-plan">html:root body:is(body,#otc-compact-layout) .service-hero-panel>a{background:#14233c!important}@media(max-width:700px){html:root body:is(body,#otc-compact-layout) .services-hero{background:#0f1d33!important}html:root body:is(body,#otc-compact-layout) .services-hero::before,html:root body:is(body,#otc-compact-layout) .services-hero::after{display:none!important}}html body .cd .ts-scroll{overflow-x:auto}html body .cd table.ts-plan{width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;margin:6px 0 10px}html body .cd .ts-plan th,html body .cd .ts-plan td{border:1px solid #e4dcc8;padding:7px 9px;text-align:left;vertical-align:top;background:#fff}html body .cd .ts-plan thead th{background:#f9f6ee;color:#1b263d}html body .cd .ts-plan tbody th{color:#74333a;text-align:center;width:2.4em}html body .cd .ts-plan td:nth-child(2){white-space:nowrap;color:#1b263d}html body .cd .ts-plan td:last-child{color:#5b6472}@media(max-width:600px){html body .cd table.ts-plan,html body .cd .ts-plan tbody,html body .cd .ts-plan tr,html body .cd .ts-plan td{display:block;width:auto}html body .cd .ts-plan thead{display:none}html body .cd .ts-plan tr{position:relative;border:1px solid #e4dcc8;border-radius:6px;margin:0 0 8px;padding:8px 10px 8px 38px;background:#fff}html body .cd .ts-plan tbody th{position:absolute;left:8px;top:8px;border:0;padding:0}html body .cd .ts-plan td{border:0;padding:1px 0}}</style>`;
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + pay + "</head>");
};
