const {pageShell}=require('../site');
const a=require('./korea-masters-service.json');
const { renderMastersDirectory } = require('./masters-directory.cjs');
module.exports=()=>{const cover=a.shareImageZh+'?'+a.socialImageVersion;return pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:cover,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>選校申請</h2><p class="hero-sub">按專業、授課語言與預算比較課程，安排材料、研究計畫及面試。</p></div></div></div></section>
<style id="korea-masters-compact">
html:root body:is(body,#otc-compact-layout) :is(.otc-auto-hero,.cd#directory){--kr-size:12px;--kr-leading:1.6}
html:root body:is(body,#otc-compact-layout) :is(.otc-auto-hero .oah-main,.otc-auto-hero #hero-facts,.cd#directory .cd-card) :is(.oah-kicker,.oah-sub,.oah-desc,.oah-links,.oah-links a,.oah-btn,.hf-value,.hf-count,.hf-note,.cd-desc,.cd-desc p){font-family:inherit!important;font-weight:400!important;font-size:var(--kr-size)!important;line-height:var(--kr-leading)!important}
html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-main h1{font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important;font-weight:700!important}
html:root body:is(body,#otc-compact-layout) .cd#directory input.cd-search{min-width:0!important;width:220px!important;max-width:100%!important;height:30px!important;min-height:30px!important;box-sizing:border-box!important;padding:4px 8px!important;font-size:12px!important}
html:root body:is(body,#otc-compact-layout) .cd#directory input.cd-search::placeholder{font-size:12px!important}
html:root body:is(body,#otc-compact-layout) .cd#directory .cd-card[data-sec="sky"] .cd-desc p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;min-height:6.4em}
html:root body:is(body,#otc-compact-layout) .cd#directory .cd-card[data-sec="sky"]:target{outline:2px solid #ae9340;outline-offset:2px}
html:root body:is(body,#otc-compact-layout) .otc-auto-hero a:focus-visible{outline:2px solid #f9d87d!important;outline-offset:2px!important}
@media(max-width:700px){
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-in.has-facts{padding:14px 12px!important;gap:8px!important;grid-template-columns:minmax(0,1fr)!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-main h1{font-size:22px!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-main :is(.oah-kicker,.oah-sub,.oah-desc,.oah-links){margin:2px 0!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-actions,html:root body:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts.hf-compact{display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;gap:4px!important;margin:4px 0!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero .oah-actions a.oah-btn,html:root body:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts.hf-compact>a{display:inline-flex!important;flex:0 0 auto!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:22px!important;padding:0 5px!important;white-space:nowrap!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts.hf-compact>a::before{top:5px!important}
 html:root body:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts.hf-compact .hf-note{display:none!important}
 html:root body:is(body,#otc-compact-layout) .cd#directory input.cd-search:focus{font-size:16px!important}
}
</style>
<style id="cd-graybar">html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}</style>${renderMastersDirectory(a.directory)}`}).replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');};
