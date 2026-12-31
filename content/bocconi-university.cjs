const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./bocconi-university.json');
const W = '/zh/universities/italy/bocconi-university/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 博科尼</nav>', '<nav aria-label="麵包屑"><a href="/zh/services/university-application-advisory/">大學申請</a> / <a href="/zh/universities/italy/" class="page-parent-link">意大利</a> / 博科尼</nav>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = a.groups.map(g => ({ id: g.label, label: g.label }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '院校資料', subtitle: '學校、方向、申請、學費與簽證；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 金融、GMAT、學費', groupTitle: '按類瀏覽', groups: a.groups,
    tabs, tipLabel: '先說清楚', tip: '申請時間與金額以學校和意大利使館最新公布為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd .cd-card .cd-desc{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;min-height:calc(4 * 1.75em)}html body .cd .cd-card .cd-desc p{margin:0}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + "<section class=\"cv-intro\" id=\"milan-internships\"><h2>米蘭實習與求職</h2><p>博科尼在校生及畢業生可從 Career Services 的 JobGate 查看企業實習及職位資訊，按職能、產業、開始日期與意大利境內外地點篩選。先核對每個職缺的語言和身分要求：不會意大利語，可優先找明列英文為工作語言的跨國企業、分析、研究及其他背景匹配的職缺，不把全英文職缺等同於一定接受外籍學生。</p><p>實作：先選定兩個職能，按職位描述各備一版英文履歷，列出課程項目、可量化成果和軟件技能；用 JobGate 及企業官網核對職缺，記下投遞及回覆日期，並向 Career Services 預約履歷或面試指導。非歐盟學生的實習、工作權和合約依目前居留及職位核對；學校名聲不保證錄取。</p><p>官方資料（2026-12-31）：<a href=\"https://www.unibocconi.it/en/current-students/career-services/jobgate-applying-online\">JobGate 網上申請</a> · <a href=\"https://www.unibocconi.it/en/current-students/career-services\">Bocconi Career Services</a></p></section>" + dir + html.slice(end)).replace("</head>", css + graybar + "</head>");
};
