const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-universities.json');
const W = '/zh/universities/australia/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 澳洲大學</nav>', '<nav aria-label="麵包屑"><a href="/zh/universities/" class="page-parent-link">院校目錄</a> / 澳洲大學</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = a.groups.map(g => ({ id: g.label, label: g.label }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '院校目錄', subtitle: '34 所 QS 2027 上榜的澳洲大學，按州分頁籤；可搜尋校名、城市。',
    searchPlaceholder: '搜尋 悉尼、墨爾本、科技', groupTitle: '按類瀏覽', groups: a.groups,
    tabs, tipLabel: '先說清楚', tip: '排名取自 QS 2027；學費以商科學士為例，標「第三方」或「2026」的以學校官網為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const st = require('./card-page-styles.cjs');
  const dirAp = st.apHead(dir);
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>海外督導｜澳洲升學　<a href="/zh/services/taiwan-australia-study/">上集・台灣高職生赴澳升學</a>　<a href="/zh/services/australia-health-degrees/">下集・澳洲醫學與醫療科系</a></p><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd .cd-card .cd-desc p{margin:0}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const after = `<section class="cv-intro" id="preparation"><details><summary>申請準備</summary><p>中國高中生大多先讀大學預科或國際課程（A-level、IB）再入讀本科；大專畢業可申請專升本，見 <a href="/zh/services/australia-top-up/">澳洲升本</a>。學生簽證為 500 類，須有錄取確認書（CoE）、海外學生保險和資金證明。各校語言要求按專業不同，商科多為雅思 6.0–6.5。</p></details></section><section class="cv-intro" id="official"><details><summary>官方資料</summary><ul><li><a href="https://www.teqsa.gov.au/national-register" target="_blank" rel="noopener">TEQSA 院校登記查詢 ↗</a>（澳洲高教質量署，查學校是否合法註冊）</li><li><a href="https://cricos.education.gov.au/" target="_blank" rel="noopener">CRICOS 國際生課程查詢 ↗</a></li><li><a href="https://www.studyaustralia.gov.au/en/tools-and-resources/news/qs-world-university-rankings-2027" target="_blank" rel="noopener">Study Australia：QS 2027 澳洲排名 ↗</a></li></ul></details></section><span id="consultation"></span>`;
  return (html.slice(0, start) + intro + dirAp + after + html.slice(end)).replace("</head>", css + graybar + st.apcss + st.rulecss + "</head>");
};
