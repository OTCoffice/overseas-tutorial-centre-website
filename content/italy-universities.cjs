const { renderCardDirectory } = require('./card-directory.cjs');
const { apcss, rulecss } = require('./card-page-styles.cjs');
const a = require('./italy-universities.json');
const W = '/zh/universities/italy/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 意大利</nav>', '<nav aria-label="麵包屑"><a href="/zh/universities/" class="page-parent-link">院校目錄</a> / 意大利</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = a.groups.map(g => ({ id: g.label, label: g.label }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '院校目錄', subtitle: '按類型瀏覽 33 所意大利大學：中英文校名、QS 2027 綜合排名、非歐盟學費和入學要求；按頁籤篩選，或搜尋校名、城市。',
    searchPlaceholder: '搜尋 米蘭、理工、私立', groupTitle: '按類瀏覽', groups: a.groups,
    tabs, tipLabel: '先說清楚', tip: '學費按非歐盟、家庭在境外的碩士生計，各校規則不同（固定費、按國籍或按收入）；排名取自 QS 2027 及 Censis 2026/27，每年變動，以各校官網為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd .cd-card .cd-desc{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;min-height:calc(4 * 1.75em)}html body .cd .cd-card .cd-desc p{margin:0}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const after = `<section class="cv-intro" id="preparation"><details><summary>申請準備</summary><p>英語授課碩士多要求英語 B2，本科專業對口；非歐盟學生多在每年 9 月至次年 3 月分輪網申，錄取後在 Universitaly 平台預註冊再辦學生簽證。2026/27 起學簽資金證明為每年 €10,179.85。詳見 <a href="/zh/countries/italy/">意大利留學</a> 和 <a href="/zh/universities/italy/university-of-padua/">帕多瓦</a> 專頁。</p></details></section><section class="cv-intro" id="official"><details><summary>官方資料</summary><ul><li><a href="https://www.universitaly.org/en/cerca-istituzioni" target="_blank" rel="noopener">Universitaly 院校搜尋 ↗</a>（意大利官方高教入口）</li><li><a href="https://studyinitaly.esteri.it/" target="_blank" rel="noopener">Study in Italy ↗</a>（意大利外交部留學網站）</li><li><a href="${'https://sapere.virgilio.it/scuola/mondo-scuola/classifica-migliori-universita-qs-2027-record-per-italia'}" target="_blank" rel="noopener">QS 2027 意大利排名報道 ↗</a></li></ul></details></section><span id="consultation"></span>`;
  return (html.slice(0, start) + intro + dir + after + html.slice(end)).replace("</head>", css + graybar + apcss + rulecss + "</head>");
};
