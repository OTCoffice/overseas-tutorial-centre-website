const {pageShell}=require('../site');
const frame=require('./academic-subpage.cjs');
const a=require('./uk-top-up.json');
module.exports=function(){
 const wa='https://wa.me/447947991572?text='+encodeURIComponent('你好，我想諮詢英國插班。\n國內學校與項目（如 3+1、專科）：\n目前年級與專業：\n雅思成績：\n目標入學時間：');
 const cover=a.shareImageZh+'?'+a.socialImageVersion;
 const refs=a.sources.map(([name,url])=>`<li><a href="${url}" target="_blank" rel="noopener">${name} ↗</a></li>`).join('');
 const {renderCardDirectory}=require('./card-directory.cjs');
 const st=require('./card-page-styles.cjs');
 const tabs=a.dir.tabs.map(x=>({id:x,label:x}));
 const cards=a.cards.map(c=>({tab:c[0],title:c[1],region:c[2],desc:c[3],...(c[4]||{})}));
 const dir=st.apHead(renderCardDirectory({title:a.dir.title,subtitle:a.dir.subtitle,searchPlaceholder:a.dir.search,groupTitle:'按類瀏覽',groups:a.groups,tabs,tipLabel:'先說清楚',tip:a.dir.tip,cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>'));
 const body=`<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`+dir+a.bodyHtml.replaceAll('AF_CONTACT',wa)+`<section><h2>官方資料</h2><p>資料核查：2026 年 12 月 6 日。院校與課程按現行官方頁整理，第三方資料已在卡上註明；申請時以目標入學年度官網為準。</p><ul>${refs}</ul><p><a href="/zh/services/uk-engineering-top-up/">工程升本</a> · <a href="/zh/subject-planning/accounting-finance/">會計金融</a> · <a href="/zh/services/diploma-to-degree-abroad/">專科出國</a> · <a href="/zh/services/btec-hnd-progression/">BTEC HND 銜接</a> · <a href="/zh/services/australia-top-up/">澳洲升本</a></p></section>`;
 let content=frame(a.name,body)
  .replace('OTC · 海外督導','海外督導雙語世界')
  .replace('<h2>教育服務與雙語學習</h2>','<h2>Top-up・大二或最後一年入學・一到兩年拿英國學士</h2>')
  .replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。','QS 前 200 基本沒有插班；先看學分能不能對接，再按專業選雅思 6.0 能讀的院校。')
  
  .replace('海外督導 OTC｜海圖規劃・留學諮詢','海外督導雙語世界｜招生部')
  .replace('href="https://wa.me/447947991572">立即諮詢','href="'+wa+'">立即諮詢')
  .replace(/<section class="band service-review-strip">[\s\S]*?<\/section>/,'');
 const css=`<style>
 .music-page .consolidated-page{max-width:1100px;margin:auto;padding:8px 28px 36px;font-size:16px;line-height:1.85;color:#283c4a}
 .music-page .services-hero h1{font-size:clamp(2rem,4vw,3rem);line-height:1.3}.music-page .services-hero h2{font-size:1.25rem;line-height:1.6}
 .music-page .services-hero .hero-sub{font-size:16px!important;line-height:1.8!important}.music-page .services-hero .eyebrow{font-size:13px!important}.music-page .service-hero-layout>div>p:last-child{font-size:16px!important}.music-page .service-hero-panel a::before,.music-page .service-review-strip a::before{display:none}.music-page .service-review-strip a{padding-left:20px!important}
 .music-page .service-hero-panel a{min-height:80px;padding:18px!important}.music-page .service-hero-panel strong{font-size:18px}
 .music-page .consolidated-page>section{padding:20px 0;border-bottom:1px solid #d8d6cc}.music-page h2[id]{scroll-margin-top:130px}
 .music-page .consolidated-page h2{font-size:24px;border-top:3px solid #173649;padding-top:15px;color:#173649;margin:12px 0 20px}
 .music-page .consolidated-page h3{font-size:19px;line-height:1.6;color:#173649;margin:16px 0 8px}.music-page p{margin:10px 0 16px}
 .music-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}.music-columns>div{min-width:0}
 .music-table{overflow-x:auto;margin:22px 0;border:1px solid #d8d6cc}.music-table table{width:100%;min-width:640px;border-collapse:collapse;font-size:15px}
 .music-table th,.music-table td{padding:15px;text-align:left;vertical-align:top;border-bottom:1px solid #d8d6cc}.music-table thead{background:#173649;color:#fffaf0}.music-table tbody th{width:155px;color:#173649;background:#f1f3f2}.music-table tr:last-child>*{border-bottom:0}
 .music-example{padding:8px 22px 18px;margin:20px 0;border-left:4px solid #b88a2d;background:#f8f4eb}.music-example:nth-of-type(2){border-color:#467b74}.music-example:nth-of-type(3){border-color:#758aa6}
 .music-timeline{padding-left:25px}.music-timeline li{padding:0 0 8px 8px}.music-timeline li::marker{color:#947125;font-weight:bold}.music-page li{margin:8px 0}
 .music-page .consolidated-page a{color:#174f68;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}.music-page .consolidated-page .btn{color:#fff;text-decoration:none}.music-page .consolidated-page .btn-secondary{color:#173649}
 .music-page figure{max-width:600px;margin:28px 0 8px}.music-page figure img{display:block;width:100%;height:auto}.music-page figcaption{font-size:13px;color:#526374;margin-top:8px}
 @media(max-width:700px){.music-columns{grid-template-columns:1fr;gap:0}.music-page .consolidated-page{padding:8px 18px 28px}.music-page .consolidated-page h2{font-size:22px}.music-page .service-hero-panel,.music-page .service-review-strip{grid-template-columns:repeat(2,minmax(0,1fr))}.music-page .service-hero-panel a{min-height:88px;padding:14px!important}.music-page .service-hero-panel strong{font-size:16px}.music-example{padding:4px 16px 16px}.music-page .actions{flex-wrap:wrap}}
 </style>`;
 return pageShell({title:a.titleZh,path:a.path,current:'zh',lang:'zh-Hant',locale:'zh',description:a.summaryZh,image:cover,imageWidth:1200,imageHeight:600,imageAlt:a.name,bodyClass:'music-page uktu-page',body:css+st.css+st.graybar+st.apcss+content});
};
