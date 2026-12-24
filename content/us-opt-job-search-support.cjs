const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./us-opt-job-search-support.json');
const W = '/zh/services/us-opt-job-search-support/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["路線總覽", "急件處理", "實習OPT", "STEM延期", "工作簽證", "行業路線", "求職渠道", "求職準備", "服務內容", "常見問題"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '留美路線', subtitle: '實習、OPT、STEM 延期、工作簽證、30 個行業路線與求職渠道；共 '+a.cards.length+' 項，按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋行業、OPT、H-1B', groupTitle: '留美路線',
    groups: [{id:'map',label:'五步路線',desc:'先看全局'},{id:'urgent',label:'急件處理',desc:'卡住先看這裡'},{id:'cpt',label:'在讀實習',desc:'CPT 與校內工'},{id:'opt',label:'畢業OPT',desc:'12 個月規則'},{id:'stem',label:'STEM',desc:'看 I-20 代碼'},{id:'lot',label:'抽籤工簽',desc:'H-1B 加權抽籤'},{id:'exempt',label:'免抽工簽',desc:'大學與研究機構'},{id:'tal',label:'傑出人才',desc:'O-1 靠成就'},{id:'nation',label:'國籍專道',desc:'新加坡、澳洲'},{id:'other',label:'跨國調派',desc:'L-1 繞道'},{id:'tech',label:'科技數據',desc:'軟件、數據、安全'},{id:'biz',label:'金融商業',desc:'金融、會計、顧問'},{id:'eng',label:'工程製造',desc:'土木、機械、電子'},{id:'health',label:'醫療生科',desc:'護理、藥學、科研'},{id:'design',label:'設計創意',desc:'建築、設計、動畫'},{id:'edu',label:'教育法律',desc:'教職、律師、傳播'},{id:'find',label:'查擔保',desc:'官方數據與平台'},{id:'net',label:'人脈季節',desc:'內推與招聘日程'},{id:'self',label:'保住身份',desc:'自僱與義工'},{id:'prep',label:'求職準備',desc:'履歷、作品、證照'},{id:'svc',label:'服務內容',desc:'評估與委託'},{id:'faq',label:'常見問題',desc:'留美與備案'}],
    tabs, tipLabel: '先說清楚', tip: 'H-1B 要抽籤，O-1B 看成就；不包工作、不包簽證，要錢包過的千萬別信。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
