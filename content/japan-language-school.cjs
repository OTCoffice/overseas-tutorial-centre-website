const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./japan-language-school.json');
const W = '/zh/services/japan-language-school/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
      html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['課時考試', '美甲就業', '簽證規則', '推薦語校', '學費預算', '之後路線', '服務費用'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '日本語校', subtitle: '',
    searchPlaceholder: '搜尋 上午班、考試、美甲、學費', groupTitle: '日本語校',
    tabs, tipLabel: '薪資例子', tip: '招聘寫月薪 20 萬至 28 萬日圓，區間中點是 24 萬。若試用期底薪只有 20 萬，做預算就先用 20 萬，再扣稅費和保險。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>課程與就業</h2><p>${a.intro}</p></section>`;
  const css = `<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a"><style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + "<section class=\"cv-intro\" id=\"human-academy-short-application\"><h2>修曼短期日語：報名表與補件</h2><p>Human Academy（修曼）官網列出入學前面談、由職員通知須提交的文件、發出學費請款、分班測試及入學前說明。短期課分班測試不作錄取淘汰用途。</p><p>如果已交報名表又收到「希望者調查」等補充表，先問代理或校區：是否為該校區、入學月份及短期課所必填，哪一欄可留空、截止日、由誰收件。校方公開頁沒有逐份列明這張調查表，因此不能斷言每位短期生都必須交。不要在公開社交平台放護照、出生日期、住址等資料。</p><p>官網四週課程的授課費 ¥66,000、入學金 ¥11,000，合計 ¥77,000，教材、住宿等另計；實際以校區書面報價為準。<a href=\"https://hajl.athuman.com/short/admission/?code=110531\">修曼官方短期入學流程及費用</a>。核對：2026 年 12 月 21 日。</p></section>" + dir2 + html.slice(end))
    .replace("留學申請 · 專業陪跑", "留學申請 · 專業代辦")
    .replace("<p>海外督導 OTC｜海圖規劃・留學諮詢</p>", "")
    .replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
