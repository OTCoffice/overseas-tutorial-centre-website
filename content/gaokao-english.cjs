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
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero{background:linear-gradient(90deg,#10263b 94%,#74333a 94% 97%,#ae9340 97% 98%,#10263b 98%)!important}
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero .hero-sub{padding-right:5%}
}
@media(max-width:365px){
  html:root body.professional-page.gr-study:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{max-width:210px!important}
}
.gr-main .gr-step h3{margin:0 0 6px}
.gr-main .gr-step p,.gr-main .gr-block p,.gr-main .gr-plan dd{font:var(--guide-text);color:#263a4f}
.gr-main .gr-step span{color:#886728;margin-right:8px}
.gr-main .gr-intro a{font-weight:700}
.gr-main .gr-plan{margin:12px 0 6px}
.gr-main .gr-plan>div{display:grid;grid-template-columns:165px minmax(0,1fr);gap:12px;border-top:1px solid #ddd6c3;padding:10px 0}
.gr-main .gr-plan dt{font-size:14px;font-weight:700;color:#74333a}
.gr-main .gr-plan dt span{color:#6d5928;display:block;font-size:12px;font-variant-numeric:tabular-nums}
.gr-main .gr-plan dd{margin:0}
.gr-main .gr-example{scroll-margin-top:95px;padding:12px 14px;background:#f9f6ee;border-left:3px solid #ae9340;margin:10px 0;font-size:16px;line-height:1.65}
.gr-main .gr-q{padding:12px 0;border-bottom:1px solid #e5dcc5;break-inside:avoid}
.gr-main .gr-q h3{margin:0 0 6px}
.gr-main .gr-q p[lang=en]{font-size:15px;line-height:1.65}
.gr-main .gr-q summary{color:#74333a;cursor:pointer;font-weight:700;padding:8px 0;min-height:36px;font-size:13px}
.gr-main .gr-q details[open]{padding:3px 10px 10px;background:#f9f6ee;margin-top:5px}
.gr-main .gr-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0}
.gr-main .gr-tools button{cursor:pointer;color:white;background:#74333a;border:0;border-radius:5px;font-size:13px;padding:8px 12px}
.gr-main .gr-tools span{font:var(--guide-text)}
.gr-main #practice,.gr-main #game,.gr-main #next{margin:12px 0}
@media(max-width:560px){.gr-main .gr-plan>div{display:block}.gr-main .gr-plan dt span{display:inline-block;min-width:72px}.gr-main .gr-plan dt{margin-bottom:4px}}
.gr-main #directory input.cd-search{height:30px!important}
.gr-main #directory :focus-visible{outline:2px solid #ae9340;outline-offset:-3px}
@media(max-width:700px){html:root body.professional-page.gr-study:is(body,#otc-compact-layout) #hero-facts.hf-compact>a{font:var(--guide-text)!important}}
</style>`;
module.exports = function gaokaoEnglish(){
  const a=require('./gaokao-english.json');
  const hero=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 學科輔導</div><h1>${esc(a.name)}</h1>
    <p class="hero-sub">${esc(a.summaryZh)}</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('想了解高三英語家教怎樣按教材安排一節課。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/learning/#tuition">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const intro=`<section id="check" class="gr-block gr-intro"><h2>該從課本哪一頁開始？</h2>
    <p>帶一張做過的卷子和學校正在用的課本就夠了。先請學生重做兩道錯題，聽他講解做到哪一步開始猜。光看七八十分，還不知道試卷滿分、題型和失分原因。下面三種情況，選最常遇到的一種就好。</p>
    </section>
    <div class="gr-split">${a.checks.map(([title,body],i)=>`<section class="gr-block gr-step"><h3><span>0${i+1}</span>${esc(title)}</h3><p>${esc(body)}</p></section>`).join('')}</div>`;
  const plan=`<section class="gr-block" id="lesson"><h2>一段課文，60 分鐘怎麼教？</h2>
    <p>這節課假設學生能認出常用詞，卻容易把動作和人物配錯。下課前要能指出誰做了甚麼，再獨立寫對一個新句子。若學生一開始就看不懂關鍵詞，先回到<a href="#check">錯題診斷</a>選材料。</p>
    <dl class="gr-plan">${a.plan.map(([time,title,body])=>`<div><dt><span>${esc(time)} 分鐘</span>${esc(title)}</dt><dd>${esc(body)}</dd></div>`).join('')}</dl>
    <div class="gr-example" lang="en">The <strong>boy</strong> by the window <strong>helps</strong> me every day.<br>The <strong>boys</strong> by the window <strong>help</strong> me every day.</div>
    <p>板書時把 by the window 括起來。它說的是男孩在哪裏。讓學生指着 boy 或 boys，再解釋每一天都發生的動作為甚麼寫 helps 或 help。</p>
    <p><a href="#game">試玩五分鐘角色互換 ↓</a>　<a href="#practice">做隨堂練習 ↓</a></p></section>
    <section id="game" class="gr-block"><h2>五分鐘，讓學生當老師</h2>
    <p>先給學生一分鐘讀短文。家教扮演剛轉學的「我」，逐句讀下面三句話，裏面有真有假。學生每次都要用短文中的詞句說明理由。最後互換角色，請學生故意改錯一個地方，看老師能不能抓到。</p>
    <div lang="en" class="gr-example" id="reading-text">${esc(a.passage)}</div>
    ${a.game.map(([q,zh,note],i)=>`<div class="gr-q"><h3>第 ${i+1} 回合</h3><p lang="en">${esc(q)}</p><details><summary>看中文提示</summary><p>${esc(zh)}</p></details><details><summary>核對原文和追問</summary><p>${esc(note)}</p></details></div>`).join('')}
    <p>若用自己班上的課文，挑一個人物、一個動作、一個時間詞，改動其中一處就能再玩一輪。</p></section>`;
  const practice=`<section class="gr-block" id="practice"><h2>隨堂練習</h2>
    <p>OTC 原創短文，適合手邊沒有課本時使用。先做前三題，能說出理由再做第四題。</p>
    <div class="gr-tools"><button id="copy-exercises" type="button">複製學生版（不含答案）</button><span role="status" id="copy-state"></span></div>
    <p><a href="#reading-text">重看短文 ↑</a></p>
    ${a.questions.map(([title,q,answer],i)=>`<div class="gr-q"><h3>${i+1} · ${esc(title)}</h3><p class="gr-prompt"${i<2?' lang="en"':''}>${esc(q)}</p><details><summary>第 ${i+1} 題答案與講解</summary><p>${esc(answer)}</p></details></div>`).join('')}
    </section>
    <section class="gr-block" id="next"><h2>下節課怎麼接？</h2>
    <p><strong>課後五分鐘</strong>　從本週課本挑一句一般現在時的句子，圈出主語，給動詞畫線。改變主語的單複數，重寫全句。把改動讀給自己聽。</p>
    <p><strong>下次先做兩句</strong>　拿兩個沒講過的句子，讓學生獨立做。若仍看着最近的名詞選動詞，用短句再試。兩句都能解釋，就加一個 who 引導的定語從句。再下一節換成一段閱讀，讓學生標出答案依據，最後用兩句英文概述。</p>
    <p><strong>備課紀錄</strong>　每節只記一行。例如「看見 dogs 就寫 walk。遮住 with two dogs 後能改對。下次換成 The student with three books，再看能否自己找出主語。」</p>
    <p class="gr-links">教案與練習可免費使用。想按教材選段，可<a href="https://wa.me/447947991572?text=${encodeURIComponent('想按目前教材安排高三英語課。教材版本及單元是')}" target="_blank" rel="noopener">告訴我們教材版本和單元</a>，毋須提供學生姓名、學校或整份試卷。另約個別輔導前先確認課時及費用。</p></section>
    <script>document.getElementById('copy-exercises').addEventListener('click',async function(){
      const lines=[document.getElementById('reading-text').textContent,...Array.from(document.querySelectorAll('#practice .gr-prompt'),(p,i)=>(i+1)+'. '+p.textContent)];
      const out=document.getElementById('copy-state'),copy=lines.join('\\n\\n');
      try{await navigator.clipboard.writeText(copy);out.textContent='已複製短文和四道題，不含答案。'}
      catch{const field=document.createElement('textarea');field.setAttribute('aria-label','學生版練習');field.value=copy;field.rows=7;field.style.width='100%';out.textContent='請手動複製下方文字。';out.appendChild(field);field.focus();field.select()}
    });</script>`;
  const cards=a.cards.map(([id,tab,region,title,badge,chips,body,href,more])=>({
    id,tab,region,title,badge,chips,
    desc:`<p class="guide-text">${esc(body)}</p>`,primary:{label:'官方說明',href},
    more:`<p><strong>官方資料中文摘要</strong></p><p>${esc(more)}</p><p>${links([[region,href]])}　核對日期 ${a.updated}</p>`
  }));
  const dir=renderCardDirectory({title:'教學參考與試題評析',subtitle:'2026 年 12 月 19 日核對。以上時間分配和練習由 OTC 設計。下列資料說明教學和命題背景，各地考試安排以當地公告為準。',searchPlaceholder:'搜尋語法、閱讀、續寫',groupTitle:'參考資料',tabs:[{id:'teaching',label:'教學建議'},{id:'exam',label:'試題評析'}],cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const result=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',description:a.summaryZh,
    image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.label,bodyClass:'professional-page gr-study',shareAtBottom:true,
    body:hero+`<main class="gr-main">${intro}${plan}${practice}${dir}<p class="gr-parent"><a href="/zh/academic-tutoring/">學科輔導 →</a></p></main>`});
  return heroFacts(result,require('./hero-facts.json')[a.path.slice(0,-1)],{teaching:1,exam:2})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"></head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
