// Render this guide only: node content/de-anza-college.cjs
const {pageShell}=require('../site');
const route='/zh/services/us-community-college/de-anza/';
const cover=require('./service-native-headers.json')[route];
const title='迪安薩學院 De Anza College';
const description='美國加州社區大學 De Anza College 選校指南。試算三人房、雙人房與校外租金，查國際生住宿、課業輔導及 UC 轉學先修課。';
const de='https://www.deanza.edu/';
const isp=de+'international/';
const app=isp+'future-students/';
const housing='https://www.fhdastudenthousing.com/';
const uc='https://admission.universityofcalifornia.edu/admission-requirements/transfer-requirements/';
const subjects=uc+'uc-transfer-programs/transfer-pathways/';
const panel=[
 ['budget','學年預算','三季及十個月房租'],
 ['housing','住宿通勤','申請年齡與交通'],
 ['campus','校園生活','學習輔導與在校生交流'],
 ['transfer','選課轉學','兩個科系的先修課']
];
const evidence=[
 ['入學資格','秋季申請','國際新生的秋季 F-1 申請，現行截止日為 8 月 15 日。秋季通常在 9 月下旬開課。',app,
 '依現行時程，秋季申請在前一年 11 月 1 日開放。美國境內轉 I-20 的期限不同。申請費 US$75，恕不退還。備妥成績單、英文證明與財力資料，並核對所選學季的公告。','De Anza 國際生招生辦公室'],
 ['語言要求','英文成績','可用近兩年的 IELTS 5.5、Duolingo 85 或符合要求的 TOEFL iBT 成績申請。',app,
 'TOEFL iBT 於 2026 年 1 月 21 日起應試須達 3.5，該日以前應試須達 56。部分英語授課經歷可作證明，細節見校方清單。這些是 De Anza 入學條件，轉學另查目標大學。','De Anza 國際生招生辦公室'],
 ['年齡要求','未滿十八歲','開學前已滿 16 歲、未滿 18 歲，須有高中畢業或同等學歷證明，另辦未成年授權。',app,
 '錄取後由家長或法定監護人簽署 Minor Authorization Form，經申請系統繳交。即使符合入學條件，申請學區公寓當天仍須滿 18 歲。','De Anza 國際生招生辦公室']
];
const entry=([tag,head,lead,url,detail,source],i)=>`<article>
<small>${tag}</small><h3>${head}</h3><p>${lead}</p>
<div class="da-actions"><a href="${url}" aria-label="${head}官方說明">官方說明 ↗</a><button type="button" aria-label="${head}詳情" aria-controls="da-more-${i}" aria-expanded="false">詳情</button></div>
<div id="da-more-${i}" class="da-more" hidden>${detail}<p>中文摘要 · ${source} · 2026 年 12 月 20 日核對</p></div></article>`;
const script=`<script>
(()=>{
  const root=document.querySelector('.da-guide');
  const rent=root.querySelector('#da-rent');
  const units=root.querySelector('#da-units');
  const total=root.querySelector('#da-total');
  const difference=root.querySelector('#da-change');
  const money=value=>'US$'+value.toLocaleString('en-US',{maximumFractionDigits:2});
  function refresh(){
    const monthly=rent.valueAsNumber;
    const extra=units.valueAsNumber;
    if(!rent.validity.valid||!units.validity.valid||!Number.isFinite(monthly)||!Number.isFinite(extra)){
      total.textContent='—';
      difference.textContent='請填寫非負月租及額外修讀的整數學分。';
      return;
    }
    const value=16889+monthly*10+extra*284;
    const change=Math.round((value-26239)*100)/100;
    total.textContent=money(value);
    difference.textContent=change===0?'與校方估算相同':'較校方估算'+(change>0?'多 ':'少 ')+money(Math.abs(change));
  }
  root.querySelectorAll('input').forEach(el=>el.addEventListener('input',refresh));
  root.querySelectorAll('[data-rent]').forEach(el=>el.addEventListener('click',()=>{
    rent.value=el.dataset.rent;
    refresh();
  }));
  root.querySelectorAll('.da-actions button').forEach(button=>button.addEventListener('click',()=>{
    const info=document.getElementById(button.getAttribute('aria-controls'));
    info.hidden=!info.hidden;
    button.setAttribute('aria-expanded',String(!info.hidden));
    button.textContent=info.hidden?'詳情':'收起';
  }));
  refresh();
})();
</script>`;
function render(){
 const body=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
<div><div class="eyebrow">美國社區大學 · CUPERTINO, CALIFORNIA</div>
<h1>迪安薩學院 <span lang="en">De Anza College</span></h1>
<h2>2027 年選校指南</h2>
<p class="hero-sub">在矽谷念社區大學，先看看住哪裏、每天怎麼到校，再排第一季的課。</p>
<div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=De%20Anza%20College%202027">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/us-community-college/" title="美國社區大學">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
<aside class="service-hero-panel" aria-label="本頁目錄">${panel.map(([id,name,note])=>`<a href="#${id}"><strong>${name}</strong><span>${note}</span></a>`).join('')}</aside></div></div></section>
<main class="band da-guide">
<nav aria-label="麵包屑"><a href="/zh/services/">留學服務</a>　/　<a href="/zh/services/us-community-college/">美國社區大學</a>　/　De Anza College</nav>
<div class="da-note"><strong>適合想先探索科系、再轉入四年制大學的學生。</strong>學校有國際生顧問和讀寫輔導。若家庭預算只有在租到最便宜的床位時才夠，建議先找第二個住宿方案，再決定是否入讀。</div>
<section id="budget"><h2>學年預算 <small>2026–27 學年參考 · 美元</small></h2>
<div class="da-split">
<div><h3>國際生三季費用</h3>
<dl><dt>學費　每季 12 學分 × 3 季 × $284</dt><dd>$10,224</dd>
<dt>指定醫療保險</dt><dd>$1,665</dd>
<dt>書籍與用品</dt><dd>$1,500</dd>
<dt>三人房　每人每月 $935 × 10 個月</dt><dd>$9,350</dd>
<dt>餐費與個人開支</dt><dd>$3,500</dd>
<dt>校方估算合計</dt><dd>$26,239</dd></dl>
<p>目前 F-1 新生的財力證明至少須達這個金額，借住親友家也一樣。銀行證明須為近六個月內開立的英文文件。</p>
<a href="${app}cost.html">國際生費用表 ↗</a>　<a href="${de}cashier/fees_glance.html">各季雜費 ↗</a></div>
<div class="da-calculator"><h3>換個房型，要多準備多少？</h3>
<div class="da-switch"><button type="button" data-rent="935">三人房 $935</button><button type="button" data-rent="1060">雙人房 $1,060</button></div>
<div class="da-fields"><label for="da-rent">每人月租（美元）<input id="da-rent" type="number" min="0" max="99999" step="0.01" inputmode="decimal" required value="935"></label>
<label for="da-units">三季合計加修學分<input id="da-units" type="number" min="0" max="99" step="1" inputmode="numeric" required value="0"></label></div>
<div class="da-result" aria-live="polite"><output id="da-total" for="da-rent da-units">US$26,239</output><span id="da-change">與校方估算相同</span></div>
<p>試算固定計入十個月租金。只改為雙人房，三季合計 US$27,489，多 US$1,250。校外租約若為十二個月，另加兩個月租金，水電和網路依租約另計。</p>
</div></div>
<p class="da-fine">校方估算涵蓋秋、冬、春三季。另預留全日制基本雜費每季 US$62.75、申請費、押金、交通、機票及暑期開支。試算只調整租金和加修學分，2027–28 學費、房租及財力要求須按新公告重算。</p></section>
<section id="housing"><h2>住宿與通勤 <small>先確認申請當天的年齡</small></h2>
<div class="da-columns"><div><h3>學區學生公寓</h3>
<p>McClellan Terrace 是學校附近的合住公寓。申請時須滿 18 歲，持有效學號。國際學生還須已獲發 F-1 簽證，單有 I-20 不夠。床位及房型都不保證。</p>
<p>住宿方預計 2027 年 5 月重開申請，日期可能調整。2026–27 年度公寓申請費為 US$50，另有 US$250 押金，退還條件看租約。標準租期不自動涵蓋暑假。</p>
<a href="${housing}faq">公寓申請規定 ↗</a>　<a href="${housing}floorplans">房型與每人租金 ↗</a></div>
<div><h3>寄宿家庭與校外租屋</h3>
<p>若申請時還未滿 18 歲或床位已滿，可詢問校方列出的第三方寄宿機構。確認是否接收未成年學生、包幾餐、接送和監護安排，索取書面報價。</p>
<p>看房時，以第一堂課和最晚下課的時間各查一次路線。學生 SmartPass 可乘 Santa Clara 縣一般 VTA 公車和輕軌，快線、BART 及 Caltrain 另計。學區接駁車優先接載住戶，週五有採買行程。</p>
<a href="${isp}new-students/housing.html">校方住宿清單 ↗</a>　<a href="${de}smartpass/">交通範圍 ↗</a></div></div>
<p class="da-fine">校方住宿總覽另列概略租金。上方試算採用學區公寓公布的 2026–27 各房型費率，實付金額以獲配床位的租約為準。</p></section>
<section id="campus"><h2>校園與教學 <small>新生可以找誰？</small></h2>
<div class="da-steps"><div><h3>選課前</h3><p>按新生通知完成英文或 ESL、數學分級，再找<a href="${isp}our-counselors.html">國際生學業顧問</a>排課。帶兩個有興趣的科系，問哪些課可以共用、哪些要連續修幾季。</p></div>
<div><h3>第一份英文報告</h3><p>帶題目和草稿到 <a href="${de}studentsuccess/wrc/">讀寫中心</a>，請同儕輔導員一起看論點和段落。中心提供 ATC 309 現場及 Zoom 免預約時段，開放時間按學季更新。</p></div>
<div><h3>想認識同學</h3><p>從 <a href="${de}collegelife/mentors/index.html">Mentors@De Anza</a> 找學長姐聊選課、社團和轉學。也可按興趣參加 <a href="${de}campus-life/">Village Center 活動</a>，認識同領域的同學。</p></div></div>
<div class="da-note"><strong>想聽在校生的經驗？</strong> 在<a href="${isp}chat_with_students.html">校方學生交流頁</a>問得具體一點。「第一季選必修課有沒有排候補？老師通常怎麼給作業回饋？從住處到教室，連等車要多久？」</div></section>
<section id="transfer"><h2>科系未定時的選課方法</h2>
<p>以經濟與企管為例。UC 公布的兩條轉學路線都列出個體經濟、總體經濟和一學年的單變數微積分。企管還列出統計、商學導論、財務會計及管理會計。</p>
<p>打開 <a href="https://assist.org/">ASSIST</a>，選適用學年、De Anza College、目標大學，再選「By Major」。把兩份科系對照表放在一起，確認課號及微積分版本都獲接受，再與顧問討論第一季的課表。</p>
<p><strong>轉學有條件。</strong>目前 UC 的 TAG 只涵蓋 Davis、Irvine、Merced、Riverside、Santa Barbara 和 Santa Cruz，並有校系限制。Berkeley、UCLA、UC San Diego 不在其中。2027 年入讀社區大學，申請轉學時仍須核對當屆條件。</p>
<div class="da-links"><a href="${subjects}economics.html">UC 經濟 ↗</a><a href="${subjects}business-administration.html">UC 企管 ↗</a><a href="${uc}transfer-admission-guarantee-tag.html">UC TAG ↗</a><a href="${de}articulation/assist.html">課程查詢指引 ↗</a><a href="/zh/services/us-transfer/">美國轉學 →</a></div></section>
<section id="apply"><h2>國際新生申請 <small>F-1 秋季入學</small></h2>
<div class="da-steps da-cards">${evidence.map(entry).join('')}</div>
<p class="da-fine">2026 年 12 月 20 日核對 · 資料取自 De Anza College、FHDA Student Housing、UC Admissions 及 ASSIST。實際課程、收費及入住條件依適用年度公告為準。</p></section>
</main>${script}`;
 const html=pageShell({title:title+'｜國際生預算、住宿與轉學｜海外督導 OTC',description,path:route,bodyClass:'da-page',current:'services',lang:'zh-Hant',locale:'zh',shareAtBottom:true,image:cover.image+'?'+cover.version,imageAlt:title+'｜國際生預算、住宿與轉學',imageWidth:1200,imageHeight:600,body});
 return html.replace('</head>',`<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">
<link rel="stylesheet" href="/assets/de-anza-college.css?v=20261220">
</head>`);
}
module.exports={route,title,description,render};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const folder=path.join(__dirname,'..',route);
 fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'index.html'),render());
}
