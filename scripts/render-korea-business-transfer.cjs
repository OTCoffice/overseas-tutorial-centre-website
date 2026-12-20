// Targeted rebuild: node scripts/render-korea-business-transfer.cjs
const fs = require('node:fs'), path = require('node:path');
const { pageShell } = require('../site');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = require('../content/korea-business-transfer.json');
const facts = require('../content/hero-facts.json')[a.path];
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name),'utf8');
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const source = ([name,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`;
const contact = 'https://wa.me/447947991572?text='+encodeURIComponent('你好，我想比較中央大學首爾與漢陽大學 ERICA 的經營學插班年級和學分抵免。');
const parent = '/zh/countries/south-korea/';
const hero = `<section class="page-hero services-hero" data-hero-size="compact" aria-label="${a.heading}">
<div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">海外督導 OTC · 韓國本科</div><h1>${a.heading}</h1>
<h2>中央大學首爾校區與漢陽大學 ERICA 安山校區</h2>
<p class="hero-sub">同樣插大三，抵免結果和首學期的韓語課都會影響畢業時間。</p>
<div class="actions"><a class="btn btn-primary" href="${contact}">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="返回韓國留學">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>
</div><aside class="service-hero-panel"></aside></div></div></section>`;
const cards = a.cards.map((c,i)=>`<article class="cd-card" id="${i===0?'cau':'erica'}">
<div class="ko-top"><span class="cd-region">${c.campus}</span><span>${c.area}</span></div>
<h3>${c.school}</h3><p class="ko-en" lang="en">${c.en}</p>
<p class="cd-desc">${c.intro}</p><p class="ko-example"><b>選課前</b>　${c.check}</p>
<template class="cd-more"><p>${c.detail}</p><p>${c.links.map(source).join(' · ')}</p><p class="cd-source">中文摘要｜${c.source} · 核對於 ${a.checked}</p></template>
<div class="cd-btns"><a class="cd-p" href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${c.school}官方說明">官方說明</a></div>
</article>`).join('\n');
const questions = a.questions.map(([name,explain,ko])=>`<div class="ko-q"><h3>${name}</h3><p>${explain}</p><p lang="ko">${ko}</p></div>`).join('\n');
const section = (num,title,aside) => `<div class="ko-line"><h2><span>${num}</span> ${title}</h2><span>${aside}</span></div>`;
const body = hero + `<main class="cd" id="ko-guide">
<section id="compare">${section('01','兩校經營學部','核對於 '+a.checked)}
<p class="ko-lead">兩校的畢業時間和總開支接近，平日想在首爾參加招聘會、約面試，可優先考慮<b>中央大學</b>。想跟企業做小組專題，或住在安山更方便，可優先看<b>漢陽 ERICA</b> 的課表。</p>
<div class="ko-grid">${cards}</div>
<p class="ko-caption">以上選取兩校各一個學習方向作比較。實際選課以入學學期、授課語言及先修要求為準。</p>
</section>
<section id="credits">${section('02','插班與學分抵免','外國學生 · 大學部')}
<p>${source(['中央大學 2027 春季第二輪外國生簡章',a.cards[0].links[0][1]])}列明經營學可插大二或大三。系上另列的${source(a.cards[0].links[1])}以 2025 學號為例。請向系辦索取自己適用的版本，確認哪些基礎課及專業必修仍須補修。</p>
<p>${source(['漢陽 ERICA 2027 春季外國生簡章',a.cards[1].links[1][1]])}第 8、9 頁分列經營學部與英語授課組。四年制本科生申請插大二或大三，須修畢或預計修畢至少 2 或 4 個正規學期並取得相應學分。二至三年制專科生須為畢業生或應屆畢業生。</p>
<p class="ko-rent"><b>首學期能排幾門專業課？</b>　按 ERICA 簡章第 19 頁，韓語授課組外國插班生第一學期須修 4 門韓語集中課，共 8 學分，計入通識，另有 12 學分可選專業或通識。按時提交 TOPIK 5 級以上或漢陽大學國際教育院 5 級以上結業證明可獲豁免。英語授課組不適用這項要求。</p>
<div class="ko-calc"><div><h3>漢陽 ERICA 插大三的例子</h3>
<p>校方的${source(a.cards[1].links[2])}列出經營學部畢業總學分為 126，三年級插班生最多可抵一半，即 <b>63 學分</b>。表內另列專業 39 學分及通識選修 14 學分。實際抵免與分類須由校方審定。</p>
<p>假設校方核准抵免 60 學分，還有 66 學分。若想用四學期修完，平均每學期要修 16.5 學分。還要確認必修開課時間、先修次序及每學期選課上限。</p></div>
<form id="ko-fees" autocomplete="off"><h3>剩餘學分試算</h3><p>按上例的 126 學分計算，僅適用於相同畢業要求的 ERICA 三年級插班生。</p>
<div class="ko-fields">
<label>核准抵免學分<input type="number" name="credits" min="0" max="63" step="1" value="60" inputmode="numeric" required></label>
<label>預計修讀學期<input type="number" name="terms" min="1" max="24" step="1" value="4" inputmode="numeric" required></label>
</div><output aria-live="polite" id="ko-amount">尚需 66 學分，平均每學期 16.5 學分。</output><button type="reset">還原示例</button></form></div>
</section>
<section id="choice">${section('03','選校順序','比較畢業前的時間與開支')}
<ol><li><b>比抵免明細。</b>附上成績單和課綱，向兩校確認專業與一般選修各認多少學分。即使抵免總數相同，專業必修缺得較多的一方，選課彈性也會較小。</li>
<li><b>排剩餘學期。</b>把每門必修放到實際開課的學期。假如秋季才有先修課，後續課程又只在春季開，兩門課就得分兩學期完成。</li>
<li><b>比總開支。</b>按各校繳費單計算剩餘學費，扣除已確認的獎學金，再加上房租、生活費與通勤費。若某校多讀一學期，記得加入延長住宿和補修課的費用。</li></ol>
<table class="kr-cost"><caption>2026 學年度經營學每學期學費參考（韓元）</caption>
<thead><tr><th scope="col">校區</th><th scope="col">入學首學期</th><th scope="col">在學期間</th></tr></thead>
<tbody><tr><th scope="row">中央首爾</th><td>₩5,320,000</td><td>₩5,124,000</td></tr>
<tr><th scope="row">漢陽 ERICA</th><td colspan="2">₩5,279,000／學期</td></tr></tbody></table>
<p class="ko-caption">兩校 2027 春季簡章提供 2026 年費率作參考，見 ${source(['中央第 20 頁',a.cards[0].links[0][1].split('#')[0]+'#page=28'])}、${source(['ERICA 第 19 頁',a.cards[1].links[1][1]])}。未扣獎學金，不含生活費，2027 實際金額以繳費通知為準。</p>
</section>
<section id="questions">${section('04','向系辦確認','選取後複製韓文')}
<div class="ko-questions">${questions}</div>
<p class="ko-related">相關資料　<a href="${parent}">韓國留學</a>　<a href="/zh/services/korea-transfer-application/">韓國插班申請</a>　<a href="#compare">回到兩校比較 ↑</a></p>
</section></main>
<script src="/assets/cd-detail.js?v=20261130b" defer></script>
<script>
(()=>{
 const f=document.getElementById('ko-fees'), out=document.getElementById('ko-amount');
 function update(){
   if(!f.checkValidity()){out.textContent='請填入 0 至 63 的整數學分，以及 1 至 24 的整數學期。';return;}
   const left=126-f.elements.credits.valueAsNumber, mean=left/f.elements.terms.valueAsNumber;
   out.textContent='尚需 '+left+' 學分，平均每學期 '+(mean===Math.round(mean*100)/100?'':'約 ')+Number(mean.toFixed(2))+' 學分。';
 }
 f.addEventListener('input',update);f.addEventListener('reset',()=>setTimeout(update,0));f.addEventListener('submit',e=>{e.preventDefault();update()});update();
})();
</script>`;
let html=pageShell({title:a.titleZh,description:a.summaryZh,current:'services',locale:'zh',lang:'zh-Hant',bodyClass:'kr-offers',path:a.path,body,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.heading+'｜中央大學首爾、漢陽大學 ERICA 安山及學分抵免'});
html=html.replace("留學申請 · 專業陪跑 · 雙語學習","留學申請 · 專業代辦 · 雙語學習").replace(/class="page-parent-link" href="[^"]*">[^<]*/,`class="page-parent-link" href="${parent}">← 韓國留學`);
const css=read('content/korea-offer-comparison.css').replace(/@font-face[^}]+}/,`@font-face{font-family:"Noto Serif CJK TC";font-weight:700;src:url("/assets/fonts/korea-business-transfer-title.woff") format("woff");font-display:swap;unicode-range:${[...a.heading].map(t=>'U+'+t.codePointAt(0).toString(16)).join(',')}}`);
html=heroFacts(html,facts).replace('</head>','<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">'+read('content/cd-graybar.css.html')+'<style id="kr-business">'+css+'html:root:root:root body.kr-offers:is(body,#otc-compact-layout) .services-hero .actions{flex-flow:row wrap!important}html:root:root:root body.kr-offers:is(body,#otc-compact-layout) .services-hero .actions a{flex:0 0 auto!important}#ko-guide .kr-cost{width:100%;max-width:620px;border-collapse:collapse;font:var(--ko-copy)}#ko-guide .kr-cost caption{text-align:left;font-weight:bold;margin:8px 0 4px}#ko-guide .kr-cost :is(th,td){color:#203849;text-align:left;border:1px solid #dbdfe2;padding:5px 6px}#ko-guide .kr-cost th{background:#edf2f5}#ko-guide .kr-cost td[colspan]{text-align:center}@media(min-width:621px){#ko-guide .ko-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}</style></head>');
const dir=path.join(root,a.path);
fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html.replace(/[ \t]+$/gm,''));
