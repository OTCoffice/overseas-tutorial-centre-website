const {pageShell}=require('../site');
const a=require('./diploma-to-degree-abroad.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,text)=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const uk=require('./diploma-to-degree-uk.json');
const progression='https://othm.org.uk/university-progression';
const qualifications='https://othm.org.uk/qualification/othm-level-5-';
const levelLabels={
  '4+5/Extended':'Level 4 ＋ Level 5 或 Level 5 Extended Diploma',
  '5/4+5/Extended':'Level 5 Diploma、Level 4 ＋ Level 5 或 Level 5 Extended Diploma',
  '5/Extended':'Level 5 Diploma 或 Level 5 Extended Diploma',
  '5':'Level 5（按校方審核學分）'
};
const sections=[
 ['malaysia','馬來西亞','學分減免以院校書面評估為準。'],
 ['korea','韓國插班','指定課程接受大四插班，須核對學歷和已修學分。'],
 ['masters','專升碩','先看年齡和學士要求。'],
 ['othm','OTHM 指定銜接','選擇文憑專業，再開啟「詳情」查看對口學位。'],
 ['china','中國大專','校方列明可評估的學歷，具體課程另看各區。'],
 ['london','倫敦','含外地大學倫敦校區。'],
 ['central','英格蘭中部及東部',''],
 ['north','英格蘭北部',''],
 ['south','英格蘭南部',''],
 ['wales','威爾斯及北愛爾蘭',''],
 ['online','遙距課程','修讀年期按全日制或兼讀制而異。'],
 ['partner','合作授課及大學中心','確認上課地點、授課學院及頒授學位的院校。'],
 ['limited','限定申請資格','部分只收合作院校學生、在職人士或已有在英就讀資格者。'],
 ['scotland','蘇格蘭 OTHM 插班','可申請大三，榮譽學士通常須讀至大四。'],
 ['otherDegree','普通學士及延伸修讀','核對畢業學位和修讀年期。'],
 ['transfer','其他英國入學途徑','入讀年級由學校評估。'],
 ['overseas','海外授課','英國學位在其他地區修讀。'],
 ['au','澳洲學分減免',''],['other','其他地區',''],['rules','簽證與打工','']
];
const topUpGroups=new Set(['othm','china','london','central','north','south','wales','online','partner','limited']);
const ukSchools={
 'uk-ugm-business':['University of Greater Manchester','north'],
 'uk-ugm-computing':['University of Greater Manchester','north'],
 'uk-plymouth':['University of Plymouth','china'],
 'uk-bournemouth':['Bournemouth University','china'],
 'uk-brookes':['Oxford Brookes University','china'],
 'uk-lsbu':['London South Bank University','china'],
 'uk-westminster':['University of Westminster','transfer'],
 'uk-sheffield':['University of Sheffield','transfer'],
 'uk-cardiffmet':['Cardiff Metropolitan University','transfer']
};
const existing=a.programmes.map(p=>{
 const [school,group]=ukSchools[p.id]||[null,p.subject];
 return {...p,school,group};
});
function course(c){
 const group=c.group==='abroad'?'overseas':c.group;
 const badge={online:'網上修讀',otherDegree:'學制另計',partner:'合作授課',overseas:'境外授課'};
 const degree=c.degree.match(/\b(BSc|BA|BEng|LLB)\b/i)?.[0]||'學士';
 const src=c.url.includes('ucas.com/')?'UCAS 課程資料':'課程及入學要求';
 return {
  id:'uk-course-'+c.slug,subject:group==='overseas'?'other':'uk',group,region:c.location,
  school:c.en,badge:c.badge||badge[group]||'最後一年',code:c.zh,title:c.title,
  chips:[degree,c.duration],intro:c.note,facts:[['背景',c.entry]],
  details:[['學位',c.degree],['入學要求',c.entry+'。'],['修讀安排',c.location+' · '+c.duration+'。'+c.note]],
  checked:uk.checked,sources:[[src,c.url]],url:c.url
 };
}
function pathway(s){
 const group={uk:'othm',scotland:'scotland',overseas:'overseas'}[s.kind];
 const subjects=[...new Set(s.routes.map(r=>r.subjectZh))];
 const degrees=new Set(s.routes.flatMap(r=>r.degrees));
 const mappings=subjects.map(subject=>{
   const rows=s.routes.filter(r=>r.subjectZh===subject);
   const awards=[...new Set(rows.flatMap(r=>r.degrees))];
   const titles=rows.map(r=>r.zh).join('、');
   const levels=[...new Set(rows.map(r=>levelLabels[r.level]))].join('／');
   const notes=[...new Set(rows.map(r=>r.note).filter(Boolean))].join(' ');
   return {subject,titles,levels,header:subject+' · '+rows[0].subject,awards,notes};
 });
 const sources=new Map([[s.url,s.url===progression?'OTHM 大學銜接表 · '+s.en:'校方入學要求']]);
 if(s.guide)sources.set(s.guide[1],s.guide[0]);
 const title=group==='scotland'?'大三插班':group==='overseas'?'海外校區及合作課程':s.slug==='tees'?'兒童研究（網上）':s.routes.length===1?s.routes[0].zh+' Top-up':s.routes.every(r=>r.stage==='Year 3')?'大三插班':s.routes.every(r=>r.stage==='Top-up')?'本科 Top-up':'大三插班及 Top-up';
 return {
  id:'othm-'+s.slug,subject:group==='overseas'?'other':'uk',group,school:s.en,
  region:s.location,badge:'OTHM Level 5',code:s.zh,title,
  chips:[subjects.length+' 種對口文憑',degrees.size+' 個學位方向'],intro:s.note,
  facts:[['文憑',subjects.join('、')]],mappings,links:s.links,details:[],
  checked:uk.checked,sources:[...sources].map(([url,label])=>[label,url]),url:s.url
 };
}
const entries=[...uk.progressions.map(pathway),...existing,...uk.courses.map(course)];
const topups=entries.filter(p=>topUpGroups.has(p.group));
const totalUK=new Set(topups.map(p=>p.school)).size;
const direct=entries.filter(p=>p.group==='othm');
const directions=uk.progressions.filter(s=>s.kind==='uk').reduce((n,s)=>n+new Set(s.routes.flatMap(r=>r.degrees)).size,0);
const subjectOptions=[...new Set(direct.flatMap(p=>p.mappings.map(m=>m.subject)))];
const options=items=>items.map(([value,text])=>`<option value="${esc(value)}">${esc(text)}</option>`).join('');
if(entries.some(p=>!sections.some(([id])=>id===p.group))||new Set(entries.map(p=>p.id)).size!==entries.length)throw Error('Missing group or duplicate course ID');
const card=p=>`<article class="cd-card" id="${esc(p.id)}" data-subject="${esc(p.subject)}" data-section="${p.group}"${p.school?' data-school="'+esc(p.school)+'"':''}${topUpGroups.has(p.group)?' data-topup':''}>
<div class="cd-top"><span class="cd-region">${esc(p.region)}</span><span class="cd-badge">${esc(p.badge)}</span></div>
<h3>${esc(p.code)} <span>${esc(p.title)}</span></h3>
${p.school?`<p class="uk-en" lang="en">${esc(p.school)}</p>`:''}
<div class="cd-chips">${p.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
<p class="cd-desc">${esc(p.intro)}</p>
<dl class="em-facts">${p.facts.map(([t,v])=>`<div><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${p.mappings?`<div class="uk-match" hidden></div>`:''}
<template class="cd-more"><p class="cd-source">資料中文摘要${p.school?' · '+esc(p.school):''}</p>
<p>${esc(p.intro)}</p>
${(p.mappings||[]).map(m=>`<section class="uk-path" data-award="${esc(m.subject)}"><h4>${esc(m.header)}</h4><p class="uk-level">${esc(m.levels)}</p><strong>${esc(m.titles)}</strong><ul>${m.awards.map(d=>'<li lang="en">'+(p.links[d]?link(p.links[d],d):esc(d))+'</li>').join('')}</ul>${m.notes?'<p>'+esc(m.notes)+'</p>':''}</section>`).join('')}
${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}<p class="cd-source">核對日期 ${esc(p.checked || '2026-12-02')}。${p.group==='rules'?'簽證條件及費用以主管機關最新公布為準。':'當期入學要求以校方公布為準。'}</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" ${p.url.startsWith('#')?'':'target="_blank" rel="noopener" '}aria-label="${esc(p.code+' '+p.title)}">${p.url.startsWith('#')?'預算對比':/people\.com\.cn|neogoals|globalassistant|sdlcjy|bjmyibc|easyuni|your-uni/.test(p.url)?'資料來源':'官方說明'}</a></div>
</article>`;
const guides=Object.fromEntries(a.guide.map(g=>[g.id,g]));
const courses=entries.filter(p=>p.group!=='rules');
const rules=entries.filter(p=>p.group==='rules').sort((a,b)=>a.region.localeCompare(b.region,'zh-Hant'));
const countries=[['all','全部'],['malaysia','馬來西亞'],['korea','韓國'],['uk','英國'],['au','澳洲'],['other','其他地區']];
const ukFilters=[['all','全部課程','uk-all'],['topup','大三 Top-up','uk-top-up'],['othm','OTHM Level 5','othm-level-5'],['transfer','本科插班','uk-transfer']];
const byId=new Map(sections.map(s=>[s[0],s]));
const ukMenus=[
 ['英國地區',['london','central','north','south','wales']],
 ['入學資格',['china','othm','limited']],
 ['升學途徑',['scotland','otherDegree','transfer']],
 ['授課方式',['online','partner']]
];
const groupOrder=['malaysia','korea','china','london','central','north','south','wales','othm','online','partner','limited','scotland','otherDegree','transfer','au','other','overseas','masters'];
const grid=groupOrder.map(id=>{
 const [,label,desc]=byId.get(id);
 const rows=courses.filter(p=>p.group===id);
 return `<div class="uk-group" data-group="${id}" id="section-${id}"><strong>${rows[0].subject==='uk'?'英國 · ':''}${esc(label)}</strong><span>${esc(desc)}</span><b>${rows.length} 項</b></div>`+rows.map(card).join('\n');
}).join('\n');
if (courses.some(p=>!groupOrder.includes(p.group))) throw Error('Course missing from directory');
const jump=(href,label)=>`<a href="${esc(href)}">${esc(label)} <span aria-hidden="true">→</span></a>`;
const routes=a.comparison.map(r=>`<article class="dd-route">
<div class="dd-country"><h3>${r.country}</h3><span>${r.target}</span></div>
<div class="dd-cost"><strong>${r.cost}</strong><span>${r.time}</span></div>
<p>${r.desc}</p><div class="dd-jumps">${jump(r.href,r.label)}</div></article>`).join('\n');
const costing=require('./study-work-guides.json')[a.path];
const budget=costing.rows.map(({title,text,links})=>{
 const [route,amount]=title.split('｜');
 return `<section><div><h3>${esc(route)}</h3><strong>${esc(amount)}</strong></div>
 <p>${esc(text)}<span class="dd-refs">${links.map(([name,url])=>link(url,name+' ↗')).join('')}</span></p></section>`;
}).join('\n');
const head=(n,title,more='')=>`<div class="dd-title"><h2><span aria-hidden="true">0${n}</span>${title}</h2>${more}</div>`;
const guideSection=id=>`<section id="${id}"><h3>${esc(guides[id].title)}</h3>${guides[id].desc}</section>`;
const fold=id=>`<details class="dd-fold" id="${id}"><summary>${esc(guides[id].title)}</summary>${guides[id].desc}</details>`;
const parent='/zh/services/categories/study/';
const hero=`<section class="page-hero services-hero" data-hero-size="compact" id="dd-hero" aria-label="專科出國">
<div class="band"><div class="service-hero-layout"><div class="dd-lead">
<nav aria-label="麵包屑"><a href="/zh/services/">留學服務</a> <span>›</span> <a href="${parent}">留學申請</a> <span>›</span> <a href="${parent}#transfer">轉學與插班</a></nav>
<h1>${a.name}</h1>
<p class="dd-sub">專升本與專升碩　·　學制、費用及入學要求</p>
<p class="dd-intro">預算約人民幣 15 萬元，可先比較韓國和馬來西亞。持大專、HND 或 OTHM Level 5 文憑，也可查英國 Top-up 和澳洲學分減免。</p>
<div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="返回上級：留學申請">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>
</div><aside class="service-hero-panel"></aside></div></div></section>`;
const pager=`<nav class="dd-pages" aria-label="院校目錄分頁" hidden>
<button type="button" data-step="-1">上一頁</button><label>第 <select aria-label="選擇院校目錄頁數"></select> 頁</label><span class="dd-total"></span><button type="button" data-step="1">下一頁</button></nav>`;
const finder=`<section class="dd-block" id="course-finder" tabindex="-1" aria-label="院校目錄">
${head(2,'院校目錄','<span class="dd-count" role="status" aria-live="polite"><span id="em-count">'+courses.length+'</span> 項<span id="uk-count"></span></span>')}
<div class="dd-controls">
<div class="dd-degrees" role="group" aria-label="升學目標"><strong>升學目標</strong><button type="button" id="tab-bachelor" aria-pressed="true">專升本</button><button type="button" id="tab-masters" aria-pressed="false">專升碩</button></div>
<div class="em-tabs" role="group" aria-label="升學地區">${countries.map(([id,name])=>`<button type="button" data-subject="${id}" id="tab-${id}" aria-pressed="${id==='all'}">${name}</button>`).join('')}</div>
<div class="dd-uk" id="uk-paths" role="group" aria-label="英國課程" hidden><strong>英國課程</strong>${ukFilters.map(([value,label,id])=>`<button type="button" id="${id}" data-kind="${value}" aria-pressed="${value==='all'}">${label}</button>`).join('')}</div>
<div class="em-refine">
<input id="em-search" type="search" aria-label="搜尋院校或專業" placeholder="搜尋中英文校名、專業、學歷">
<select id="uk-section" aria-label="英國課程分類" hidden><option value="all">全部英國分類</option>${ukMenus.map(([label,keys])=>`<optgroup label="${label}">${options(keys.map(k=>byId.get(k)))}</optgroup>`).join('')}</select>
<select id="uk-award" aria-label="OTHM 文憑專業" hidden><option value="all">全部 OTHM 文憑專業</option>${options(subjectOptions.map(s=>[s,s]))}</select>
<button type="button" id="em-reset">清除篩選</button>
</div>
<div id="uk-tip" hidden><p>英國 Top-up 共 ${totalUK} 所院校，同校不同校區只計一次。包括遙距、合作授課和限定生源課程。<a href="/zh/services/uk-top-up/">各科學費與英語要求 →</a></p>
<details id="othm-guide"><summary>OTHM Level 5 文憑與學分</summary>
<p>${direct.length} 所院校列有 OTHM 指定銜接，共 ${directions} 個學位及專業方向。蘇格蘭大三及海外授課另列。若課程只列 HND、基礎學位或同等資歷，須另請校方確認。</p>
<p>以商業管理為例，Level 5 Diploma 有 120 學分，Level 5 Extended Diploma 有 240 學分，涵蓋 Level 4 和 5。分開修讀兩級的學生，請一併提交兩份成績單及課程大綱。</p>
<p>${link(progression,'OTHM 銜接表')} · ${link(qualifications+'diploma-in-business-management','商管 Diploma')} · ${link(qualifications+'extended-diploma-in-business-management','商管 Extended Diploma')} · <a href="/zh/othm-qualifications/">OTC 文憑課程</a></p></details></div>
</div>
<div class="em-grid" id="course-results">${grid}</div>
<p id="em-empty" hidden>沒有符合的課程，請更換關鍵字或清除篩選。</p>
${pager}
<p class="em-checked">各項核對日期見詳情。其他院校可查 ${link('https://www.ucas.com/','UCAS')}、${link('https://www.studyinkorea.go.kr/','Study in Korea')}、${link('https://www.studyaustralia.gov.au/','Study Australia')}。</p>
</section>`;
const facts=require('./hero-facts.json')[a.path.replace(/\/$/,'')];
const {heroFacts}=require('./hero-facts.cjs');

module.exports=()=>{
 const html=pageShell({title:a.titleZh,current:'services',bodyClass:'diploma-degree-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
${hero}
<main class="em-directory cd" id="directory">
<section class="dd-block" id="routes">
<div id="budget-compare">
<div class="dd-title"><h2 id="bc-title"><span aria-hidden="true">01</span>15 萬元的升學預算</h2>${jump('#one-year-budget','費用明細與來源')}</div>
<p class="dd-caption">以下按全程學費和食宿估算，金額為人民幣。能否插班及減免學分，由院校按成績單和課程大綱評估。</p>
<div class="dd-routes">${routes}</div></div>
<div class="dd-other"><strong>其他本科途徑</strong>${jump('#uk-top-up','英國 Top-up')}${jump('#othm-level-5','OTHM 銜接')}${jump('#tab-au','澳洲學分減免')}${jump('/zh/services/overseas-degree-transfer/','海外專升本專頁')}</div>
<details class="dd-fold"><summary>${guides.routes.title}</summary>${guides.routes.desc}</details>
<div class="dd-notes">${fold('finish-first')}${fold('clinical-diploma')}</div>
</section>
${finder}
<section class="dd-block" id="one-year-budget">${head(3,'費用明細',jump('#course-finder','查院校'))}
<p>${esc(costing.intro)} 部分費用引用第三方資料。</p>
<div class="dd-breakdown">${budget}</div><p class="dd-caption">${esc(costing.note)}</p></section>
<section class="dd-block" id="work-study"><div id="tab-rules">${head(4,'簽證與打工')}</div>
${guides['work-study'].desc}<div class="em-grid" id="section-rules">${rules.map(card).join('\n')}</div></section>
<section class="dd-block" id="docs">${head(5,'申請準備')}<div class="dd-pair"><section><h3>${guides.docs.title}</h3>${guides.docs.desc}</section>${guideSection('timeline')}</div></section>
<section class="dd-block" id="service">${head(6,'代辦服務',jump('#dd-hero','回到頁首'))}
<div class="dd-pair"><section><h3>${guides.service.title}</h3>${guides.service.desc}</section>${guideSection('fee')}</div>
${guideSection('related')}</section>
<p class="otc-legal-note" id="otc-legal-note">海外督導提供升學規劃及前期資料整理。正式移民申請及法律代理由合資格律師或持牌移民顧問處理，海外督導不提供法律意見。</p>
</main>
<style id="degree-layout">

/* Keep the site header and the two-column service lead aligned with the directory. */
html:root body.diploma-degree-page #dd-hero{background:linear-gradient(112deg,#18273e,#223956);border-bottom:3px solid #b59854;padding:0!important;color:white;scroll-margin-top:var(--dd-offset,90px)}
html:root body.diploma-degree-page #dd-hero .band{box-sizing:border-box;width:100%;max-width:1120px;margin:auto;padding:24px 20px!important}
html:root body.diploma-degree-page #dd-hero .service-hero-layout{display:grid;grid-template-columns:1fr 1.1fr;align-items:center;gap:32px!important;text-align:left}
html:root body.diploma-degree-page #dd-hero :is(.dd-lead,nav,p,.actions .btn,.hf-value,.hf-note){font:400 12px/1.6 Arial,"Noto Sans TC",sans-serif!important;letter-spacing:normal!important;text-transform:none}
#dd-hero nav,#dd-hero nav a{color:#d4deeb}
#dd-hero nav span{margin:0 5px;color:#cfb774}
#dd-hero nav a:hover{text-decoration:underline}
html:root body.diploma-degree-page #dd-hero h1{font:700 27px/1.35 "Noto Serif TC","Songti TC",serif!important;color:#fff;margin:5px 0!important}
html:root body.diploma-degree-page #dd-hero .dd-sub{margin:0!important;color:#f1d38e}
html:root body.diploma-degree-page #dd-hero .dd-intro{margin:6px 0 0!important;max-width:37em;color:#f3f6fb}
html:root body.diploma-degree-page #dd-hero .actions{justify-content:flex-start;gap:5px!important;margin-top:13px!important}
html:root body.diploma-degree-page #dd-hero .actions .btn{min-width:0!important;height:28px!important;padding:0 10px!important;color:#fff;border:1px solid #9eafc2;background:transparent}
html:root body.diploma-degree-page #dd-hero .actions .btn-primary{background:#e0bd73;color:#192b43;border-color:#e0bd73}
html:root body.diploma-degree-page #dd-hero .actions .btn:hover{background:#fff;color:#192b43}
#dd-hero #hero-facts.service-hero-panel>a{background:#594c3a!important;border:1px solid #ffffff30!important;border-radius:6px;justify-content:center!important;box-sizing:border-box!important}
#dd-hero #hero-facts>a:nth-child(2),#dd-hero #hero-facts>a:nth-child(6){background:#234f50!important}
#dd-hero #hero-facts>a:nth-child(3),#dd-hero #hero-facts>a:nth-child(5){background:#603e43!important}
#dd-hero #hero-facts>a:nth-child(4){background:#364b67!important}
#dd-hero #hero-facts>a:hover{border-color:#ebd298!important;filter:brightness(1.14)}
html:root body.diploma-degree-page #dd-hero #hero-facts a .hf-value{color:white!important}
html:root body.diploma-degree-page #dd-hero #hero-facts a .hf-note{color:#ebedf0!important}
#dd-hero #hero-facts a::after{content:none!important}
.diploma-degree-page :is(#dd-hero,#directory) :focus-visible{outline:2px solid #d29737;outline-offset:3px}
.diploma-degree-page #directory{margin:auto;max-width:1120px;padding:0 20px 24px;font:13px/1.65 Arial,"Noto Sans TC",sans-serif;color:#344454;overflow-wrap:anywhere}
#directory [hidden],.diploma-degree-page .cdx-b [hidden]{display:none!important}
.diploma-degree-page #directory [id],.diploma-degree-page #directory{scroll-margin-top:var(--dd-offset,100px)}
#directory .dd-block{padding:22px 0 0}
#directory .dd-block+.dd-block{margin-top:22px;border-top:1px solid #d9d5ca}
#directory .dd-title,#directory .dd-country{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
#directory .dd-title{margin-bottom:12px}
html:root body.diploma-degree-page #directory .dd-title h2{margin:0!important;font:700 19px/1.4 "Noto Serif TC","Songti TC",serif!important;color:#1b304c}
html:root body.diploma-degree-page #directory .dd-title h2 span{font:italic 18px/1 Georgia,serif!important;margin-right:9px;color:#996a21}
#directory .dd-title a,#directory .dd-jumps a,#directory .dd-fold a,#directory .dd-pair a,#directory #related a,#directory #uk-tip a,#directory .em-checked a{font-size:12px;color:#7e3938;text-decoration:underline;text-underline-offset:3px}
#directory .dd-title a,#directory .dd-jumps a{font-weight:600;text-decoration:none}
#directory .dd-title a:hover,#directory .dd-jumps a:hover{text-decoration:underline}
#directory .dd-routes,#directory .em-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:stretch}
#directory .dd-route,#directory .cd-card{display:flex;flex-direction:column;min-width:0;gap:7px;background:#fff;border:1px solid #d9dee0;box-shadow:0 2px 5px #1c304b08;border-radius:9px;padding:14px}
#directory .dd-route{--accent:#843d3b;--wash:#f7eae5;gap:5px;padding:0 15px 12px;overflow:hidden}
#directory .dd-route:nth-child(2){--accent:#1f635c;--wash:#e5f1ec}
#directory .dd-route:nth-child(3){--accent:#395878;--wash:#e8eef6}
#directory .dd-country{padding:9px 15px;margin:0 -15px 5px;color:var(--accent);background:var(--wash);font-size:12px}
html:root body.diploma-degree-page #directory .dd-country h3{font-size:16px!important;color:inherit;margin:0!important}
#directory .dd-route strong{font-size:14px;color:#1c304b}
html:root body.diploma-degree-page #directory :is(.dd-route,.cd-card) p{margin:0!important;color:#354555}
html:root body.diploma-degree-page #directory .dd-route p.dd-lang{color:#566574;margin-top:auto!important}
#directory .dd-jumps{display:flex;gap:15px;border-top:1px solid #eeeae3;padding-top:8px;margin-top:4px}
#directory .dd-jumps a{color:var(--accent)}
#directory .dd-notes,#directory .dd-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px;align-items:start}
#directory summary{cursor:pointer}
#directory .dd-fold{padding:0 13px;background:#f2efe7;border-radius:5px}
#directory .dd-fold summary{padding:8px 0;font-weight:600;color:#394961}
#directory .dd-controls{display:flex;align-items:center;flex-wrap:wrap;column-gap:12px;row-gap:9px;background:#fff;border:1px solid #d9dee0;border-radius:8px;padding:12px}
html:root body.diploma-degree-page #directory .dd-controls .em-tabs,#directory .dd-uk{display:flex!important;flex-wrap:wrap;align-items:center;gap:5px!important;min-width:0}
#directory .dd-controls .em-tabs :is(.otc-find,.otc-group,.otc-items){display:contents!important}
#directory .em-tabs .otc-caption{display:none!important}
#directory .dd-controls #uk-paths[hidden]{display:none!important}
#directory .dd-controls .dd-uk{flex:1 0 100%;order:3;padding-top:8px;border-top:1px solid #ecebe5}
#directory .dd-uk strong{margin-right:6px;font-size:12px}
#directory .em-refine,#directory .dd-pages{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
#directory .em-refine{margin-left:auto}
#directory :is(button:not(.cdx-btn),select,input){font:400 12px/1.5 Arial,"Noto Sans TC",sans-serif;border:1px solid #ccd3d9;border-radius:5px;min-width:0;max-width:100%;background:white;color:#283c50;padding:4px 9px;min-height:30px}
#directory :is(button,select){cursor:pointer}
#directory button:not(.cdx-btn):hover{border-color:#607588}
#directory button[aria-pressed=true]{background:#203853;border-color:#203853;color:#fff}
#directory .dd-uk button[aria-pressed=true]{background:#e6f2ed;color:#17584e;border-color:#68a699}
#directory #em-search{width:220px;max-width:100%;height:30px;padding:4px 8px}
#directory #em-search::placeholder{font-size:12px}
#directory #uk-award{width:180px}
#directory #em-reset{color:#753939;background:none;border:0;padding:4px}
#directory #uk-tip{order:4;flex-basis:100%;font-size:12px;color:#485c70}
#directory #uk-tip summary{color:#7e3938;font-weight:600}
#directory .dd-count,#directory .em-checked,#directory .otc-legal-note{color:#566573;font-size:12px}
#directory .uk-group{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap;grid-column:1/-1;margin-top:12px;color:#596674;font-size:12px}
#directory .uk-group strong{color:#1c304b;font-size:14px}
#directory .uk-group b{font-weight:400;margin-left:auto}
#directory .uk-group::after{content:"";flex-basis:100%;height:1px;background:linear-gradient(to right,#b58c49 36px,transparent 36px)}
#directory .cd-card:hover{border-color:#acbac5}
#directory .cd-top{display:flex;align-items:center;justify-content:space-between;gap:6px;color:#57687a;font-size:12px}
#directory .cd-badge,#directory .cd-chips span{color:#30546c;background:#eef3f7;padding:2px 7px;font-size:12px;border-radius:4px}
#directory .cd-badge{flex-shrink:0;color:#21675e;background:#e3f2ec}
#directory :is([data-section=limited],[data-section=rules]) .cd-badge{background:#f9ece7;color:#843d3b}
html:root body.diploma-degree-page #directory .cd-card h3{font-size:16px!important;line-height:1.4!important;margin:0!important;color:#1c304b}
html:root body.diploma-degree-page #directory .cd-card h3 span{display:block;font-size:13px!important;color:#783f3e;margin-top:3px}
html:root body.diploma-degree-page #directory .cd-card .uk-en{color:#5c6c7b;line-height:1.35!important}
#directory .cd-chips{display:flex;flex-wrap:wrap;gap:4px}
#directory .cd-card .cd-desc{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;min-height:6.6em}
#directory .em-facts{margin:0 0 5px;padding:8px 0 0;border-top:1px solid #ececec}
#directory .em-facts div{display:grid;grid-template-columns:4.25em 1fr;gap:5px;font-size:12px}
#directory .em-facts dt{color:#596a79}
#directory .em-facts dd{margin:0}
#directory .uk-match{background:#f0f5f1;color:#205c51;padding:6px 8px;border-radius:4px;font-size:12px}
#directory .dd-pages{margin:16px 0 0;justify-content:center;font-size:12px}
#directory .dd-pages button:disabled{opacity:.5;cursor:default}
#directory .dd-pages select{padding:4px}
#directory #em-empty{text-align:center;padding:22px 6px}
#directory .dd-pair{background:white;border:1px solid #d9dee0;padding:14px 16px;gap:20px;border-radius:8px}
#directory .dd-pair section+section{border-left:1px solid #e5e8eb;padding-left:18px}
html:root body.diploma-degree-page #directory .dd-pair h3{margin:0 0 7px!important;color:#21675e}
#directory .dd-pair ul{padding-left:18px;margin:4px 0}
#directory #related{margin:15px 0}
.diploma-degree-page .cdx-b{overflow-wrap:anywhere}
.diploma-degree-page .uk-path{border-bottom:1px solid #dedede;padding-bottom:6px}
@media(max-width:900px){
 html:root body.diploma-degree-page #dd-hero .service-hero-layout{grid-template-columns:1fr;gap:16px!important}
 #directory .em-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 #directory .em-refine{margin-left:0}
}
@media(max-width:700px){
 html:root body.diploma-degree-page #dd-hero .band{padding:15px 14px!important}
 html:root body.diploma-degree-page #dd-hero h1{font-size:22px!important}
 html:root body.diploma-degree-page #dd-hero .actions{gap:4px!important;margin-top:9px!important}
 html:root body.diploma-degree-page #dd-hero .actions .btn,html:root body.diploma-degree-page #dd-hero #hero-facts.hf-compact>a{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:0!important;height:22px!important;width:auto!important;flex:0 0 auto!important;padding:0 6px!important}
 html:root body.diploma-degree-page #dd-hero #hero-facts.hf-compact{display:grid!important;grid-template-columns:repeat(3,max-content)!important;justify-content:start;gap:4px!important}
 html:root body.diploma-degree-page #dd-hero #hero-facts.hf-compact>a{padding-left:10px!important}
 #dd-hero #hero-facts .hf-note{display:none!important}
 html:root body.diploma-degree-page #dd-hero #hero-facts.hf-compact>a::before{top:5px!important}
 .diploma-degree-page #directory{padding:0 14px 16px}
 #directory .dd-block{padding-top:16px}
 #directory .dd-routes,#directory .dd-notes,#directory .dd-pair{grid-template-columns:minmax(0,1fr);gap:8px}
 #directory .dd-route{padding:0 12px 9px;gap:3px}
 #directory .dd-country{padding:6px 12px;margin:0 -12px 4px}
 #directory .dd-pair section+section{border:0;border-top:1px solid #e5e8eb;padding:10px 0 0}
 #directory .dd-controls{padding:9px}
 #directory .dd-controls :is(button:not(.cdx-btn),select){padding:4px 6px}
 #directory .em-refine{width:100%}
 #directory #em-search:focus{font-size:16px}
 #directory .uk-group span{flex-basis:100%;order:1}
 #directory .uk-group::after{order:2}
 #directory .uk-group span:empty{display:none}
}
@media(max-width:600px){
 #directory .em-grid{grid-template-columns:minmax(0,1fr)}
 #directory .cd-card .cd-desc{min-height:0}
}
#directory .dd-routes{grid-template-columns:repeat(4,minmax(0,1fr))}
#directory .dd-route:nth-child(4){--accent:#735421;--wash:#f4eedc}
#directory .dd-cost,#directory .dd-other,#directory .dd-degrees,#directory .dd-refs{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap;font-size:12px}
#directory .dd-cost{justify-content:space-between;margin-bottom:2px;color:#526071}
#directory .dd-cost strong{font-size:18px;color:var(--accent)}
#directory .dd-jumps{margin-top:auto}
#directory .dd-cost+p{padding-bottom:6px}
#directory .dd-other{margin:12px 0;gap:6px 18px}
#directory .dd-other a,#directory .dd-refs a{font-size:12px;color:#763638;text-decoration:underline;text-underline-offset:3px}
#directory .dd-fold table{width:100%;min-width:0;table-layout:fixed;border-collapse:collapse}
#directory .dd-fold :is(td,th){text-align:left;white-space:normal;padding:6px;background:white;color:#30445a;border-bottom:1px solid #e0dfd9}
#directory .dd-fold th{background:#e5e9ee}
#directory .dd-degrees{width:100%;gap:6px;border-bottom:1px solid #e5e6e8;padding-bottom:9px}
#directory .dd-degrees strong{margin-right:6px}
#directory .dd-caption{color:#536371}
#directory .dd-breakdown{background:#fff;border:1px solid #dddeda;border-radius:8px;overflow:hidden}
#directory .dd-breakdown section{display:grid;grid-template-columns:220px 1fr;gap:14px;padding:14px 16px}
#directory .dd-breakdown section+section{border-top:1px solid #e4e7e7}
#directory .dd-breakdown section:nth-child(even){background:#fafbf9}
#directory .dd-breakdown strong{font-size:14px;color:#843d3b}
html:root body.diploma-degree-page #directory .dd-breakdown p{margin:0!important}
html:root body.diploma-degree-page #directory .dd-breakdown h3{margin:0 0 3px!important;color:#1c304b}
#directory .dd-refs{margin-top:5px}
html:root body.diploma-degree-page #directory .dd-controls .em-tabs[hidden]{display:none!important}
@media(max-width:900px){
 #directory .dd-routes{grid-template-columns:repeat(2,minmax(0,1fr))}
 #directory .dd-breakdown section{grid-template-columns:170px 1fr}
}
@media(max-width:600px){
 #directory .dd-routes,#directory .dd-breakdown section{grid-template-columns:minmax(0,1fr)}
 #directory .dd-breakdown section{gap:6px;padding:12px}
 #directory .dd-breakdown section>div{display:flex;justify-content:space-between;align-items:baseline;gap:3px 10px;flex-wrap:wrap}
 #directory .dd-other{gap:6px 10px}
 #directory .dd-other strong{flex-basis:100%}
 #directory .dd-controls .em-tabs{column-gap:3px!important}
 #directory .dd-controls .em-tabs button{padding:3px 5px}
 #directory .dd-routes .dd-route{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px}
 #directory .dd-route .dd-country,#directory .dd-route p{grid-column:1/-1}
 #directory .dd-route .dd-cost{grid-area:3/1;justify-content:flex-start}
 #directory .dd-route .dd-jumps{grid-area:3/2;align-self:center;border:0;padding:0;margin:0}
 #directory .dd-route .dd-cost strong{font-size:16px}
}#directory #budget-compare{scroll-margin-top:max(110px,var(--dd-offset,110px))}
</style>
<script>(${directoryClient.toString()})();</script>
<script src="/assets/cd-detail.js?v=20261130b" defer></script>`});
 const withParent=html.replace('<a class="page-parent-link" href="/zh/services/">',`<a class="page-parent-link" href="${parent}">`)
   .replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習')
   .replace('</head>',`<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>
</head>`);
 return heroFacts(withParent,facts);
};

