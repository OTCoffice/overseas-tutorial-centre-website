const {pageShell}=require('../site');
const a=require('./korea-exchange-service.json');
const {renderCardDirectory}=require('./card-directory.cjs');
const {graybar,apcss,apHead}=require('./card-page-styles.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>選校選課</h2><p class="hero-sub">首爾商科、傳媒旅遊、理工交換院校按科別比較；再到選課、學分認可及行前安排，按母校與接收校要求準備。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/countries/south-korea/" title="返回上級：韓國留學">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="重點數字"></aside></div></div></section>
${graybar}${apcss}${apHead(renderCardDirectory(a.directory))}`});
