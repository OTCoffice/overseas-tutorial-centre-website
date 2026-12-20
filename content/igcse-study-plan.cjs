const {pageShell}=require('../site');
const {heroFacts}=require('./hero-facts.cjs');
const {renderCardDirectory}=require('./card-directory.cjs');
const {css,graybar}=require('./card-page-styles.cjs');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const links=list=>list.map(([name,href])=>`<a href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}</a>`).join('　');
const style=`<style>
.gr-main{max-width:1120px;margin:0 auto;padding:14px 18px 32px;color:#142b41;overflow-wrap:anywhere}
.gr-main #directory{padding:0 0 12px;scroll-margin-top:90px}
.gr-main .gr-block{padding:15px 18px;border:1px solid #ddd6c3;border-radius:10px;background:#fff;scroll-margin-top:95px;font-size:14px;line-height:1.7}
.gr-main .gr-block h2{margin:0 0 6px;color:#183148;font-size:18px;line-height:1.4}
.gr-main .gr-block h3{margin:12px 0 4px;font-size:15px;color:#74333a}
.gr-main .gr-block p{margin:4px 0 0}
.gr-main .gr-block a{color:#74333a;text-decoration:underline;text-underline-offset:3px}
.gr-main .gr-intro{background:#f9f6ee;border-left:4px solid #ae9340;padding:11px 14px}
.gr-main .gr-intro p{margin:0}
.gr-main .gr-split{display:grid;gap:14px;grid-template-columns:repeat(3,minmax(0,1fr));margin:12px 0}
.gr-main .gr-block :focus-visible{outline:2px solid #74333a;outline-offset:2px}
.gr-main .gr-links{padding:10px 0 0;border-top:1px solid #e4ddcb;margin-top:14px!important}
.gr-main .gr-parent{font-size:14px;margin:15px 0;text-align:right}
.gr-main #directory input.cd-search::placeholder{font-size:12px}
@media(max-width:780px){.gr-main .gr-split{grid-template-columns:minmax(0,1fr)}.gr-main{padding:10px 12px 22px}.gr-main .gr-block{padding:12px}}
@media(max-width:700px){
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .band{padding-inline:6px!important}
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .service-hero-layout{padding-inline:0!important}
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero{background:linear-gradient(90deg,#10263b 96%,#74333a 96% 98.5%,#ae9340 98.5% 99%,#10263b 99%)!important}
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .hero-sub{padding-right:5%}
}
@media(max-width:365px){
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{max-width:280px!important}
}
.gr-main .gr-block p,.gr-main .gr-block li,.gr-main .gr-block label,.gr-main .gr-block small{font:var(--guide-text);color:#253e51}
.gr-main .gr-block small{display:block;margin:5px 0 0;color:#52616a}
.gr-main .gr-block strong{color:#73343c}
.gr-main .gr-step h3{margin:0 0 6px}
.gr-main .gr-step{border-top:3px solid #b59951}
.gr-main .gr-step:nth-child(2){border-top-color:#547c73}
.gr-main .gr-step:nth-child(3){border-top-color:#793941}
.gr-main .gr-step a{font-weight:600}
.gr-main .gr-step :is(p,small)+p{margin-top:8px}
.gr-main .gr-links a{display:inline-block;margin-right:12px}
.gr-main .ig-fields{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding:12px 0}
.gr-main .ig-fields input{display:block;margin-top:4px;box-sizing:border-box;height:37px;width:100%;min-width:0;border:1px solid #b8c1bf;border-radius:4px;background:#fffefb;color:#193248;font-size:15px;padding:5px 8px}
.gr-main .ig-week{padding:0;margin:0 0 8px;list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.gr-main .ig-week li{background:#f0f4f3;border-radius:5px;padding:8px 10px;overflow-wrap:anywhere}
.gr-main .ig-week li b{display:block;color:#1b364e;font-size:13px;margin-bottom:4px}
.gr-main .ig-week li span{display:block}
.gr-main .ig-week span+span{border-top:1px solid #d4dedb;padding-top:4px;margin-top:4px}
.gr-main .ig-week li em{font-style:normal;color:#5c3724}
.gr-main .ig-bar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:10px 0 3px}
.gr-main .ig-bar button{font:var(--guide-text);min-height:36px;border:1px solid #7d4144;border-radius:5px;padding:5px 13px;background:white;color:#74333a;cursor:pointer}
.gr-main .ig-bar button:first-child{color:white;background:#74333a}
.gr-main .ig-bar button:hover{box-shadow:0 0 0 1px #936c2d}
.gr-main #routes{margin-top:14px}
.gr-main #routes h3{margin-top:0}
.gr-main #routes .ig-route{border-top:1px solid #e1d8c2;margin-top:12px;padding:12px 0 0;display:grid;gap:8px;grid-template-columns:minmax(160px,1fr) 3fr}
.gr-main #routes .ig-route p{margin:0}
.gr-main #routes .ig-route p+p{margin-top:6px}
.gr-main #directory input.cd-search{height:30px!important;width:220px!important;max-width:100%!important;flex:0 1 220px!important}
.gr-main #directory :focus-visible{outline:2px solid #a17c2d;outline-offset:-3px}
@media(max-width:700px){
 html:root body.professional-page.gr-study:is(body,#otc-compact-layout) #hero-facts.hf-compact>a{font:var(--guide-text)!important}
 .gr-main .ig-fields{grid-template-columns:repeat(2,minmax(0,1fr))}
 .gr-main .ig-fields input{font-size:16px}
 .gr-main .ig-week,.gr-main #routes .ig-route{grid-template-columns:1fr}
 .gr-main .ig-week li{display:grid;grid-template-columns:38px 1fr 1fr;gap:5px;align-items:center}
 .gr-main .ig-week li span+span{margin:0;padding:0 0 0 7px;border:0;border-left:1px solid #c2d3d0}
 .gr-main .ig-week li b{margin:0}
}
@media print{body .site-header,body .services-hero,body .site-footer,body .page-utility-bar,.gr-main>:not(#week),.gr-main .ig-fields,.gr-main .ig-bar{display:none!important}.gr-main .ig-week{grid-template-columns:1fr}}
html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{font:var(--guide-text)!important}
@media(min-width:701px){
 html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero{background:linear-gradient(90deg,#10263b 96%,#74333a 96% 98.5%,#ae9340 98.5% 99%,#10263b 99%)!important}
 html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .band{max-width:1120px!important;margin:auto!important;width:100%!important;padding:28px 24px!important;box-sizing:border-box!important}
 html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .service-hero-layout{display:grid!important;grid-template-columns:1.05fr 1fr!important;gap:22px!important;padding:0 3% 0 0!important}
}
</style>`;
module.exports = function igcseStudyPlan(){
  const a=require('./igcse-study-plan.json');
  const hero=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 學科輔導</div><h1>${esc(a.name)}</h1>
    <p class="hero-sub">${esc(a.summaryZh)}</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('想了解 IGCSE 溫習計劃和升學安排。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/learning/#tuition">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const intro=`<section class="gr-block gr-intro" id="start">
    <h2>五科都擔心，今晚從哪裡開始？</h2>
    <p>拿回最近的考卷，挑一科差幾分就能達標的，找兩道「看了解答就懂」的題目。把解答蓋起來試做一次，圈出自己卡住的那一步。明天帶著這一步問老師。</p>
    <p>先問班導六月考的是校內升班試、模擬考，還是正式 IGCSE。請老師寫下每科的升班條件、補考機會和選讀 A Level 的要求。先弄清楚規定，再決定是否需要多讀一年。</p>
    <p class="gr-links"><a href="#papers">找試卷 ↓</a><a href="#week">排五科溫習表 ↓</a><a href="#routes">比較升學選擇 ↓</a></p>
  </section>
  <section class="gr-split" id="papers" aria-label="官方試卷和練習方法" style="scroll-margin-top:100px">
    <div class="gr-step gr-block"><h3>01　Cambridge IGCSE</h3><p>先看試卷封面的科目代碼。進入科目頁的 Past papers，選同一考季和卷號的題目與評分標準。</p><p>${links([['找科目與試卷 ↗',a.cards[0][7]],['數學 0580 示範 ↗',a.cards[2][7]]])}</p></div>
    <div class="gr-step gr-block"><h3>02　Pearson Edexcel</h3><p>在 Past papers 選 International GCSE，按科目找 Question Paper 及 Mark Scheme。遇到上鎖的卷子，先用較早的公開卷。</p><p>${links([['搜尋歷屆試題 ↗',a.cards[1][7]]])}</p></div>
    <div class="gr-step gr-block"><h3>03　每題找回一分</h3><p>原價 80 元漲到 100 元，漲幅多少？若寫成 20 ÷ 100，請在錯題旁寫「漲幅用原價作分母」。正解是 20 ÷ 80 ＝ 25%。</p><p>隔兩天改成 50 元漲到 65 元，再做一次。<strong>答案是 30%。</strong></p></div>
  </section>`;
  const sequence=[[0,1],[2,3],[4,0],[1,2],[3,4]];
  const plan=`<section class="gr-block" id="week"><h2>五科溫習表</h2>
    <p>把最接近達標的科目填在第一格。每天兩節，每節 25 分鐘，兩節中間休息一下。第一次用 15 分鐘做同一題型，10 分鐘對照評分標準。第二次先蓋住答案重做，再換一題試試。</p>
    <form id="ig-plan" autocomplete="off">
    <div class="ig-fields">${[1,2,3,4,5].map((n,i)=>`<label>第 ${n} 科<input maxlength="24" placeholder="例　${['生物','經濟','歷史','地理','商科'][i]}" aria-label="第 ${n} 科名稱"></label>`).join('')}</div>
    <ol class="ig-week" aria-live="polite">${sequence.map((pair,day)=>`<li><b>週${'一二三四五'[day]}</b>${pair.map((i,j)=>`<span><em>${day*2+j<5?'練題':'重做'}</em>　<span style="display:inline" data-subject-index="${i}">第 ${i+1} 科</span></span>`).join('')}</li>`).join('')}</ol>
    <p><strong>週末自測</strong>　每科選一題沒做過的同類題。能獨立寫出得分步驟才劃掉，還會錯的留到下週。若整個單元都看不懂，先找老師補一個觀念。</p>
    <div class="ig-bar"><button type="button" id="ig-print">列印溫習表</button><button type="reset">清空科目</button><small>只需填科目。內容留在本頁，重新載入後清除。</small></div></form>
    <h3>從現在到六月</h3><p>第一週先記下每科最常失分的兩個題型。之後每週換一組，分清是概念不熟、讀錯題目，還是時間不夠。考前六週開始按正式時限練卷，每做完一份就留一節訂正。若是校內考，依老師公布的考試範圍調整。</p>
    <script>(()=>{const form=document.querySelector('#ig-plan'),fields=[...form.querySelectorAll('input')];function update(){form.querySelectorAll('[data-subject-index]').forEach(x=>{const i=Number(x.dataset.subjectIndex);x.textContent=fields[i].value.trim()||'第 '+(i+1)+' 科'})}
    form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',update);form.addEventListener('reset',()=>requestAnimationFrame(update));document.querySelector('#ig-print').addEventListener('click',()=>window.print())})();</script>
  </section>`;
  const paths=`<section class="gr-block" id="routes"><h2>考完再決定下一步</h2>
    <p>先與家長和老師確認原校的升班規定。若只差一兩科，先問可否補考或補交學習證據。需要轉課程時，再比較下列兩個選擇。</p>
    <div class="ig-route"><h3>想繼續讀 A Level</h3><div>
    <p><strong>一年 Pre-A Level → 達標後接兩年 A Level</strong>。適合想補英語、數學和選科基礎的學生。以 CATS Cambridge 為例，九月入讀三學期，校方列明 15 歲起、至少九年學校教育、良好在校紀錄及 IELTS 4.0 或以上。先把成績交校方評估。</p>
    <p>升讀標準因校而異。St Andrew’s College Cambridge 列出數學 70、英語 60、方向科目 60 個校內累積學分。請索取想讀科目的升班條件，並確認哪些 GCSE／IGCSE 外考仍要參加。</p>
    <p>${links([['CATS 入學條件 ↗',a.cards[3][7]],['St Andrew’s 升班規則 ↗',a.cards[4][7]]])}</p></div></div>
    <div class="ig-route"><h3>年滿 16 歲，想讀商科</h3><div>
    <p><strong>OTHM Level 3 Diploma in Business Studies → 申請指定本科一年級</strong>。這張 60 學分的文憑由教學中心先評估入讀能力。OTHM 的銜接表列有班戈大學（Bangor University）BSc Business Management 大一。大學另審個人條件，修畢文憑不保證錄取。</p>
    <p>報名前可先問招生處「我計劃修讀 OTHM Level 3 Diploma in Business Studies（603/2171/4），想申請貴校商業管理大一。目標年度接受這張文憑嗎？還要哪些中學英文、數學成績和入學年齡證明？」</p>
    <p>${links([['OTHM 銜接表 ↗',a.cards[6][7]],['班戈商業管理 ↗',a.cards[7][7]]])}　<a href="/zh/othm-qualifications/#level-3-diploma-in-business-studies">文憑課程內容</a></p></div></div></section>`;
  const cards=a.cards.map(([id,tab,region,title,badge,chips,body,href,more])=>({
    id,tab,region,title,badge,chips,
    desc:`<p class="guide-text">${esc(body)}</p>`,primary:{label:'官方說明',href},
    more:`<p><strong>官方資料中文摘要</strong></p><p>${esc(more)}</p><p>${links([[region,href]])}　核對日期 ${a.updated}</p>`
  }));
  const dir=renderCardDirectory({title:'試題與升學資料',subtitle:'核對日期 2026 年 12 月 20 日。試題及規定以考試局、頒證機構和學校最新公告為準。上方的時間分配是 OTC 練習建議。',searchPlaceholder:'搜尋試題、學校或文憑',groupTitle:'官方資料',tabs:[{id:'exam',label:'歷屆試題'},{id:'bridge',label:'Pre-A Level'},{id:'degree',label:'OTHM 與大學'}],cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const result=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',description:a.summaryZh,
    image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.label,bodyClass:'professional-page gr-study',shareAtBottom:true,
    body:hero+`<main class="gr-main">${intro}${plan}${paths}${dir}<p class="gr-parent"><a href="/zh/academic-tutoring/">學科輔導 →</a></p></main>`});
  return heroFacts(result,require('./hero-facts.json')[a.path.slice(0,-1)],{exam:1,bridge:2,degree:3})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"></head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
