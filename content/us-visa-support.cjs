const {pageShell}=require('../site');
const a=require('./us-visa-support.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>類別材料</h2><p class="hero-sub">依赴美活動查類別、備材料，了解預約面試、續簽補件與入境安排。</p></div></div></div></section>
<section class="cd" id="taipei-interview-wait"><div class="cd-head"><h2>台北美簽面試排期與出發日</h2></div><p>若在台北申請 B1/B2 旅遊商務簽證，美國國務院 2026 年 12 月 21 日查閱的等候表顯示下一個可預約面試約 1.5 個月；F/M/J 學生交流類約 1 個月。這是公開估計，不是即時可選日期或出簽時間，實際以預約系統為準。</p><p>趕 2027 年 1 月底出發，先確認簽證類型及面試地點，預約後可留意更早空位並依系統規則改期。面試後仍可能需行政審查及護照送還，不能將面試日視為可取件日。切勿因預計日期而買不可退機票。<a href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html">美國國務院等候表</a>｜<a href="https://www.ait.org.tw/visas/">AIT 台灣簽證及官方預約入口</a>。</p></section>
${renderCardDirectory(a.directory)}`});
