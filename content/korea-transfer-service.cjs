const {pageShell}=require('../site');
const a=require('./korea-transfer-service.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>{const cover=a.shareImageZh+'?'+a.socialImageVersion;return pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:cover,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>學士編入</h2><p class="hero-sub">按已讀學期與學分判斷可插年級，規劃語學堂與 TOPIK，比較插班與直接讀碩，再按當期簡章申請。</p></div></div></div></section>
${renderCardDirectory(a.directory)}`});};
