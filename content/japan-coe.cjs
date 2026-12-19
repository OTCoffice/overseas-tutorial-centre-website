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
.gr-main #mail{margin:12px 0}
.gr-main .gr-step h3{margin:0 0 6px}
.gr-main .gr-step p,.gr-main #mail p,.gr-main .gr-intro p{font:var(--guide-text)}
.gr-main .gr-step span{color:#957537;margin-right:8px}
.gr-main .gr-intro a{display:inline-block;font-weight:700;margin-top:6px;font-size:13px}
.gr-main .gr-script{white-space:pre-wrap;overflow-wrap:anywhere;font:400 14px/1.75 'Noto Sans CJK JP',sans-serif;padding:14px;background:#f9f6ee;color:#182d45;border-radius:6px;margin:8px 0}
.gr-main .gr-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0}
.gr-main .gr-tools button{cursor:pointer;color:white;background:#74333a;border:0;border-radius:5px;font-size:13px;padding:8px 12px}
.gr-main .gr-tools span{font:var(--guide-text)}
.gr-main #mail summary{cursor:pointer;font-weight:700;color:#74333a;font-size:14px}
.gr-main #mail details{border-top:1px solid #ddd6c3;padding-top:10px;margin-top:12px}
.gr-main #mail :lang(ja){font-family:"Noto Sans CJK JP","Yu Gothic",sans-serif}
.gr-main #directory input.cd-search{height:30px!important}
.gr-main #directory :focus-visible{outline:2px solid #ae9340;outline-offset:-3px}
@media(max-width:700px){html:root body.professional-page.gr-study:is(body,#otc-compact-layout) #hero-facts.hf-compact>a{font:var(--guide-text)!important}}
</style>`;
module.exports = function japanCoe(){
  const a=require('./japan-coe.json');
  const hero=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 日本留學</div><h1>${esc(a.name)}</h1>
    <p class="hero-sub">${esc(a.summaryZh)}</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('想請教日本留學 COE 校內代理申請的期限和補交方式。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/visa/#visa-applications">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const intro=`<section id="late" class="gr-block gr-intro"><h2>夏季考合格，能跟冬季考一起送件嗎？</h2>
    <p>只看考試季別無法判斷。學校收件、校方送交入管、入管發證各有時間安排。例如通知寫「11 月 30 日代理申請截止」，先查這一行管的是哪個步驟。即使下一批還沒送，仍要取得學校同意才能補交。寄出詢問信後，也要完成指定的交件程序。</p>
    <a href="#mail">直接複製日文詢問信 ↓</a></section>
    <div class="gr-split">${a.steps.map(([title,body],i)=>`<section class="gr-block gr-step"><h3><span>0${i+1}</span>${esc(title)}</h3><p>${esc(body)}</p></section>`).join('')}</div>`;
  const mail=`<section class="gr-block" id="mail"><h2>日文詢問信</h2>
    <p>把［ ］換成自己的資料。學校有指定主旨就沿用，原信不能回覆時用通知列出的窗口。首次詢問毋須另附護照或銀行資料，正式交件按校方指定渠道辦理。</p>
    <div class="gr-tools"><button type="button" id="copy-coe">複製日文信</button><span id="copy-state" role="status"></span></div>
    <div lang="ja" class="gr-script" id="coe-text">${esc(a.mail)}</div>
    <details id="phone"><summary>電話跟進 · 問能否補交及最遲交件日</summary><h3>先說明已寄出電郵</h3>
    <div lang="ja" class="gr-script">${esc(a.phone)}</div><h3>對方說能併入下一批時再問</h3>
    <div lang="ja" class="gr-script">${esc(a.follow)}</div><p>記下接聽部門、日期和答覆。若只聽到「確認します」，對方還要查詢，請再確認何時能收到回覆。</p></details></section>
    <script>document.getElementById('copy-coe').addEventListener('click',async()=>{
      const el=document.getElementById('coe-text'),status=document.getElementById('copy-state');
      try{await navigator.clipboard.writeText(el.textContent);status.textContent='已複製。寄出前請替換方括號內的資料。'}
      catch{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);status.textContent='已選取日文信，請使用裝置的複製功能。'}
    });</script>`;
  const cards=a.cards.map(([id,tab,region,title,badge,chips,body,href,more])=>({
    id,tab,region,title,badge,chips,
    desc:`<p class="guide-text">${esc(body)}</p>`,primary:{label:'官方說明',href},
    more:`<p><strong>官方資料中文摘要</strong></p><p>${esc(more)}</p><p>${links([[region,href]])}　核對日期 ${a.updated}</p>`
  }));
  const dir=renderCardDirectory({title:'各校期限與入管手續',subtitle:'2026 年 12 月 19 日核對。以下三校是公開例子，其他學校請查自己入學年度及錄取單位的通知。',searchPlaceholder:'搜尋校名、必着、更新',groupTitle:'官方資料',tabs:[{id:'cases',label:'校規實例'},{id:'process',label:'入管與簽證'}],cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const result=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',description:a.summaryZh,
    image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.label,bodyClass:'professional-page gr-study',shareAtBottom:true,
    body:hero+`<main class="gr-main">${intro}${mail}${dir}<p class="gr-parent"><a href="/zh/services/japan-visa/">日本簽證與在留手續 →</a></p></main>`});
  return heroFacts(result,require('./hero-facts.json')[a.path.slice(0,-1)],{cases:3,process:3})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"></head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦')
    .replace('<div class="page-utility-bar"',"<p class=\"otc-legal-note\" id=\"otc-legal-note\" style=\"max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98\">說明：OTC 負責前期準備（路線評估、文件清單、翻譯認證安排、材料整理與進度跟進）。進入正式申請或代理程序後，由專職執業律師或持牌移民顧問接手；OTC 不擔任法律代理，也不提供法律意見。</p><div class=\"page-utility-bar\"");
};
