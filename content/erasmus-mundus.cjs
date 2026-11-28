const {pageShell}=require('../site');
const a=require('./erasmus-mundus.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',bodyClass:'erasmus-mundus-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>Erasmus Mundus Joint Masters</h2><p class="hero-sub">跨國讀碩士，競逐全額獎學金。適合專業匹配、願意認真準備申請的本科生。</p></div></div></div></section>
${renderCardDirectory(a.directory)}
<style>
.erasmus-mundus-page .cd .cd-btns .cd-p,
.erasmus-mundus-page .cd .cd-btns .cd-p:visited,
.erasmus-mundus-page .cd .cd-btns .cdx-btn{background:#f1f2f4;color:#364152;border:1px solid #dce0e5;box-shadow:none}
.erasmus-mundus-page .cd .cd-btns .cd-p:hover,
.erasmus-mundus-page .cd .cd-btns .cdx-btn:hover{background:#e6e8ec;color:#1b263d}
.erasmus-mundus-page .cd .cd-btns :focus-visible{outline:2px solid #526780;outline-offset:2px}
</style>`});
