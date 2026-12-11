const {pageShell}=require('../site');
const a=require('./japan-company-support.json');
const {renderCardDirectory}=require('./card-directory.cjs');
const {graybar,apcss,apHead,rulecss}=require('./card-page-styles.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>登記簽證</h2><p class="hero-sub">日本公司本店遷址、設立、變更登記與經營管理簽證：誰來辦、官費多少、期限多久，一頁看清。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/publishing/" title="返回上級：翻譯出版">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="重點數字"></aside></div></div></section>
${graybar}${apcss}${rulecss}${apHead(renderCardDirectory(a.directory))}`});
