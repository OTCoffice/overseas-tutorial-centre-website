// Build only this guide with node content/france-international-trade-masters.cjs
const {pageShell}=require('../site');
const a=require('./france-international-trade-masters.json');
const parent='/zh/services/affordable-france-public-masters/';
const nav=[['programs','課程比較','5 所公立大學'],['grades','績點試算','學分加權'],['plan','大二規劃','核心課與實習'],['apply','申請方式','自行申請與代辦']];
const card=(c,i)=>`<article class="fm-course" data-group="${c.group}">
<div class="fm-kicker"><span>${c.city}</span>　${c.group}</div>
<h3>${c.name}</h3><small lang="fr">${c.school}</small>
<p class="fm-name" lang="fr">${c.program}</p>
<p>${c.fit}</p><dl><dt>背景</dt><dd>${c.background}</dd><dt>語言</dt><dd>${c.languages}</dd><dt>甄選或實習</dt><dd>${c.experience}</dd></dl>
<div class="fm-actions"><a href="${c.source}" aria-label="${c.name}官方說明">官方說明 ↗</a><button type="button" aria-expanded="false" aria-controls="more-${i}" aria-label="${c.name}詳情">詳情</button></div>
<div id="more-${i}" class="fm-more" hidden><p>${c.detail}</p>
${c.extra?`<a href="${c.extra}">${c.extraName} ↗</a>`:''}
<p><small>中文摘要 · ${c.school} · ${a.checked}核對</small></p><p><strong>準備建議　</strong>${c.task}</p></div></article>`;
function interactive(){
 const root=document.querySelector('.fm-guide'),filter=root.querySelector('#fm-filter'),q=root.querySelector('#fm-search');
 const cards=Array.from(root.querySelectorAll('.fm-course'));
 function show(){
   let n=0;
   const phrase=q.value.trim().toLowerCase();
   for(const el of cards){
     el.hidden=!!((filter.value&&el.dataset.group!==filter.value)||(phrase&&!el.textContent.toLowerCase().includes(phrase)));
     if(!el.hidden)n++;
   }
   root.querySelector('#fm-count').textContent=n?'顯示 '+n+' 個課程':'找不到相符課程，請清除篩選。';
 }
 q.addEventListener('input',show);
 filter.addEventListener('change',show);
 root.querySelector('#fm-reset').addEventListener('click',()=>{q.value='';filter.value='';show();q.focus()});
 for(const btn of root.querySelectorAll('.fm-actions button')){
   btn.addEventListener('click',()=>{
    const block=document.getElementById(btn.getAttribute('aria-controls'));
    block.hidden=!block.hidden;
    btn.setAttribute('aria-expanded',String(!block.hidden));
    btn.textContent=block.hidden?'詳情':'收起';
   });
 }
 const inputs=[...root.querySelectorAll('#grades input')];
 const answer=root.querySelector('#fm-result');
 function calc(){
   if(inputs.some(el=>!el.validity.valid||!Number.isFinite(el.valueAsNumber))){
     answer.textContent='請填寫 0 至 4 的績點與有效學分，已修學分須大於零。';
     return;
   }
   const [now,done,after,left]=inputs.map(el=>el.valueAsNumber);
   answer.textContent='預計累計 GPA　'+((now*done+after*left)/(done+left)).toFixed(2)+' / 4.00';
 }
 inputs.forEach(el=>el.addEventListener('input',calc));
 show();calc();
}
function render(){
 const body=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">法國公立大學 · MASTER 1</div><h1>${a.name}</h1><h2>${a.sub}</h2>
<p class="hero-sub">同樣讀國際商貿，有的課程用英法兩種語言面試，有的還要管理入學測驗。</p>
<div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=France%20M1%20International%20Trade">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="法國公立碩士">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
<aside class="service-hero-panel" aria-label="本頁目錄">${nav.map(([k,t,n])=>`<a href="#${k}"><strong>${t}</strong><span>${n}</span></a>`).join('')}</aside></div></div></section>
<main class="band fm-guide">
<nav aria-label="麵包屑"><a href="/zh/services/categories/study/#subject-admissions">專業升學</a>　/　<a href="${parent}">法國公立碩士</a>　/　國際商貿</nav>
<div class="fm-note"><strong>還在大二，期末先顧學分高的課。</strong> 成績單出來後，把法語、國際貿易和經管課分開看。若擅長雙語談判，可從應用外語（LEA）找課程。若喜歡分析市場和企業經營，再對照管理學院的先修課和測驗。</div>
<section id="programs"><h2>商貿碩士 <small>第一年入學（M1）· 5 個課程比較</small></h2>
<p>以下是選校例子。境外學歷由校方審核，未見這五個課程在所列招生頁以同一條四分制 GPA 分數線篩選。請依目標入學年度確認學歷認定、語言證明與截止日期。</p>
<div class="fm-bar"><label for="fm-search">搜尋課程</label><input type="search" id="fm-search" placeholder="校名、IELTS、實習"><select aria-label="課程方向" id="fm-filter"><option value="">全部方向</option><option>語言與貿易</option><option>國際管理</option></select><button type="button" id="fm-reset">清除</button><span id="fm-count" role="status">顯示 5 個課程</span></div>
<div class="fm-steps">${a.programs.map(card).join('')}</div></section>
<section id="grades"><h2>績點試算 <small>四分制 · 按學分加權</small></h2><div class="fm-split">
<div><h3>下一學期能拉高多少？</h3><p>假設目前 GPA 為 2.70，已修 60 學分，接下來 30 學分平均取得 3.60。兩段成績各乘以學分，相加後除以 90，預計累計 GPA 是 3.00。</p>
<p>兩個學位若分開計算，請按各自成績單分開試算。重修、免修及不計分的課程依本科院校規則處理。試算不作法國分數換算，也不能預測錄取率。</p></div>
<div class="fm-calculator"><div class="fm-fields">${[['目前 GPA',2.7,0,4],['已修計分學分',60,0.01,1000],['後續平均 GPA',3.6,0,4],['後續計分學分',30,0,1000]].map(([t,v,min,max],i)=>`<label for="g-${i}">${t}<input required inputmode="decimal" type="number" id="g-${i}" min="${min}" max="${max}" step="0.01" value="${v}"></label>`).join('')}</div>
<div class="fm-result" aria-live="polite"><output id="fm-result">預計累計 GPA　3.00 / 4.00</output></div><small>試算在本頁完成，無須上傳成績單。</small></div></div></section>
<section id="plan"><h2>大二至大四的準備</h2>
<ol><li><strong>這個學期</strong>　把複習時間優先留給學分高、又與研究所方向有關的課。考完再整理外語、經濟、貿易實務與統計的成績。</li>
<li><strong>寒暑假</strong>　挑一份現成的國貿作業，做一頁法文市場分析。例如比較兩種運輸方式的成本、交期與風險，附上運價來源，再用英文說明取捨。保留原稿及老師的評語。</li>
<li><strong>大三</strong>　若想做出口業務，可找外貿跟單、報價或海外客戶聯絡的實習。若暫時排不開，先把課堂專案或社團裡親自完成的工作寫清楚。履歷上註明經歷性質。</li>
<li><strong>申請季前</strong>　按每校可接受的考試及成績效期倒推考期，預留重考時間。備妥成績單、評分說明、修課摘要、履歷和動機信。核對是否另需影片、面試或管理測驗。</li></ol>
<div class="fm-note"><strong>想在法國工作？</strong> 選一份有興趣的法國職缺，看看工作內容是處理報價、管理供應商，還是分析銷售數據，再比對課表、實習期與工作語言。學位與實習都不保證獲聘。</div></section>
<section id="apply"><h2>申請方式</h2>
<p>先看國籍、通常居住地與校方課程頁。非歐洲申請人若居於 Études en France 適用地區，要核對當地 Campus France 流程。部分課程另有校內系統，例如里昂第三大學 IBR 指定 eCandidat。可先查<a href="${a.procedure}">法國碩士平台的境外申請說明 ↗</a>。</p>
<h3>自行申請與委託代辦</h3>
<p>大二可以自行整理成績與語言要求。決定委託前，請對方逐校列明完整課名、官網條件、申請帳號由誰保管、服務範圍及退費條款。自己保留申請信箱與提交回執，遇到保錄取或保就業的承諾要審慎查證。</p>
<p>OTC 可免費初看修課及語言背景。需要選校、材料核對和遞交時，專業申請代辦費為人民幣 2,800 元／5 所非佣金院校，已核實合作院校免代辦費。校方申請費、考試與翻譯等第三方費用另計。上列課程僅供比較，合作資格須另核對。</p>
<div class="fm-links"><a href="${parent}">法國公立碩士預算 →</a><a href="/zh/services/france-business-schools/">法國高商管理碩士 →</a><a href="/zh/services/france-apprenticeship/">法國學徒制 →</a></div><p class="fm-fine">${a.checked}核對 · 校方公告及甄選細節見各課程的官方說明。舊年度材料要求僅供準備參考。</p></section></main>
<script>(${interactive.toString()})();</script>`;
 return pageShell({title:a.name+'｜法語與國際貿易選校及 GPA 試算｜海外督導 OTC',description:a.summary,path:a.path,bodyClass:'fm-page',current:'services',lang:'zh-Hant',locale:'zh',shareAtBottom:true,image:a.shareImageZh+'?'+a.socialImageVersion,imageAlt:a.name+'｜國際管理與應用外語',imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,body}).replace('</head>','<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><link rel="stylesheet" href="/assets/france-international-trade-masters.css?v=20261220"></head>');
}
module.exports=render;
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),dir=path.join(__dirname,'..',a.path);
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),render());
}
