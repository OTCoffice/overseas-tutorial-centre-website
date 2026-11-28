const {pageShell}=require('../site');
const a=require('./erasmus-mundus.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',bodyClass:'erasmus-mundus-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>Erasmus Mundus Joint Masters</h2><p class="hero-sub">跨國讀碩士，競逐全額獎學金。適合專業匹配、願意認真準備申請的本科生。</p></div></div></div></section>
${renderCardDirectory(a.directory)}
<style>
.erasmus-mundus-page .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;background:#e1e4e8;border:1px solid #c8ced6;border-radius:6px}
.erasmus-mundus-page .cd .cd-btns .cd-p,
.erasmus-mundus-page .cd .cd-btns .cd-p:visited,
.erasmus-mundus-page .cd .cd-btns .cdx-btn{flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:10px;line-height:1.5}
.erasmus-mundus-page .cd .cd-btns > * + *{border-left:1px solid #c8ced6}
.erasmus-mundus-page .cd .cd-btns .cd-p:hover,
.erasmus-mundus-page .cd .cd-btns .cdx-btn:hover{background:#d5dae0;color:#1b263d}
.erasmus-mundus-page .cd .cd-btns :focus-visible{outline:2px solid #526780;outline-offset:2px}
.erasmus-mundus-page .cd-source{font-size:12px;color:#647080}
.erasmus-mundus-page .cdx-dlg:has(.cd-source) .cdx-c{display:none}
.erasmus-mundus-page .cd-card[data-tab="service"] .cdx-btn{display:none}
.erasmus-mundus-page #related .cd-btns{display:none}
</style>`});