// Keep the course filters, pagination and links to old individual entries in sync.
function directoryClient(){
 const $=id=>document.getElementById(id);
 const root=$('course-finder'), q=$('em-search'), section=$('uk-section'), award=$('uk-award');
 const bachelor=$('tab-bachelor'), masters=$('tab-masters');
 const tabs=[...root.querySelectorAll('.em-tabs button')], kinds=[...root.querySelectorAll('[data-kind]')];
 const headings=[...root.querySelectorAll('[data-group]')];
 const pager=root.querySelector('.dd-pages'), pages=pager.querySelector('select');
 const normal=s=>s.normalize('NFKC').replace(/商管/g,'商業管理').replace(/商[业業]管理/g,'商業管理').replace(/会计/g,'會計').replace(/计算机/g,'計算機').replace(/大专/g,'大專').replace(/英国/g,'英國').replace(/护理/g,'護理').replace(/供应链/g,'供應鏈').replace(/韩国/g,'韓國').replace(/国际/g,'國際').replace(/机械/g,'機械').replace(/银行/g,'銀行').replace(/学/g,'學').toLowerCase().replace(/[\s·‐‑–—-]+/g,'');
 const rows=[...root.querySelectorAll('.cd-card')].map(el=>{
   const tpl=el.querySelector('template').content;
   const paths=[...tpl.querySelectorAll('.uk-path')];
   const subject=el.dataset.subject, group=el.dataset.section, topup=el.hasAttribute('data-topup');
   const tags=$('tab-'+subject).textContent+(topup?' 英國 大三 Top-up':'')+(paths.length?' OTHM Level 5':'');
   return {el,subject,group,paths,topup,tags,text:normal(el.textContent+' '+tpl.textContent+' '+tags)};
 });
 let region='all', kind='all', current=1;
 const size=6;
 const accepts=r=>(region==='all'?r.subject!=='masters':r.subject===region) &&
   (kind==='all'||(kind==='topup'&&r.topup)||(kind==='othm'&&r.group==='othm')||
    (kind==='transfer'&&['transfer','scotland'].includes(r.group)));
 function update(page=1,focusCard=null){
   const terms=q.value.trim().split(/\s+/).map(normal);
   const matches=rows.filter(r=>{
     if(!accepts(r)||(section.value!=='all'&&section.value!==r.group))return false;
     const match=r.paths.find(p=>p.dataset.award===award.value);
     if(award.value!=='all'&&!match)return false;
     const content=match?normal(r.el.dataset.school+' '+r.el.querySelector('h3').textContent+' '+r.tags+' '+match.textContent):r.text;
     return terms.every(t=>content.includes(t));
   });
   const total=matches.length, max=Math.max(1,Math.ceil(total/size));
   if(focusCard)page=Math.floor(matches.findIndex(r=>r.el===focusCard)/size)+1;
   current=Math.max(1,Math.min(page,max));
   const start=(current-1)*size, visible=new Set(matches.slice(start,start+size));
   const counts=new Map();
   for(const r of rows){
     const {el,paths,group}=r;
     el.hidden=!visible.has(r);
     if(el.hidden)continue;
     counts.set(group,(counts.get(group)||0)+1);
     if(paths.length){
       const match=paths.find(p=>p.dataset.award===award.value), box=el.querySelector('.uk-match');
       box.hidden=!match;
       el.querySelector('.em-facts').hidden=!!match;
       el.querySelector('.cd-chips').hidden=!!match;
       if(match)box.textContent=award.value+' → '+match.querySelector('strong').textContent;
       paths.forEach(p=>{p.hidden=!!match&&match!==p});
     }
   }
   for(const h of headings){
     const n=counts.get(h.dataset.group)||0;
     h.hidden=!n;
     if(n){
       const all=matches.filter(r=>r.group===h.dataset.group).length;
       h.querySelector('b').textContent=(n===all?'':'本頁 '+n+' / ')+all+' 項';
     }
   }
   $('em-empty').hidden=!!total;
   $('em-count').textContent=max>1?(start+1)+'–'+Math.min(total,start+size)+' / '+total:total;
   $('uk-count').textContent=kind!=='all'?' · '+new Set(matches.map(r=>r.el.dataset.school)).size+' 所院校':'';
   pager.hidden=max<2;
   if(pages.options.length!==max)pages.replaceChildren(...Array.from({length:max},(_,i)=>new Option(i+1,i+1)));
   pages.value=String(current);
   pager.querySelector('[data-step="-1"]').disabled=current===1;
   pager.querySelector('[data-step="1"]').disabled=current===max;
   pager.querySelector('.dd-total').textContent='共 '+max+' 頁';
 }
 function showFields(){
   const uk=region==='uk';
   $('uk-paths').hidden=$('uk-tip').hidden=!uk;
   const available=new Set(rows.filter(accepts).map(r=>r.group));
   for(const opt of section.options)opt.hidden=opt.disabled=opt.value!=='all'&&!available.has(opt.value);
   for(const g of section.querySelectorAll('optgroup'))g.hidden=!g.querySelector('option:not([hidden])');
   section.hidden=!uk||available.size<2;
   award.hidden=kind!=='othm'&&!['othm','scotland','overseas'].includes(section.value);
 }
 function select(country,filter='all',group='all',card=null){
   region=country;kind=filter;
   const isMasters=country==='masters';
   bachelor.setAttribute('aria-pressed',String(!isMasters));
   masters.setAttribute('aria-pressed',String(isMasters));
   root.querySelector('.em-tabs').hidden=isMasters;
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.subject===region)));
   kinds.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));
   section.value=country==='uk'?group:'all';
   award.value='all';
   showFields();
   update(1,card);
 }
 function showPage(page){
   update(page);
   root.focus({preventScroll:true});
   root.scrollIntoView({block:'start'});
 }
 bachelor.addEventListener('click',()=>select('all'));
 masters.addEventListener('click',()=>select('masters'));
 tabs.forEach(b=>b.addEventListener('click',()=>select(b.dataset.subject)));
 kinds.forEach(b=>b.addEventListener('click',()=>select('uk',b.dataset.kind)));
 pager.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>showPage(current+Number(b.dataset.step))));
 pages.addEventListener('change',()=>showPage(Number(pages.value)));
 q.addEventListener('input',()=>update());
 section.addEventListener('change',()=>{award.value='all';showFields();update()});
 award.addEventListener('change',()=>update());
 $('em-reset').addEventListener('click',()=>{q.value='';select('all');q.focus()});
 const offset=()=>{
   const header=document.querySelector('.site-header');
   const height=['sticky','fixed'].includes(getComputedStyle(header).position)?header.getBoundingClientRect().height:0;
   document.body.style.setProperty('--dd-offset',Math.ceil(height+10)+'px');
 };
 offset();
 if(window.ResizeObserver)new ResizeObserver(offset).observe(document.querySelector('.site-header'));
 function reveal(hash){
   let el;
   try{el=$(decodeURIComponent(hash.slice(1)))}catch{return}
   if(!el)return;
   if(root.contains(el)){
     q.value='';
     if(el===masters||el===bachelor){select(el===masters?'masters':'all');el=root}
     else if(tabs.includes(el)){select(el.dataset.subject);el=root}
     else if(kinds.includes(el)){select('uk',el.dataset.kind);el=root}
     else if(el.matches('[data-group]')){
       const group=el.dataset.group, row=rows.find(r=>r.group===group);
       if(row)select(row.subject,group==='othm'?'othm':'all',group,row.el);
     }else if(el.matches('.cd-card'))select(el.dataset.subject,'all','all',el);
     else if(el===award||el===$('othm-guide'))select('uk','othm');
     else if(['uk-tip','uk-section','uk-paths'].includes(el.id))select('uk');
     else select('all');
   }
   const d=el.closest('details');
   if(d)d.open=true;
   el.scrollIntoView({block:'start'});
 }
 document.addEventListener('click',event=>{
   const a=event.target.closest('a[href^="#"]');
   if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   if(root.contains($(a.hash.slice(1)))||a.hash===location.hash){
     event.preventDefault();
     if(a.hash!==location.hash)history.pushState(null,'',a.hash);
     reveal(a.hash);
   }
 },true);
 window.addEventListener('hashchange',()=>reveal(location.hash));
 select('all');
 if(location.hash)reveal(location.hash);
}
