const { renderCardDirectory } = require('./card-directory.cjs');
const { apcss, rulecss } = require('./card-page-styles.cjs');
const a = require('./ielts-coaching.json');
const W = '/zh/services/ielts-coaching/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['課程項目', '考試類型', '分數要求', '報名費用', '備考資源', '備考時程', '委託費用', '常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '課程目錄', subtitle: '考試類型、分數要求、報名費用與備考資源；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 寫作、口語、UKVI', groupTitle: '課程與資料',
    tabs, tipLabel: '先說清楚', tip: 'OTC 不保證考試分數；不代考、不提供洩題或押題保證。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = a.intro;
  const practice = a.practice.join("\n");
  const compact = `<style id="ielts-compact">
html:root body.professional-page:has(#study-plan){--ielts-text:400 12px/1.65 "Noto Sans CJK TC","Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero:has(#hero-facts) .service-hero-layout :is(.eyebrow,h2,p,.actions a.btn,#hero-facts .otc-caption,#hero-facts a,#hero-facts a .hf-value,#hero-facts a .hf-count,#hero-facts .hf-note),
html:root body.professional-page:is(body,#otc-compact-layout) #directory .cd-card :is(.cd-desc,.cd-desc>p),
html:root body.professional-page:is(body,#otc-compact-layout) .consolidated-page :is(.ielts-practice,.ielts-practice p,.ielts-practice li,.ielts-links,.cd-tab){font:var(--ielts-text)!important;letter-spacing:normal!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero:has(#hero-facts) .service-hero-layout h1{font:700 22px/1.36 "Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions{display:flex!important;flex-flow:row wrap!important;gap:4px!important;align-items:center!important;justify-content:flex-start!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero :is(.actions .btn,#hero-facts a):focus-visible{outline:2px solid #f5ce76!important;outline-offset:2px!important}
html:root body.professional-page .consolidated-page .ielts-links{display:flex;flex-wrap:wrap;gap:5px 16px;margin:8px 0;color:#19394d}
html:root body.professional-page .consolidated-page .ielts-practice{padding:14px 0;max-width:78em;overflow-wrap:anywhere;scroll-margin-top:105px}
html:root body.professional-page .consolidated-page .ielts-practice h2{font-size:17px;margin:0 0 8px;padding:0;border:0}
html:root body.professional-page .ielts-practice h3{font-size:14px;line-height:1.5;color:#713335;margin:12px 0 4px}
html:root body.professional-page .ielts-practice p,html:root body.professional-page .ielts-practice ul{margin:4px 0 8px}
html:root body.professional-page .ielts-practice ul{padding-left:18px}
html:root body.professional-page .ielts-practice li{padding:2px 0}
html:root body.professional-page .ielts-practice .ielts-source{color:#4a5d6d;padding-top:6px}
html:root body.professional-page :is(.ielts-practice,.ielts-links) a{color:#164b73;text-decoration:underline;text-underline-offset:3px}
html:root body.professional-page:is(body,#otc-compact-layout) #directory .cd-search{width:220px!important;max-width:100%!important;height:30px!important;min-height:0!important;min-width:0!important;padding:4px 8px!important;font-size:12px!important;box-sizing:border-box!important;flex:0 1 220px!important}
@media(max-width:735px){
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero:has(#hero-facts) .band .service-hero-layout{grid-template-columns:minmax(0,1fr)!important;gap:8px!important}
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero:has(#hero-facts) .band .service-hero-layout :is(.actions a.btn,#hero-facts.hf-compact a[data-cd-tab]),
html:root:root body.professional-page:is(body,#otc-compact-layout) #directory .cd-bar button.cd-tab{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;flex-direction:row!important;min-width:0!important;width:max-content!important;max-width:100%!important;min-height:22px!important;height:22px!important;max-height:22px!important;padding:0 5px!important;white-space:nowrap!important;margin:0!important}
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact:not([data-taxonomy]){display:flex!important;flex-wrap:wrap!important;gap:4px!important}
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a[data-cd-tab]{padding-left:8px!important}
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a::before{top:5px!important;left:2px!important}
html:root:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts .hf-note{display:none!important}
html:root body.professional-page:is(body,#otc-compact-layout) #directory .cd-search:focus{font-size:16px!important}
}
</style>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  return (html.slice(0, start) + intro + dir + practice + html.slice(end))
    .replace("留學申請 · 專業陪跑", "留學申請 · 專業代辦")
    .replace("</head>", css + graybar + apcss + rulecss + compact + "</head>");
};
