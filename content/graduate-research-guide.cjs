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
.gr-main .gr-split{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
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
</style>`;
module.exports=function render(a){
  const hero=`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 碩博申請</div><h1>${esc(a.name)}</h1>
    <p class="hero-sub">${esc(a.summaryZh)}</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('我想諮詢'+a.label+'的選題與申請')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/study/#graduate-admissions">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const intro=`<section class="gr-block gr-intro"><h2>${esc(a.question)}</h2><p>${esc(a.answer)}</p></section>`;
  const cards=a.cards.map(([id,region,title,badge,chips,body,href,more,extra],i)=>({
    id,region,title,badge,chips,tab:i<a.split?'faculty':'admission',
    desc:`<p class="guide-text">${esc(body)}</p>`,primary:{label:'官方說明',href},
    more:`<p><strong>中文摘要</strong></p><p>${esc(more)}</p><p>${links([['校方來源',href],...extra])}</p><p>核對日期　${a.updated}　｜　選題示例由 OTC 擬寫，不表示教授承諾指導。</p>`
  }));
  const dir=renderCardDirectory({title:a.title,subtitle:'2026 年 12 月 19 日核對。點「詳情」看指導條件、招生限制及資料來源。選題為示例，實際名額須按入學年度確認。',searchPlaceholder:a.search,groupTitle:'教師與申請資料',tabs:[{id:'faculty',label:a.tabs[0]},{id:'admission',label:a.tabs[1]}],cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const sections=a.sections.map(([title,rows,refs],i)=>`<section class="gr-block" id="${i?'prepare':'topics'}"><h2>${esc(title)}</h2>${rows.map(([name,body])=>`<h3>${esc(name)}</h3><p>${esc(body)}</p>`).join('')}${refs.length?`<p class="gr-links">${links(refs)}</p>`:''}</section>`).join('');
  const result=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',description:a.summaryZh,
    image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.head,bodyClass:'professional-page gr-study',shareAtBottom:true,
    body:hero+`<main class="gr-main">${intro}${dir}<div class="gr-split">${sections}</div><p class="gr-parent"><a href="/zh/services/${a.parent}/">${esc(a.back)} →</a></p></main>`});
  return heroFacts(result,require('./hero-facts.json')[a.path.slice(0,-1)],{faculty:a.split,admission:cards.length-a.split})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'</head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
