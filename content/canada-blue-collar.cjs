const {pageShell}=require('../site');
const a=require('./canada-blue-collar.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>打工度假・技工證照・移民</h2><p class="hero-sub">台灣人 35 歲前可用打工度假開放工簽上工。按工種分清亞省強制與非強制證照、紅證、資格考，再看快速移民技工類與亞省提名。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/immigration-alliance/canada/" title="返回上級：加拿大">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p><a href="/zh/services/canada-carpenter/">木工專頁 →</a></p></div><aside class="service-hero-panel"></aside></div></div></section>
${renderCardDirectory(a.directory)}`});
