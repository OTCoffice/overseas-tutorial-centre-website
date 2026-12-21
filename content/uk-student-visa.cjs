const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./uk-student-visa.json');
const W = '/zh/services/uk-student-visa/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a).replaceAll('專業陪跑','專業代辦');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['官方費用', '資金證明', '申請材料', '遞簽流程', '入境之後', '諮詢服務'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '學簽要點', subtitle: '英國學生簽證費用、資金證明、材料、遞簽流程及入境後安排；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 CAS、28 天、TB', groupTitle: '要點與資料',
    tabs, tipLabel: '先說清楚', tip: '金額按 2026 年 11 月 30 日起遞交的申請；政策會調整，以 GOV.UK 為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = a.intro;
  const ukStyle = `<style id="uk-visa-layout">
html:root body.professional-page:has(#cas-wait){--uk-copy:12px;--uk-line:1.65}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero :is(.eyebrow,h2,p,.actions a,#hero-facts a,#hero-facts span,#hero-facts strong),
html:root body:is(body,#otc-compact-layout):has(#cas-wait) :is(#directory .cd-desc,#directory .cd-bar .cd-tab,#cas-wait li,#cas-wait p){
  font-family:inherit!important;font-size:var(--uk-copy)!important;line-height:var(--uk-line)!important;font-weight:400!important;letter-spacing:normal!important
}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .service-hero-layout h1{font-family:"Noto Serif CJK TC","Noto Serif TC",serif!important;font-weight:700!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #hero-facts.hf-compact>a{justify-content:center!important;align-items:flex-start!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero #hero-facts .hf-count{white-space:nowrap}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #directory .cd-search{box-sizing:border-box;width:220px!important;min-width:0!important;max-width:100%!important;height:30px!important;padding:4px 8px!important;font-size:12px!important}
#cas-wait{padding:12px 0;scroll-margin-top:100px}
.professional-page .consolidated-page #cas-wait h2{font-size:16px;border:0;padding:0;margin:0 0 6px}
#cas-wait ol{margin:6px 0;padding-left:1.55em}
#cas-wait li{padding-bottom:4px}
#cas-wait li::marker{color:#74333a;font-weight:700}
#cas-wait p{margin:6px 0}
#cas-wait .uk-checks{background:#f9f6ee;border-left:2px solid #ae9340;padding:6px 10px}
#directory :is(#cas,#when){scroll-margin-top:100px}
@media(max-width:700px){
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .service-hero-layout{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:10px!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .service-hero-layout h1{font-size:22px!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .actions,
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #hero-facts.hf-compact,
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #directory .cd-bar{display:flex!important;flex-flow:row wrap!important;align-items:center!important;justify-content:flex-start!important;gap:4px!important;width:auto!important;min-width:0!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .service-hero-layout .actions{flex-wrap:nowrap!important;margin-top:8px!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero .actions a.btn,
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero #hero-facts.hf-compact>a,
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #directory .cd-bar .cd-tab{display:inline-flex!important;box-sizing:border-box!important;flex:0 0 auto!important;flex-direction:row!important;width:max-content!important;min-width:0!important;min-height:0!important;height:22px!important;max-height:22px!important;margin:0!important;padding:0 4px!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero #hero-facts.hf-compact>a{padding:0 3px 0 6px!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero #hero-facts.hf-compact>a::before{top:calc(50% - 5.5px)!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) .services-hero #hero-facts.hf-compact>a .hf-note{display:none!important}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #directory .cd-search{margin-left:0}
html:root body:is(body,#otc-compact-layout):has(#cas-wait) #directory .cd-search:focus{font-size:16px!important}
}
</style>`;
  const ukLinks = `<script>(()=>{const d=document.getElementById('directory');if(!d)return;const q=d.querySelector('.cd-search');function show(){const card=document.getElementById(location.hash.slice(1));if(!card||!d.contains(card)||!card.matches('.cd-card'))return;if(card.style.display==='none'){q.value='';d.querySelector('[data-tab="all"]').click()}card.scrollIntoView({block:'start'})}window.addEventListener('hashchange',show);document.addEventListener('click',e=>{if(e.target.closest('#hero-facts [data-cd-tab],#directory .cd-tab[data-tab="all"]'))q.value=''},true)})();</script>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}.cd .cd-facts{list-style:none;padding:0;margin:6px 0 0;font-size:12px;line-height:1.7}.cd .cd-facts b{color:#5d665f;font-weight:600;margin-right:6px}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span>(?:<span class="cd-badge">[^<]*<\/span>)?<\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + ukStyle + S.apcss + S.rulecss + "</head>").replace("</body>",ukLinks + "</body>");
};

const __inner = module.exports;
const VERDICT = {};
module.exports = (...x) => { const R = require('./rule-card.cjs'); return R.richify(__inner(...x), { verdict: VERDICT }).replace('</head>', R.css + '</head>'); };
