// 面試輔導總頁
const {pageShell}=require('../site');
const frame=require('./academic-subpage.cjs');
const {renderCardDirectory}=require('./card-directory.cjs');
const st=require('./card-page-styles.cjs');
const uk=require('fs').readFileSync(__dirname+'/uk-veterinary.cjs','utf8');
const lvcss=uk.match(/<style id="ics-lv">.*?<\/style>/)[0];
const css=uk.match(/const css=`(<style>[\s\S]*?<\/style>)`;/)[1];
module.exports=()=>{
 const a=require('./interview-coaching.json');
 const wa='https://wa.me/447947991572?text='+encodeURIComponent(`我想諮詢面試輔導。\n目前學歷及成績：\n雅思：\n目標學校及入學年份：`);
 const dir=renderCardDirectory({title:a.dir.title,subtitle:a.dir.subtitle,searchPlaceholder:a.dir.search,groupTitle:'按類瀏覽',groups:a.groups,tabs:a.dir.tabs.map(x=>({id:x[0],label:x[1]})),tipLabel:'先說清楚',tip:a.dir.tip,cards:a.cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
 const body=`<section class="cv-intro"><h2>選擇面試</h2><p>${a.intro}</p></section>`+lvcss+dir;
 const content=frame(a.name,body)
  .replace('OTC · 海外督導','海外督導雙語世界')
  .replace('<h2>教育服務與雙語學習</h2>',`<h2>${a.heading}</h2>`)
  .replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。',a.summaryZh)
  .replace('海外督導 OTC｜海圖規劃・留學諮詢','海外督導雙語世界｜招生部')
  .replace('href="https://wa.me/447947991572">立即諮詢','href="'+wa+'">立即諮詢')
  .replace(/<section class="band service-review-strip">[\s\S]*?<\/section>/,'');
 return pageShell({title:a.titleZh,path:a.path,current:'zh',lang:'zh-Hant',locale:'zh',description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.name,bodyClass:'music-page ics-page',body:css+st.css+st.graybar+st.apcss+content});
};
