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
.gr-main #ask{margin:12px 0}
.gr-main .gr-step h3{margin:0 0 6px}
.gr-main .gr-step p,.gr-main #ask p,.gr-main .gr-intro p{font:var(--guide-text)}
.gr-main .gr-step span{color:#957537;margin-right:8px}
.gr-main .gr-intro a{display:inline-block;font-weight:700;margin-top:6px;font-size:13px}
.gr-main .gr-script{white-space:pre-wrap;overflow-wrap:anywhere;font:var(--guide-text);padding:14px;background:#f9f6ee;color:#182d45;border-radius:6px;margin:8px 0}
.gr-main .gr-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0}
.gr-main .gr-tools button{cursor:pointer;color:white;background:#74333a;border:0;border-radius:5px;font-size:13px;padding:8px 12px}
.gr-main .gr-tools span{font:var(--guide-text)}
.gr-main #ask summary{cursor:pointer;font-weight:700;color:#74333a;font-size:14px}
.gr-main #ask details{border-top:1px solid #ddd6c3;padding-top:10px;margin-top:12px}
.gr-main #henan-guide{margin:12px 0}
.gr-main #henan-guide p{font:var(--guide-text)}
.gr-main .gr-tools button{min-height:36px}
.gr-main #ask summary{padding:4px 0;min-height:34px}
.gr-main #ask details[open] summary{color:#183148}
.gr-main #ask details{scroll-margin-top:96px}
.gr-main .gr-step>a{display:block;font:var(--guide-text);padding-top:8px}
.gr-main .gr-intro .gr-tip{display:block;margin:6px 0 0;color:#72422b}
.gr-main .gr-script{font:var(--guide-text)}
.gr-main .gr-intro p{color:#183148}
.gr-main .gr-parent{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px}
.gr-main #directory input.cd-search{height:30px!important}
.gr-main #directory :focus-visible{outline:2px solid #ae9340;outline-offset:-3px}
@media(max-width:700px){html:root body.professional-page.gr-study:is(body,#otc-compact-layout) #hero-facts.hf-compact>a{font:var(--guide-text)!important}}
</style>`;
module.exports = function koreaGroupVisa(){
  const a=require('./korea-group-visa.json');
  const hero=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 韓國入境</div><h1>${esc(a.name)}</h1>
    <p class="hero-sub">${esc(a.summaryZh)}</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('想請教韓國團體入境或留學手續，需要確認適用的材料清單。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/visa/#visa-applications">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const intro=`<section id="routes" class="gr-block gr-intro"><h2>大專畢業，現在沒有工作，可以報團嗎？</h2>
    <p>以持中國大陸普通護照赴韓觀光為例，韓國公布的團體免簽條件沒有把「河南」「大專」或「待業」列為一律排除的理由。能否參團，還要看指定旅行社是否收件、名單預審和入境審查。只憑學歷和工作狀態，無法估算通過率。</p>
    <p class="gr-tip"><strong>付訂金前先問</strong>　這團是報免簽名單，還是辦 C-3-2 團體觀光簽證？</p>
    <a href="#ask">複製完整問法 ↓</a></section>
    <div class="gr-split">${a.steps.map(([title,body],i)=>`<section class="gr-block gr-step"><h3><span>0${i+1}</span>${esc(title)}</h3><p>${esc(body)}</p>
    <a href="#${['group-plan','group-electronic','study-type'][i]}">${['核對組團條件','查簽證費減免','查學校材料'][i]} ↓</a></section>`).join('')}</div>
    <section class="gr-block" id="henan-guide"><h2>河南領區與出發日期</h2>
    <p>河南屬韓國駐武漢總領事館轄區。先分清河南是戶籍地、居住地，還是大專所在地。若三者不同，向<a href="https://www.koreavisa-wh.com/zh-CN" target="_blank" rel="noopener">武漢簽證中心</a>（<a href="tel:4008008389">4008-008-389</a>）確認受理地。</p>
    <p>請旅行社提供實際報送名單的公司全名。到<a href="${esc(a.cards[6][7])}" target="_blank" rel="noopener">領館的指定代辦機構欄</a>找團隊遊客免簽代辦旅行社通知，另查最新資格變動。普通簽證代辦名單另列。</p>
    <h3>例子 · 2027 年 1 月，三個朋友去首爾五天</h3>
    <p>三人自行訂機票和酒店，不能單憑人數使用團體免簽。若由指定旅行社按規定組團，可請對方確認能否報送名單。這項免簽已延至 <strong>2027 年 12 月 31 日</strong>，報名前要核對全團進出的班次。</p>
    <p>若旅行社辦的是 C-3-2，請另問簽證受理日期。已核對的手續費減免公告涵蓋 <strong>2026 年 7 月 1 日至 12 月 31 日</strong>受理的合資格申請。即使 12 月交了訂金，若 1 月才受理，也要另查下一期收費。</p>
    <p class="gr-links">參考 <a href="${esc(a.cards[0][7])}" target="_blank" rel="noopener">韓國政府組團計劃</a>、<a href="${esc(a.cards[2][7])}" target="_blank" rel="noopener">2027 免簽公告</a>及<a href="${esc(a.cards[4][7])}" target="_blank" rel="noopener">團體電子簽證費公告</a>。核對於 ${a.updated}。</p></section>`;
  const ask=`<section class="gr-block" id="ask"><h2>按目前情況詢問</h2>
    <p>選一段改成自己的情況。待業就如實說明。不要提供虛假在職資料，公開留言也毋須附護照、證件號碼或銀行紀錄。</p>
    ${a.questions.map(([title,q],i)=>`<details${i===0?' open':''}><summary>${esc(title)}</summary><div class="gr-script">${esc(q)}</div>
    <div class="gr-tools"><button type="button">複製問法</button><span role="status"></span></div></details>`).join('')}
    <h3>讀語學堂時，待業多久要補證明？</h3>
    <p>以中國大陸申請人辦 D-4 的校方清單為例。假設畢業至今八個月，梨花女子大學要求超過六個月者提供期間證明。漢陽大學 ERICA 的相應條款寫一年或以上。兩校還有其他入學條件，若無在職或在讀證明，先向校方問清可接受的真實紀錄。這些校規只用於入學，不能套到觀光團。</p>
    <p class="gr-links">OTC 可免費協助分辨申請類別及查找清單。旅行社收費和收件條件請直接向承辦方確認。若需另行整理材料，先確認範圍和費用。</p>
    </section><script>
    document.addEventListener('click',evt=>{
      const link=evt.target.closest('.gr-step a, #hero-facts a[data-cd-tab]');
      if(!link)return;
      const search=document.querySelector('#directory .cd-search');
      if(search){search.value='';search.dispatchEvent(new Event('input'))}
      const card=document.getElementById(link.hash.slice(1));
      if(card&&card.matches('.cd-card'))document.querySelector('#directory .cd-tab[data-tab="'+card.dataset.tab+'"]')?.click();
    },true);
    document.querySelectorAll('#ask button').forEach(btn=>btn.addEventListener('click',async()=>{
      const el=btn.closest('details').querySelector('.gr-script'),out=btn.nextElementSibling;
      try{await navigator.clipboard.writeText(el.textContent);out.textContent='已複製，請補上自己的日期和資料。'}
      catch{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);out.textContent='已選取文字，可手動複製。'}
    }));</script>`;
  const cards=a.cards.map(([id,tab,region,title,badge,chips,body,href,more])=>({
    id,tab,region,title,badge,chips,
    desc:`<p class="guide-text">${esc(body)}</p>`,primary:{label:'官方說明',href},
    more:`<p><strong>官方資料中文摘要</strong></p><p>${esc(more)}</p><p>${links([[region,href]])}　核對日期 ${a.updated}</p>`
  }));
  const dir=renderCardDirectory({title:'入境、領區與學校資料',subtitle:'2026 年 12 月 21 日核對。點「詳情」閱讀中文摘要，出發或遞交前再向承辦機構確認。',searchPlaceholder:'搜尋免簽、河南、空白期',groupTitle:'官方資料',tabs:[{id:'tour',label:'跟團觀光'},{id:'wuhan',label:'武漢領區'},{id:'study',label:'留學研修'}],cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const result=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',description:a.summaryZh,
    image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.label,bodyClass:'professional-page gr-study',shareAtBottom:true,
    body:hero+`<main class="gr-main">${intro}${ask}${dir}<p class="gr-parent"><a href="/zh/countries/south-korea/">韓國留學 →</a><a href="/zh/language-school-alliance/south-korea/">韓語學堂 →</a></p></main>`});
  return heroFacts(result,require('./hero-facts.json')[a.path.slice(0,-1)],{tour:5,wuhan:3,study:3})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"></head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦')
    .replace('<div class="page-utility-bar"',"<p class=\"otc-legal-note\" id=\"otc-legal-note\" style=\"max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98\">說明：OTC 負責前期準備（路線評估、文件清單、翻譯認證安排、材料整理與進度跟進）。進入正式申請或代理程序後，由專職執業律師或持牌移民顧問接手；OTC 不擔任法律代理，也不提供法律意見。</p><div class=\"page-utility-bar\"");
};
