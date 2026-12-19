const {pageShell} = require('../site');
const {heroFacts} = require('./hero-facts.cjs');
const {renderCardDirectory} = require('./card-directory.cjs');
const st = require('./card-page-styles.cjs');
const data = require('./linguistics.json');
const facts = require('./hero-facts.json')[data.path.slice(0,-1)];
const external = (href,label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const baSheet = external('https://ocw.aca.ntu.edu.tw/course_item_files/14#page=2','臺大講義第 2 頁');
const fire = external('https://sutian.moe.edu.tw/zh-hant/su/1211/','聽「火」');
const train = external('https://sutian.moe.edu.tw/zh-hant/su/1242/','聽「火車」');
const hero = `<section class="page-hero services-hero" data-hero-refined="true" aria-label="語言學入門">
<div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">OTC · 學科規劃 / 人文社科</div>
<h1>語言學</h1><h2>入門練習與免費公開課</h2>
<p class="hero-sub">一句話聽起來怪怪的，你能說出是哪裡怪嗎？</p>
<div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary" href="/zh/subject-planning/" title="學科規劃">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>
</div><aside class="service-hero-panel"></aside></div></div></section>`;
const exercises = `<section id="try" class="ling-block">
<h2>從日常說話開始</h2>
<p>學一門外語會練習怎麼說。學語言學，還可以追問自己為什麼這樣說。挑一道題試試，不需要先學術語。</p>
<div class="ling-grid">
<article id="door"><b>01　句法</b><h3>「我把門關」說完了嗎？</h3>
<p>朋友問「你剛才做了什麼？」試著用下面三句回答，點一下你覺得最自然的說法。</p>
<div class="choices" role="group" aria-label="比較把字句"><button type="button">我把門關</button><button type="button">我把門關上了</button><button type="button">我把門關了一半</button></div>
<p class="response" role="status" aria-live="polite" hidden></p>
<details><summary>換個情境試試</summary><p>「請把門關上」沒有「了」，也說得通。比較這幾句時，留意「關」後面有沒有說明動作的結果或程度。想多試一個，把「關」換成「推」，看看哪些說法還自然。</p><p>${baSheet} · <a href="#ba">第 7 講</a></p></details></article>
<article id="listen"><b>02　聲調</b><h3>「火」放進「火車」裡呢？</h3>
<p>打開教育部臺語辭典，按羅馬字旁的喇叭。聽第二個詞時，只留意第一個字。</p>
<div class="listen-links">${fire}${train}</div>
<details><summary>兩次聽起來一樣嗎？</summary><p>「火」單念時聽到本調，放在「火車」的開頭會變調。把兩個音各哼一次，用手畫出高低變化。辭典主音讀都寫 hué，實際聽到的調子卻有差別。</p><p><a href="#dictionary">查錄音原則</a> · <a href="#tones">看臺大聲調課</a></p></details></article>
<article id="puzzle"><b>03　構詞</b><h3>沒學過也能猜出詞尾嗎？</h3>
<p>這是 OTC 編的迷你語言。每個詞都按同一規則變化。哪個詞表示「將會睡」？</p>
<div class="clues"><span>mila　走</span><span>milan　將會走</span><span>suka　睡</span><span>？　　將會睡</span></div>
<div class="choices" role="group" aria-label="選出將會睡"><button type="button">nsuka</button><button type="button">sukan</button><button type="button">sukala</button></div>
<p class="response" role="status" aria-live="polite" hidden></p>
<details><summary>想試真實的語言？</summary><p>臺灣語奧 2026 初賽第一題用東亞倫特語。先把譯文裡有「將會」的兩句圈出來，看它們的動詞末尾重複了哪些字母。</p><p><a href="#tol">找試題與官方解答</a></p></details></article>
</div></section>`;
const guide = `<section class="ling-block" id="plan"><h2>下一堂課怎麼選</h2>
<dl><dt>想學會用外語聊天</dt><dd>先找有對話練習和口語回饋的語言課。試聽時注意自己有多少機會開口。</dd>
<dt>想解釋語言的規律</dt><dd>喜歡比句子，找句法學。喜歡拆詞，找構詞學。想知道聲音怎麼發、什麼時候會變，從語音學和音韻學開始。</dd>
<dt>想研究人怎麼學語言</dt><dd>看看第二語言習得或應用語言學的課綱。找一份課堂作業，看看是分析學習者的語料、做實驗，還是設計教學活動。</dd></dl>
<p>這些公開教材可供免費自學。臺大這幾個開放式課程單元不提供修課證明，詳見${external('https://ocw.aca.ntu.edu.tw/faqs','臺大常見問題')}。本頁小題由 OTC 設計。資料核對於 <time datetime="${data.updated}">${data.updated}</time>。</p></section>`;
const behavior = `<script>
(()=>{
 const feedback = [
  ['在這個情境裡，單說「關」常讓人等著聽下文。試試在後面加「上了」，聽起來有什麼變化？','「上」交代了結果，門關好了。再試試「關了一半」，比較門最後在哪裡。','這句也自然。「一半」說明關到什麼程度，門還開著一半。'],
  ['你把 n 放在前面了。比較 mila 和 milan，新的字母出現在哪一端？','猜對了！把表示「將會」的 n 加在 suka 後面，就是 sukan。照此規則，tomi（看）會變成 tomin。','先把 mila 和 milan 共有的字母劃掉，再把剩下的部分接到 suka 後面。']
 ];
 document.querySelectorAll('.choices').forEach((group,i)=>{
   const buttons = [...group.querySelectorAll('button')];
   buttons.forEach((btn,k)=>{
    btn.setAttribute('aria-pressed','false');
    btn.addEventListener('click',()=>{
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
     const out=group.nextElementSibling;out.hidden=false;out.textContent=feedback[i][k];
    });
   });
 });
 const input=document.querySelector('.cd-search');
 function reveal(id){
   const target = document.getElementById(id);
   if(target && target.closest('.cd-grid') && target.style.display==='none'){
     input.value='';document.querySelector('.cd-tab[data-tab="all"]').click();
   }
 }
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)reveal(a.hash.slice(1));},true);
 window.addEventListener('hashchange',()=>reveal(location.hash.slice(1)));
})();
</script>`;
module.exports = function render(){
 const cards = data.resources.map(r=>({
  ...r, tab:r.group, primary:{label:'官方說明',href:r.href},
  more:`<p><b>中文摘要</b>　${r.summary}</p><p>${r.extra}</p><p><small>來源　${r.region} · ${r.title}　核對於 ${data.updated}</small></p>`
 }));
 const directory=renderCardDirectory({title:'免費自學資源',subtitle:'想接著看第一題，選「處置式：把字句」。點「詳情」可直接讀講義或找解答。',searchPlaceholder:'搜尋把字句、臺語、語奧、MIT',groupTitle:'精選教材',groups:data.groups,tabs:data.groups,cards})
  .replace('<main class="cd"','<section class="cd"').replace('</main>','</section>');
 const html=pageShell({title:data.titleZh,description:data.summaryZh,locale:'zh',lang:'zh-Hant',current:'zh',path:data.path,bodyClass:'linguistics',
 image:data.shareImageZh,imageAlt:'語言學入門｜三道語言小題、臺大公開課與臺灣語奧',imageWidth:1200,imageHeight:600,
 body:hero+'<main>'+exercises+directory+guide+'</main>'+behavior});
 const css = require('fs').readFileSync(require.resolve('./linguistics.css'),'utf8');
 return heroFacts(html,facts)
  .replaceAll('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習')
  .replace('</head>',`<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">${st.css}${st.graybar}<style>${css}</style></head>`);
};
