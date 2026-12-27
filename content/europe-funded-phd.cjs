const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./europe-funded-phd.json');
const W = '/zh/services/europe-funded-phd/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/study/">留學申請</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/study/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['院校項目', '居里博士', '申請要點', '服務內容'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], Object.assign({group: (c[4]||{}).group || 'g-' + c[0]}, c[4] || {})));
  const dir = renderCardDirectory({
    title: '受薪博士', subtitle: '13 個院校項目按地區分組，另有瑪麗居里博士網絡的津貼、條件和在招崗位。', groups: [{id:'at',label:'奧地利',desc:'ISTA 與維也納生物中心，同城兩家',anchor:'sec-at'},{id:'de',label:'德國',desc:'EMBL、馬普研究院',anchor:'sec-de'},{id:'nl',label:'荷蘭',desc:'大學博士都是員工',anchor:'sec-nl'},{id:'no',label:'挪威',desc:'國家僱員，福利好',anchor:'sec-no'},{id:'ch',label:'瑞士',desc:'薪資最高',anchor:'sec-ch'},{id:'se',label:'瑞典',desc:'受僱博士，按職位招',anchor:'sec-se'},{id:'it',label:'意大利',desc:'研究院獎學金，含住宿或補助',anchor:'sec-it'},{id:'pt',label:'葡萄牙',desc:'神經科學輪轉制',anchor:'sec-pt'},{id:'net',label:'跨國網絡',desc:'歐洲 AI 導師聯招',anchor:'sec-net'},{id:'mpay',label:'居里津貼',desc:'每月多少，怎麼算',anchor:'sec-msca'},{id:'mcond',label:'居里條件',desc:'國籍、居住限制、合同',anchor:'sec-msca-rule'},{id:'mopen',label:'正在招聘',desc:'六個網絡，2027 年截止',anchor:'sec-msca-open'},{id:'mhow',label:'應聘步驟',desc:'五步走完',anchor:'sec-msca-how'},{id:'g-申請要點',label:'申請要點',desc:'',anchor:'sec-tips'},{id:'g-服務內容',label:'服務內容',desc:'',anchor:'sec-svc'}],
    searchPlaceholder: '搜尋 神經、AI、截止', groupTitle: '受薪博士',
    tabs, tipLabel: '先說清楚', tip: '12 月到 1 月是截止高峰；多數項目要碩士，本科生先看 ISTA。錄取由各項目決定，說包錄取的別信。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>")
    .replace(/<section class="band service-review-strip">[\s\S]*?<\/section>/, ''); // 2026-12-10 使用者要求刪除 ASK/PLAN/LEARN/READ 四格條
};
