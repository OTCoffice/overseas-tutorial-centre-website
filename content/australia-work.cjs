const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-work.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  const groups = [
    { id: 'whv', label: '打工度假', desc: '18 到 30 歲，不靠僱主擔保', heroNote: '417 與 462' },
    { id: 'study', label: '讀書打工', desc: '先入學，再兼職或畢業工作', heroNote: '學生簽、485' },
    { id: 'skill', label: '技能工簽', desc: '要專業、經驗和英文', heroNote: '482、技術移民' }
  ];
  const tabs = groups.map(g => ({ id: g.label, label: g.label }));
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '打工路線', subtitle: '三類途徑、六條路；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 417、雅思、擔保', groupTitle: '途徑與英文',
    tabs, groups, tipLabel: '先說清楚', tip: '簽證條件和費用常改，遞交前以澳洲內政部當天公佈為準。',
    cards, footer: '核對：2026-12-28。'
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  let start = html.indexOf('<section><h2 id="topic-0">');
  if (start < 0) start = html.indexOf('<section><h2>服務對象</h2>');
  if (start < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const css = '<style id="cd-compact-search">html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>';
  // 上級：簽證居留（2027-01-02）
  html = html.replace('<a href="/zh/services/">服務總覽</a> / 澳洲打工</nav>', '<a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/visa/#visa-applications">簽證居留</a> / 澳洲打工</nav>')
    .replace(/<a class="page-parent-link" href="\/zh\/services\/">/g, '<a class="page-parent-link" href="/zh/services/categories/visa/#visa-applications">');
  start = html.indexOf('<section><h2 id="topic-0">'); if (start < 0) start = html.indexOf('<section><h2>服務對象</h2>');
  const out = (html.slice(0, start) + intro + dir + html.slice(start)).replace('</head>', css + graybar + '</head>');
  return require('./hero-facts.cjs').heroFacts(out, require('./hero-facts.json')[a.path.replace(/\/$/, '')].map(f => ({ tab: f.tab, label: f.value, note: f.note, value: f.count })));
};
