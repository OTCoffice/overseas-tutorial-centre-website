const {pageShell}=require('../site');
const frame=require('./academic-subpage.cjs');
const a=require('./hong-kong-internship.json');
const HERO_STYLE=`<style id="hki-compact">
html:root body:is(body,#otc-compact-layout) #directory .cd-search{width:220px!important;min-width:0!important;max-width:100%!important;height:30px!important;padding:4px 8px!important;font-size:12px!important;flex:0 0 auto!important}
#directory .cd-search::placeholder{font-size:12px}
html:root body:is(body,#otc-compact-layout) #directory .cd-search:focus{font-size:16px!important}
html:root body:is(body,#otc-compact-layout) :is(.services-hero .service-hero-layout .eyebrow,.services-hero .service-hero-layout h2,.services-hero .service-hero-layout .hero-sub,.services-hero .service-hero-layout .actions .btn,.services-hero .service-hero-layout #hero-facts.hf-compact :is(a,.hf-value,.hf-count,.hf-note),#directory .cd-card .cd-desc p){font-family:"Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif!important;font-size:12px!important;line-height:1.65!important;font-weight:400!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important;font-size:22px!important;line-height:1.35!important;font-weight:700!important}
@media(max-width:735px){
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions,#hero-facts.hf-compact){display:flex!important;gap:4px!important;flex-wrap:wrap!important;justify-content:flex-start!important;min-width:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions .btn,#hero-facts.hf-compact>a){box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;height:22px!important;min-height:22px!important;width:max-content!important;min-width:0!important;padding:0 4px!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{padding-left:8px!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a::before{top:5px!important;left:2px!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact .hf-note{display:none!important}
}
</style>`;
module.exports=function(){
 const wa='https://wa.me/447947991572?text='+encodeURIComponent('我想諮詢港碩實習與求職。\n本科學校與專業：\n均分：\n雅思成績：\n目標學校與入學時間：');
 const cover=a.shareImageZh+'?'+a.socialImageVersion;
 const refs=a.sources.map(([name,url])=>`<li><a href="${url}" target="_blank" rel="noopener">${name} ↗</a></li>`).join('');
 const {renderCardDirectory}=require('./card-directory.cjs');
 const st=require('./card-page-styles.cjs');
 const tabs=a.dir.tabs.map(x=>({id:x,label:x}));
 const cards=a.cards.map(c=>({tab:c[0],title:c[1],region:c[2],desc:c[3],...(c[4]||{})}));
 const dir=st.apHead(renderCardDirectory({title:a.dir.title,subtitle:a.dir.subtitle,searchPlaceholder:a.dir.search,groupTitle:'按類瀏覽',groups:a.groups,tabs,tipLabel:'先說清楚',tip:a.dir.tip,cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>'));
 const lvbar='<div class="lvf" role="group" aria-label="按層級篩選"><span>層級</span><button type="button" class="on" data-lv="">全部</button><button type="button" data-lv="ug">本科</button><button type="button" data-lv="pg">碩士</button><button type="button" data-lv="phd">博士</button></div>';
 const lvcss='<style id="ics-lv">html body .cd .ap-en{font-family:Georgia,serif;font-size:12px;color:#74333a;margin:0 0 6px}html body .cd .lv{display:grid;gap:6px}html body .cd .lv-row{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:start;padding:6px 8px;background:#f7f5ef;border-radius:5px;font-size:12.5px;line-height:1.55}html body .cd .lv-b{font-size:11px;color:#fff;background:#1b263d;border-radius:3px;text-align:center;padding:1px 0}html body .cd .lv-phd .lv-b{background:#74333a}html body .cd .lv-pg .lv-b{background:#1e6b6b}html body .cd .lv-none{background:#fbfaf7}html body .cd .lv-none .lv-b{background:#c8ced6}html body .cd .lv-none .lv-n{color:#8a8f98}html body .cd .lv-n{display:block;font-weight:600;color:#1b263d}html body .cd .lv-none .lv-n{font-weight:400}html body .cd .lv-row small{display:block;color:#5b6472;font-size:12px}html body .cd .lv-fund{display:inline-block;margin:3px 6px 0 0;font-size:11px;color:#74333a;border:1px solid #d9b8bb;border-radius:3px;padding:0 6px;text-decoration:none;background:#fff}html body .cd .lvf{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 12px;font-size:12px}html body .cd .lvf span{color:#6b6b6b}html body .cd .lvf button{border:1px solid #d9cfb4;background:#fff;border-radius:4px;padding:3px 12px;font-size:12px;cursor:pointer;color:#1b263d}html body .cd .lvf button.on{background:#74333a;border-color:#74333a;color:#fff}.cd[data-lv=ug] .cd-card:not(:has(.lv-ug)),.cd[data-lv=pg] .cd-card:not(:has(.lv-pg)),.cd[data-lv=phd] .cd-card:not(:has(.lv-phd)){display:none!important}</style>';
 const lvjs='<script>(()=>{const r=document.querySelector(".cd");if(!r)return;const n=r.querySelector(".cd-count");function c(){const cs=[...r.querySelectorAll(".cd-card")].filter(x=>getComputedStyle(x).display!=="none");if(n)n.textContent=cs.length;r.querySelectorAll(".cd-sec").forEach(h=>{const v=cs.filter(x=>x.dataset.sec===h.dataset.sec).length;h.style.display=v?"":"none";const m=h.querySelector("em");if(m)m.textContent=v+" 項"})}r.querySelectorAll(".lvf button").forEach(b=>b.onclick=()=>{r.querySelectorAll(".lvf button").forEach(y=>y.classList.remove("on"));b.classList.add("on");if(b.dataset.lv){r.dataset.lv=b.dataset.lv;const t=r.querySelector(".cd-tab[data-tab=all]");if(t)t.click()}else delete r.dataset.lv;c()});r.addEventListener("input",()=>setTimeout(c));r.querySelectorAll(".cd-tab").forEach(b=>b.addEventListener("click",()=>setTimeout(c)));r.querySelectorAll(".lv-fund").forEach(l=>l.onclick=e=>{const t=r.querySelector(".cd-tab[data-tab=all]");delete r.dataset.lv;r.querySelectorAll(".lvf button").forEach((y,i)=>y.classList.toggle("on",!i));if(t)t.click();c()})})();</script>';
 const body=`<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`+HERO_STYLE+st.rulecss+lvcss+dir+a.bodyHtml.replaceAll('AF_CONTACT',wa)+`<section><h2>官方資料</h2><p>資料核查：2026 年 12 月 23 日。院校與課程按現行官方頁整理，第三方資料已在卡上註明；申請時以目標入學年度官網為準。</p><ul>${refs}</ul><p><a href="/zh/services/">返回服務總覽</a> · <a href="/zh/services/hong-kong-taught-masters/">港碩申請</a> · <a href="/zh/services/personal-statement-support/">文書服務</a> · <a href="/zh/services/ielts-coaching/">雅思輔導</a></p></section>`;
 let content=frame(a.name,body)
  .replace('OTC · 海外督導','海外督導雙語世界')
  .replace('<h2>教育服務與雙語學習</h2>','<h2>兼職規則・住深圳算帳・法學碩士・畢業留港</h2>')
  .replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。','非本地生能做甚麼工、去哪裡找、畢業怎麼留港。')
  
  .replace('海外督導 OTC｜海圖規劃・留學諮詢','海外督導雙語世界｜招生部')
  .replace('href="https://wa.me/447947991572">立即諮詢','href="'+wa+'">聯絡招生部')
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
 return pageShell({title:a.titleZh,path:a.path,current:'zh',lang:'zh-Hant',locale:'zh',description:a.summaryZh,image:cover,imageWidth:1200,imageHeight:600,imageAlt:a.name,bodyClass:'music-page hkint-page',body:css+st.css+st.graybar+st.apcss+content});
};
