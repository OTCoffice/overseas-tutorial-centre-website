const fs=require('fs');
const {pageShell}=require('../site');
module.exports=()=>{
const body=fs.readFileSync(require.resolve('./confidentiality.html'),'utf8');
const layout=require('./academic-subpage.cjs')('資料保密',body).replace('教育服務與雙語學習','客戶資料保密承諾').replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。','付款前下載閱讀，填妥簽名後回傳，雙方各執一份。');
const css=`<style id="cf-css">
html:root body:is(body,#otc-compact-layout) .consolidated-page{max-width:1080px;margin:auto;padding:26px 24px 46px;line-height:1.8}
html:root body:is(body,#otc-compact-layout) .consolidated-page h2{font-size:18px!important;font-weight:700!important;color:#1b263d;margin:30px 0 4px;padding:0}
html:root body:is(body,#otc-compact-layout) .consolidated-page h2::after{content:"";display:block;width:36px;height:1px;background:#ae9340;margin-top:6px}
html:root body:is(body,#otc-compact-layout) .cf-intro{font-size:15px!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .cf-dl{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:14px 0 6px;padding:12px 14px;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:6px}
html:root body:is(body,#otc-compact-layout) .cf-btn{display:inline-block;background:#74333a;color:#fff!important;font-weight:700;font-size:13px!important;padding:7px 16px;border-radius:5px;text-decoration:none}
html:root body:is(body,#otc-compact-layout) .cf-btn:hover{background:#5d2830}
html:root body:is(body,#otc-compact-layout) .cf-dl span{font-size:12px!important;color:#5b6472}
html:root body:is(body,#otc-compact-layout) .cf-steps{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
html:root body:is(body,#otc-compact-layout) .cf-steps li{background:#fbf9f4;border:1px solid #dfe3e8;border-radius:6px;padding:10px 11px;margin:0}
html:root body:is(body,#otc-compact-layout) .cf-steps b{display:inline-block;background:#1b263d;color:#fff;font-size:11px!important;padding:1px 6px;border-bottom:2px solid #ae9340;margin-right:6px}
html:root body:is(body,#otc-compact-layout) .cf-steps strong{font-size:13px!important;color:#74333a}
html:root body:is(body,#otc-compact-layout) .cf-steps p{font-size:12px!important;line-height:1.6;color:#5b6472;margin:6px 0 0}
html:root body:is(body,#otc-compact-layout) .cf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
html:root body:is(body,#otc-compact-layout) .cf-grid>div{background:#fff;border:1px solid #dfe3e8;border-left:2px solid #ae9340;border-radius:5px;padding:9px 12px}
html:root body:is(body,#otc-compact-layout) .cf-grid b{color:#74333a;font-family:Georgia,serif;font-size:13px!important;margin-right:6px}
html:root body:is(body,#otc-compact-layout) .cf-grid strong{font-size:13px!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .cf-grid p{font-size:12.5px!important;line-height:1.65;color:#364152;margin:4px 0 2px}
html:root body:is(body,#otc-compact-layout) .cf-grid em{display:block;font-family:Georgia,serif;font-style:normal;font-size:11px!important;color:#74333a}
html:root body:is(body,#otc-compact-layout) .cf-src{font-size:11px!important;color:#7a6552;margin-top:8px}
html:root body:is(body,#otc-compact-layout) .cf-faq{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
html:root body:is(body,#otc-compact-layout) .cf-faq>div{background:#f9f6ee;border:1px solid #e4dcc8;border-radius:5px;padding:10px 12px}
html:root body:is(body,#otc-compact-layout) .cf-faq strong{font-size:13px!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .cf-faq p{font-size:12px!important;color:#5b6472;margin:4px 0 0;line-height:1.6}
@media(max-width:900px){html:root body:is(body,#otc-compact-layout) .cf-steps{grid-template-columns:repeat(2,minmax(0,1fr))}html:root body:is(body,#otc-compact-layout) .cf-faq{grid-template-columns:1fr}}
@media(max-width:600px){html:root body:is(body,#otc-compact-layout) .cf-grid,html:root body:is(body,#otc-compact-layout) .cf-steps{grid-template-columns:1fr}html:root body:is(body,#otc-compact-layout) .consolidated-page{padding:20px 14px 36px}}
</style>`;
return pageShell({title:'客戶資料保密承諾｜海外督導 OTC',path:'/zh/confidentiality/',lang:'zh-Hant',locale:'zh',current:'services',
description:'OTC 客戶資料保密承諾：資料只用於所委託服務，不對外披露、不作宣傳；付款前下載中英文 PDF，填妥簽名後回傳。',
image:'/assets/social/confidentiality-share-20261207.png',imageWidth:1200,imageHeight:600,imageAlt:'海外督導 OTC 客戶資料保密承諾',
body:css+layout});};
