const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-407-training.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/australia-work/">澳洲工作</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/australia-work/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['在校生', '在職者', '考註冊', '想做護工', '擔保方'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '分人群看', subtitle: '按身份點頁籤，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 護工、提名、英文', groupTitle: '分人群看',
    tabs, tipLabel: '先說清楚', tip: '407 不直接給永居；不包僱主、不包簽證，收擔保費的項目先別付款。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');

  const F = (n, t, k, x) => `<li><i>${n}</i><b>${t}</b><strong>${k}</strong><span>${x}</span></li>`;
  const flow = `<section class="v407" id="flow"><style>html body .v407{max-width:1120px;margin:0 auto;padding:4px 20px}html body .v407 h2{font-size:18px;margin:14px 0 8px}html body .v407 ol{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;list-style:none;padding:0;margin:0}html body .v407 li{border:1px solid #e4dcc8;background:#fbf9f4;border-radius:6px;padding:10px;font-size:12px;line-height:1.6;display:flex;flex-direction:column;gap:3px}html body .v407 li i{align-self:flex-start;background:#1b263d;color:#fff;font-style:normal;font-size:11px;padding:0 6px;border-bottom:2px solid #ae9340}html body .v407 li strong{color:#74333a;font-size:14px}@media(max-width:900px){html body .v407 ol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){html body .v407 ol{grid-template-columns:1fr}}</style>
<h2>辦理流程</h2><ol>${F('01','擔保資格','機構先獲批','臨時活動擔保人資格；聯邦政府機構另有規定。')}${F('02','培訓提名','逐人提名','附培訓計劃，獲批後才能遞簽。')}${F('03','境外遞簽','人在澳洲境外','功能性英文、健康、品行、足額健康保險。')}${F('04','下簽入境','最長兩年','按培訓計劃受訓，變動要申報。')}</ol>
<h2>官方費用</h2><ol>${F('01','簽證費','535 澳元','主申請人；成年家屬同額，18 歲以下 135 澳元。')}${F('02','擔保資格','420 澳元','由擔保方支付。')}${F('03','培訓提名','170 澳元','由擔保方支付。')}${F('04','另備','保險與體檢','翻譯公證、語言考試、機票和生活費另計。')}</ol><p style="font-size:12px;margin:8px 0 0">代辦費：評估報價，開始前書面列明內容和時間。簽證由內政部審批。</p></section>`;
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + flow + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
