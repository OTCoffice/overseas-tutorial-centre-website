const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-cert3-care.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/australia-vet-tafe-pathways/">職業教育</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/australia-vet-tafe-pathways/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['選院校', '辦入學', '讀之後'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const big = a.cards.map(c => C(c[0], c[1], c[2], c[3], { group: 'go', ...(c[4] || {}) }));
  const cards = [...big.filter(c => c.tab === '選院校'), ...a.minis.map(m => m.group === 'qld' ? { ...m, group: 'qldx' } : m), ...big.filter(c => c.tab !== '選院校')];
  const dir = renderCardDirectory({
    title: '院校與出路', subtitle: '按州看院校，或搜尋校名。', groups: [{id:'mel',label:'重點維州',desc:'墨爾本',anchor:'mel'},{id:'syd',label:'重點新州',desc:'雪梨',anchor:'syd'},{id:'adl',label:'重點南澳',desc:'阿德雷德',anchor:'adl'},{id:'qld',label:'重點昆州',desc:'黃金海岸',anchor:'qld'},{id:'nsw',label:'新州',desc:'NSW',anchor:'nsw'},{id:'vic',label:'維州',desc:'VIC',anchor:'vic'},{id:'qldx',label:'昆州',desc:'QLD',anchor:'qldx'},{id:'wa',label:'西澳',desc:'WA',anchor:'wa'},{id:'sa',label:'南澳',desc:'SA',anchor:'sa'},{id:'tas',label:'塔州',desc:'TAS',anchor:'tas'},{id:'act',label:'首都',desc:'ACT',anchor:'act'},{id:'nt',label:'北領地',desc:'NT',anchor:'nt'},{id:'go',label:'辦理',desc:'入學與出路',anchor:'go'}],
    searchPlaceholder: '搜尋 校名、城市', groupTitle: '院校與出路',
    tabs, tipLabel: '先說清楚', tip: '直讀學簽一般要雅思 6.0，比部分學校門檻高；讀完不保證聘用、擔保或永居。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');

  const F = (n, t, k, x) => `<li><i>${n}</i><b>${t}</b><strong>${k}</strong><span>${x}</span></li>`;
  const flow = `<section class="v407" id="flow"><style>html body .v407{max-width:1120px;margin:0 auto;padding:4px 20px}html body .v407 h2{font-size:18px;margin:14px 0 8px}html body .v407 ol{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;list-style:none;padding:0;margin:0}html body .v407 li{border:1px solid #e4dcc8;background:#fbf9f4;border-radius:6px;padding:10px;font-size:12px;line-height:1.6;display:flex;flex-direction:column;gap:3px}html body .v407 li i{align-self:flex-start;background:#1b263d;color:#fff;font-style:normal;font-size:11px;padding:0 6px;border-bottom:2px solid #ae9340}html body .v407 li strong{color:#74333a;font-size:14px}@media(max-width:900px){html body .v407 ol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){html body .v407 ol{grid-template-columns:1fr}}</style>
<h2>辦理流程</h2><ol>${F('01','選校','核對代碼','CHC33021、CRICOS 編號、境外招生和實習安排。')}${F('02','申請','拿 CoE','交學歷和英文，簽回錄取文件並繳費。')}${F('03','學簽','500 簽證','真實就學、英文、資金、健康和保險。')}${F('04','讀書實習','至少 120 小時','實習前辦警察查核等手續。')}</ol>
<h2>費用</h2><ol>${F('01','整期學費','A$6,500–8,500','按各校卡上公開價。')}${F('02','學簽費','A$2,500 起','以遞交時官方收費為準。')}${F('03','學生醫保','另付','按就讀時長購買 OSHC。')}${F('04','生活','另備','住宿、交通、體檢、機票和財力證明。')}</ol><p style="font-size:12px;margin:8px 0 0">代辦費：評估報價，開始前書面列明內容和時間。不收擔保費。</p></section>`;
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + flow + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
