// node scripts/render-korea-offer-comparison.cjs
const fs = require('node:fs'), path = require('node:path');
const { pageShell } = require('../site');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = require('../content/korea-offer-comparison.json');
const facts = require('../content/hero-facts.json')[a.path];
const root = path.resolve(__dirname, '..');
const file = name => path.join(root, name);
const read = name => fs.readFileSync(file(name),'utf8');
const write = (name, data) => fs.writeFileSync(file(name),data);
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const source = (name,url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`;
const contact = 'https://wa.me/447947991572?text='+encodeURIComponent('你好，我想比較韓國研究所的錄取條件、獎學金和求職方向。');
const parent = '/zh/countries/south-korea/';
const heading = '韓國三校錄取比較';
const hero = `<section class="page-hero services-hero" data-hero-size="compact" aria-label="${heading}">
<div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">海外督導 OTC · 韓國留學</div><h1>${heading}</h1>
<h2>慶熙、漢陽、梨花的研究所怎麼選？</h2>
<p class="hero-sub">從想做的工作選課程，再核對獎學金與上課地點。</p>
<div class="actions"><a class="btn btn-primary" href="${contact}">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="返回韓國留學">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>
</div><aside class="service-hero-panel"></aside></div></div></section>`;
const cards = a.cards.map((c,i)=>`<article class="cd-card" id="offer-${i+1}">
<div class="ko-top"><span class="cd-region">${c.school}</span><span>${c.field}</span></div>
<h3>${c.program}</h3><p class="ko-en" lang="en">${c.en}</p>
<p class="cd-desc">${c.intro}</p><p class="ko-example"><b>作品示例</b>　${c.example}</p>
<p class="ko-key" lang="ko">${c.jobs}</p>
<template class="cd-more"><p>${c.detail}</p><p>${c.links.map(([n,u])=>source(n,u)).join(' · ')}</p><p class="cd-source">中文摘要｜${c.source} · 核對於 ${a.checked}</p></template>
<div class="cd-btns"><a class="cd-p" href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${c.school}官方說明">官方說明</a></div>
</article>`).join('\n');
const questions = a.questions.map(([name,explain,ko])=>`<div class="ko-q"><h3>${name}</h3><p>${explain}</p><p lang="ko">${ko}</p></div>`).join('\n');
const section = (num,title,aside) => `<div class="ko-line"><h2><span>${num}</span> ${title}</h2><span>${aside}</span></div>`;
const body = hero + `<main class="cd" id="ko-guide">
<section id="compare">${section('01','課程與工作方向','核對於 '+a.checked)}
<p class="ko-lead">想做海外業務，先看<b>慶熙</b>。有韓文創作經驗、想進影視業，先看<b>漢陽</b>。對「顧客為甚麼買」更有興趣，別漏掉<b>梨花</b>。以下按研究所課程與工作內容比較，所列資料不足以比較外籍生的留韓就業率。</p>
<p class="ko-rent"><strong>找房前先看院系</strong>　慶熙的「國際經營」可能指${source('首爾校區一般大學院貿易學系',a.cards[0].links[0][1])}的專業，也可能是${source('國際大學院 GSP',a.cards[0].links[1][1])} 的 International Business。GSP 辦公室在${source('京畿道龍仁市國際校區','https://gsp.khu.ac.kr/gsp/user/contents/view.do?menuNo=1500159')}。請系辦確認必修課在哪裏上，再付租屋訂金。<a href="#before">韓文問法 ↓</a></p>
<div class="ko-grid">${cards}</div>
<p class="ko-caption">卡片下方的韓文可用來搜尋職缺。作品示例由 OTC 設計，校方課程與研究內容見各校「詳情」。</p>
</section>
<section id="tuition">${section('02','獎學金試算','韓元 KRW')}
<p>漢陽 2027 年春季簡章列明，<b>研究生院語言成績優秀獎學金</b>（대학원 어학성적우수장학금）只減免<b>第一學期學費的 30%</b>。先比對獎學金通知上的正式名稱。其他獎項的期限和續領條件可能不同。</p>
<div class="ko-calc"><div><h3>首學期減免示例</h3>
<p>按漢陽一般大學院人文社會類 2026 年第二學期學費，每學期 ₩7,257,000，第一學期省 ₩2,177,100。假設四學期學費相同，整段課程的學費共省 <b>7.5%</b>。入學金 ₩1,030,000 另計。</p>
<p>這是往期費用示例。可改填自己的繳費單金額，假設每期學費相同，不計入學金、房租或其他費用。</p>
<p>${source('漢陽 2027 春季招生簡章 · 印刷頁 43–44',a.cards[1].links[0][1]+'#page=28')}</p></div>
<form id="ko-fees" autocomplete="off"><div class="ko-fields">
<label>每學期學費（₩）<input type="number" name="fee" min="1" max="999999999" step="1" value="7257000" inputmode="numeric" required></label>
<label>總學期數<input type="number" name="terms" min="1" max="24" step="1" value="4" inputmode="numeric" required></label>
<label>減免比例（%）<input type="number" name="rate" min="0" max="100" step="any" value="30" inputmode="decimal" required></label>
<label>減免學期數<input type="number" name="funded" min="0" max="24" step="1" value="1" inputmode="numeric" required></label>
</div><output aria-live="polite" id="ko-amount">共省 ₩2,177,100（7.5%） · 實付學費 ₩26,850,900</output><button type="reset">還原示例</button></form></div>
</section>
<section id="jobs">${section('03','留韓求職','用職缺比較課程')}
<ol><li><strong>各找三份想投的職缺。</strong>在${source('韓國政府 Study in Korea 就業專區','https://www.studyinkorea.go.kr/cmm/work/aboutKoreaEmployment.do')}查招聘平台，再到公司官網確認招募狀態。用上方韓文職稱配合「신입」（新人）搜尋。</li>
<li><strong>逐項比對工作要求。</strong>把韓文會議或寫作、實習經驗、研究方法和作品要求列出來。再查課綱、指導老師與實習機會，看看畢業前能補上哪幾項。</li>
<li><strong>問清楚外籍生能否應徵。</strong>向雇主確認職務內容、聘用條件及可提供的文件。另向校方國際處確認適用的在留與工作資格。課程名稱本身不能保證受聘或取得工作許可。</li></ol>
</section>
<section id="before">${section('04','補件、校區與獎學金','可直接向校方詢問')}
<div class="ko-questions">${questions}</div>
<p class="ko-related">相關資料　<a href="${parent}">韓國留學</a>　<a href="/zh/services/korea-masters-application/">韓國碩士申請</a>　<a href="#compare">回到三校比較 ↑</a></p>
</section></main>
<script src="/assets/cd-detail.js?v=20261130b" defer></script>
<script>
(()=>{
 const f=document.getElementById('ko-fees'), out=document.getElementById('ko-amount');
 const won=n=>'₩'+Math.round(n).toLocaleString('en-US');
 function update(){
   const values=['fee','terms','rate','funded'].map(name=>f.elements.namedItem(name));
   if(values.some(el=>!el.validity.valid)){out.textContent='請填妥四欄。學費須為正整數，學期數最多 24，減免比例為 0 至 100%。';return;}
   const [fee,n,rate,m]=values.map(el=>el.valueAsNumber);
   if(m>n){out.textContent='減免學期數不能多於總學期數。';return;}
   const total=fee*n, savings=Math.round(fee*m*rate/100);
   out.textContent='共省 '+won(savings)+'（'+Number((savings/total*100).toFixed(2))+'%） · 實付學費 '+won(total-savings);
 }
 f.addEventListener('input',update);f.addEventListener('reset',()=>setTimeout(update,0));f.addEventListener('submit',e=>{e.preventDefault();update()});update();
})();
</script>`;
let html = pageShell({title:a.titleZh,description:a.summaryZh,current:'services',locale:'zh',lang:'zh-Hant',bodyClass:'kr-offers',path:a.path,body,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:heading+'｜慶熙、漢陽、梨花的求職方向與獎學金試算'});
html = html.replace("留學申請 · 專業陪跑 · 雙語學習","留學申請 · 專業代辦 · 雙語學習").replace(/class="page-parent-link" href="[^"]*">[^<]*/,`class="page-parent-link" href="${parent}">← 韓國留學`);
html = heroFacts(html, facts).replace('</head>',read('content/cd-graybar.css.html')+'<style id="kr-offers">'+read('content/korea-offer-comparison.css')+'</style></head>');
fs.mkdirSync(file(a.path),{recursive:true});write(a.path+'index.html',html.replace(/[ \t]+$/gm,''));

// Only upsert this page. Keep unrelated search rows and page formatting intact.
const row = {title:a.titleZh,url:a.path,desc:a.summaryZh};
for(const name of ['search/index.html','zh/search/index.html']){
  const s=read(name), re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/;
  const m=s.match(re);if(!m)throw Error(name);
  const rows=JSON.parse(m[2]), idx=rows.findIndex(x=>x.url===a.path);
  const record=JSON.stringify({type:name.startsWith('zh/')?'中文資料':'Page',...row}).replaceAll('<','\\u003c');
  let data=m[2];
  if(idx===-1)data=data.replace('[','['+record+',');
  else {const old=JSON.stringify(rows[idx]);if(!data.includes(old))throw Error(name+' row');data=data.replace(old,record)}
  JSON.parse(data);write(name,s.replace(re,(_,start,old,end)=>start+data+end));
}
function insert(name,marker,addition){
  const s=read(name);if(s.includes(a.path))return;
  if(!s.includes(marker))throw Error('Missing navigation in '+name);
  write(name,s.replace(marker,addition+marker));
}
insert('sitemap.xml','</urlset>',`  <url><loc>https://overseasuk.com${a.path}</loc></url>\n`);
insert('zh/site-directory/index.html','<li data-directory-row><a href="/zh/services/korea-masters-application/">',`<li data-directory-row><a href="${a.path}">${heading}｜慶熙、漢陽、梨花</a><small>中文內容</small></li>`);
for(const name of ['content/korea-country-template.html','zh/countries/south-korea/index.html']){
  insert(name,'        <p>以下為部分院校，按地區列出。',`        <p><a href="${a.path}">${heading}｜慶熙、漢陽、梨花</a> · 研究所方向、留韓求職與獎學金試算</p>\n`);
}
