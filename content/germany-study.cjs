// Country page: the Austria page's shared shell and native academic hero,
// with the shared directory renderer instead of long-form sections.
const {pageShell}=require('../site');
const academic=require('./academic-subpage.cjs');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>{
 const a=require('./germany-study.json');
 const hero=academic(a.name,'').split('<section class="band service-review-strip">')[0]
  .replace('<div class="service-hero-layout">','<div>')
  .replace(/<h2>[\s\S]*?<\/h2>/,'')
  .replace(/<p class="hero-sub">[\s\S]*?<\/p>/,`<p class="hero-sub">${a.hero}</p>`)
  .replace(/<div class="actions">[\s\S]*?<\/div>/,'')
  .replace(/<p>海外督導 OTC[\s\S]*?<\/p>/,'')
  .replace(/<aside[\s\S]*?<\/aside>/,'');
 const contact=`<section class="band"><h2>預約諮詢</h2><p>提供學歷、專業、語言程度、入學年份與預算，了解免費代辦是否適用；其他申請輔導依委託範圍書面報價，院校及第三方費用另付。</p><p><a class="btn btn-primary" href="https://wa.me/447947991572?text=%E5%BE%B7%E5%9C%8B%E7%95%99%E5%AD%B8%E8%AB%AE%E8%A9%A2">預約諮詢</a> <a href="mailto:office@overseasuk.com?subject=Germany%20study%20enquiry">電郵諮詢</a> · <a href="/zh/services/ai-tool-shop/">申請工具</a> · <a href="/zh/countries/">國家目錄</a></p></section>`;
 const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
 return pageShell({title:a.titleZh,path:a.path,current:'services',lang:'zh-Hant',locale:'zh',description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:hero+renderCardDirectory(a.directory)+contact}).replace('</head>',graybar+'</head>');
};
