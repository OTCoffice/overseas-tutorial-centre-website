const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./japanese-tutoring.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  const groups = [
    { id: 'lesson', label: '學習需求', desc: '一對一，按目標配老師', heroNote: '起步、會話、升學、職場' },
    { id: 'exam', label: '能力考試', desc: '日本語能力試驗', heroNote: 'N5 到 N1' },
    { id: 'join', label: '教培招募', desc: '老師與實習生登記', heroNote: '儲備人才' }
  ];
  const tabs = groups.map(g => ({ id: g.label, label: g.label }));
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '日語目錄', subtitle: '學習需求、能力考試和老師招募；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 會話、N2、招募', groupTitle: '需求與招募',
    tabs, groups, tipLabel: '先說清楚', tip: '配對視老師時間而定；配到合適人選才聯絡。',
    cards, footer: '考試日期、考點和報名辦法以官方公佈為準。'
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  let start = html.indexOf('<section><h2 id="topic-0">');
  if (start < 0) start = html.indexOf('<section><h2>服務對象</h2>');
  if (start < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const css = '<style id="cd-compact-search">html body .cd input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px;padding:4px 8px!important;font-size:12px!important;margin-left:auto}html body .cd input.cd-search:focus{font-size:16px!important}@media(max-width:700px){html body .cd input.cd-search{margin-left:0;flex:0 0 auto!important}}</style>';
  const out = (html.slice(0, start) + intro + dir + html.slice(start)).replace('</head>', css + graybar + '</head>');
  return require('./hero-facts.cjs').heroFacts(out, require('./hero-facts.json')[a.path.replace(/\/$/, '')].map(f => ({ tab: f.tab, label: f.value, note: f.note, value: f.count })));
};
