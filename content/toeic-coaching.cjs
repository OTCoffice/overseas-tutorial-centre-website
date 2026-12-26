const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./toeic-coaching.json');
const W = '/zh/services/toeic-coaching/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['路線總覽', '考試結構', '分數證書', '韓國考場', '聽力衝分', '閱讀衝分', '書單資源', '備考計劃', '服務內容', '常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '衝分路線', subtitle: '考試結構、證書分數、聽力閱讀做法、書單與計劃；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 二技、托福、金證', groupTitle: '衝分路線',
    tabs, tipLabel: '選考', tip: '申請二技或轉學考，先看校系怎麼採計英檢，再決定要不要重考。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>多益聽力與閱讀</h2><p>${a.intro}</p><p><a href="#tw-admission" id="tw-jump">二技與轉學考選考建議、2027 年多益查分日</a></p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  const marker = '<article class="cd-card" data-tab="分數證書" data-sec="tw" id="tw-choice">';
  if (!dir2.includes(marker)) throw Error('Missing TOEIC admission card');
  const directory = dir2.replace(marker, '<div class="cd-sec" id="tw-admission" data-sec="tw" role="heading" aria-level="3"><strong>二技與轉學考｜多益金證或托福 90–95？</strong><span>先看新成績能否加分。115 學年度校例供參考，116 學年度請查當屆簡章。</span><em>3 項</em></div>' + marker);
  const jump = `<script>(()=>{const jump=document.getElementById('tw-jump'),d=document.getElementById('directory');if(jump&&d)jump.addEventListener('click',()=>{d.querySelector('.cd-search').value='';d.querySelector('.cd-tab[data-tab="分數證書"]').click()})})();</script>`;
  const local = `<style id="toeic-admission">
#tw-admission{scroll-margin-top:100px}
html:root body:is(body,#otc-compact-layout) .cd #tw-admission[style*="display: none"]{display:none!important}
#directory .cd-search{min-width:0!important;box-sizing:border-box}
#directory .cd-card[data-sec="tw"]{border-top-width:1px;min-width:0}
#directory .cd-card[data-sec="tw"] .ap-hl{line-height:1.65}
#directory .cd-card[data-sec="tw"] .ap-head{flex-wrap:wrap}
@media(max-width:700px){
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.btn,#hero-facts .hf-value,#hero-facts .hf-count),html:root body:is(body,#otc-compact-layout) #directory .cd-card .ap-hl{font-family:inherit!important;font-weight:400!important;font-size:12px!important;line-height:1.65!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif CJK TC","Noto Serif TC",serif!important;font-weight:700!important;font-size:22px!important}
html:root body:is(body,#otc-compact-layout) .services-hero .actions,html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{display:flex!important;gap:4px!important;flex-wrap:wrap!important}
html:root body:is(body,#otc-compact-layout) .services-hero .actions a.btn,html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:0!important;box-sizing:border-box!important;flex:none!important;margin:0!important;padding:0 4px!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{padding-left:9px!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a::before{top:5px!important;left:3px!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact :is(.hf-note,.hf-more){display:none!important}
.services-hero a:focus-visible{outline:2px solid #d7ad55;outline-offset:1px}
}
</style>`;
  return (html.slice(0, start) + intro + directory + jump + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + local + "</head>").replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
