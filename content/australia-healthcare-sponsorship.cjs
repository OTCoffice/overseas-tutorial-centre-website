const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-healthcare-sponsorship.json');
const W = '/zh/services/australia-healthcare-sponsorship/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/immigration-alliance/">移民聯盟</a> / ');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['照護課程', '學簽條件', '適用職業', '482擔保', '註冊評估', '轉永居', '費用預算', '醫保看病', '服務內容', '常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '課程與簽證', subtitle: '按分類或校名查詢。選「詳情」看入學條件和費用範圍，選「官方說明」查看校方或政府原文。',
    searchPlaceholder: '搜尋校名、城市、簽證', groupTitle: '擔保資料',
    tabs, tipLabel: '報名前', tip: '請確認境外生可否單獨報讀、費用適用年份及實習機構。學校實習不保證畢業後聘用或擔保。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro" id="care-courses"><h2>個人照護三級證書 · 12 校比較</h2><p>${a.intro}</p><p class="care-quick"><a href="/zh/services/australia-sponsor-employers/">養老照護僱主名錄</a><a href="#c3-jti">JTI 36 週</a><a href="#student-500">學簽與預算</a><a href="#service">服務與另付費用</a><a href="/zh/insights/australia-acila-aged-care-visa-2026/">養老照護勞工協議</a><small>2026 年 12 月 20 日核對</small></p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const localStyle = `<style id="au-care-style">
#directory,#c3-jti,#directory .cd-card{scroll-margin-top:104px}
#directory .cd-card:target{box-shadow:0 0 0 1px #ae9340;border-top-color:#ae9340}
#directory .cd-card,#directory .ap-g dd,#directory .cd-desc,.cdx-dlg .cdx-b{min-width:0;overflow-wrap:anywhere}
#directory .cd-desc{display:block!important;max-height:none!important;overflow:visible!important;-webkit-line-clamp:unset!important}
#directory .ap-g dl{grid-template-columns:auto minmax(0,1fr);gap:5px 8px}
#directory .ap-g dt{color:#505a6d}
.cdx-dlg .cdx-r{display:block;margin-right:34px;line-height:1.5;overflow-wrap:anywhere}
html body.professional-page #directory input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px!important;min-height:0!important;box-sizing:border-box!important;padding:4px 8px!important;font-size:12px!important}
html body.professional-page #directory input.cd-search:focus{font-size:16px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero h1{font:700 22px/1.25 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important}
html:root body.professional-page:is(body,#otc-compact-layout) :is(.page-hero.services-hero :is(.eyebrow,h2,p,.actions .btn,#hero-facts a,#hero-facts .hf-value,#hero-facts .hf-count,#hero-facts .hf-note),#directory .cd-desc .ap-hl){font:400 12px/21px "Tiempos Text",Tiempos,Georgia,"Times New Roman","PingFang TC","Microsoft JhengHei","Noto Sans TC",serif!important}
@media(max-width:700px){
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions,#hero-facts.service-hero-panel){display:flex!important;flex-flow:row wrap!important;gap:4px!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;min-width:0!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions a.btn,#hero-facts.service-hero-panel>a){display:inline-flex!important;flex:none!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:0!important;padding:0 5px!important;margin:0!important;white-space:nowrap!important;letter-spacing:0!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.service-hero-panel>a::before{top:50%!important;transform:translateY(-50%)!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts :is(.hf-note,.hf-more){display:none!important}
.services-hero a:focus-visible{outline:2px solid #ffda85!important;outline-offset:1px}
}
.cv-intro .care-quick{display:flex;flex-wrap:wrap;gap:7px 16px}.cv-intro .care-quick a{color:#74333a;text-underline-offset:3px}#care-courses{scroll-margin-top:98px}.professional-page .cv-intro p{font-size:14px;line-height:1.7}#directory [data-tab="照護課程"] .ap-head{flex-wrap:wrap}#directory [data-tab="照護課程"] .ap-tags{display:flex;flex-wrap:wrap;gap:4px}#directory [data-tab="照護課程"] .ap-hl{font-size:12px}#directory [data-tab="照護課程"] .ap-head .ap-uni{white-space:normal}#directory [data-tab="照護課程"] .ap-g dd{white-space:normal}#directory [data-tab="照護課程"] .ap-g dd.ap-fee{font-variant-numeric:tabular-nums}#directory .cd-search{min-width:0}</style>`;
  const S = require('./card-page-styles.cjs');
  const resetFilter = `<script>(()=>{const d=document.getElementById('directory');document.querySelectorAll('.care-quick a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{d.querySelector('.cd-search').value='';d.querySelector('.cd-tab[data-tab="all"]').click()}));})();</script>`;
  return (html.slice(0, start) + intro + dir2 + resetFilter + html.slice(end)).replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,(_,p)=>p+a.summary+'"').replace("</head>", css + graybar + S.apcss + S.rulecss + localStyle + "</head>");
};

const __inner = module.exports;
const VERDICT = {};
module.exports = (...x) => { const R = require('./rule-card.cjs'); return R.richify(__inner(...x), { verdict: VERDICT }).replace('</head>', R.css + '</head>'); };
