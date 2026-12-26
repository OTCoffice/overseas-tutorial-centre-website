const {pageShell}=require('../site');
const {renderCardDirectory}=require('./card-directory.cjs');
const dir=require('./study-planning.json');
const graybar='<style id="cd-graybar">\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
const SHARE='/assets/social/study-planning-share-20261219.png?v=20261219';
module.exports=()=>pageShell({
  title:'留學規劃｜選校清單與申請時間線｜海外督導 OTC',description:'28fall 什麼時候列選校清單？按申請時間線、衝刺匹配保底清單、官方選校庫與站內專頁規劃留學，初評免費。',
  path:'/zh/study-planning/',current:'services',lang:'zh-Hant',locale:'zh',
  image:SHARE,imageWidth:1200,imageHeight:600,imageAlt:'留學規劃・選校清單｜海外督導 OTC',
  body:`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 留學服務</div><h1>留學規劃</h1><h2>選校清單與申請時間線</h2><p class="hero-sub">入學前約一年半開始：先出初版選校清單，有了成績和語言分再調整。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/" title="返回上級：留學服務">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="重點數字"></aside></div></div></section>
${renderCardDirectory(dir)}
<script src="/assets/cd-detail.js?v=20261226c" defer></script>`
}).replace('</head>',graybar+'</head>');
