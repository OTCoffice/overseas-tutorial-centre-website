const {pageShell}=require('../site');
const a=require('./middle-east-masters.json');
const { renderMastersDirectory } = require('./masters-directory.cjs');
const renderCardDirectory = directory => renderMastersDirectory(require('./masters-regions.cjs')('middle-east-masters', directory));
const {graybar,apcss,apHead,rulecss}=require('./card-page-styles.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>全獎自費</h2><p class="hero-sub">沙特、阿聯、卡塔爾、埃及、約旦、摩洛哥碩士比較：全額獎學金、阿拉伯語碩士與自費選項，學費與入學要求一覽。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/study/" title="返回上級：留學申請">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="重點數字"></aside></div></div></section>
${graybar}${apcss}${rulecss}${apHead(renderCardDirectory(a.directory))}`});
