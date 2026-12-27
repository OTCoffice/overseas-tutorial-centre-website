const {pageShell}=require('../site');
const {learning,careers,jobs,careerRows,learningRows,regions,countries,parents}=require('./career-navigation.cjs');
const {renderCardDirectory}=require('./card-directory.cjs');
const {heroFacts}=require('./hero-facts.cjs');
const { renderTopicNote, style: topicNoteStyle }=require('./otc-topic-notes.cjs');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const links=items=>'<div class="destination-links">'+items.map(([title,url])=>`<a href="${esc(url)}">${esc(title)}</a>`).join('')+'</div>';
const options={
  learning:[learning,'課程教學','學術輔導、語言考試與資格課程','按科目或考試名稱查找課程、教學安排與報考資料。','搜尋科目或考試'],
  careers:[careers,'求職與實習','按需求找服務','選擇海外求職、實習、履歷面試或職業資格。','搜尋國家、職位或服務'],
  'careers/jobs':[jobs,'海外求職','按國家及地區找工作','選擇目的地查看求職與簽證資料。部分地區只收錄實習案例或打工度假。','搜尋國家、地區或職種']
};
// Keep shared URLs usable after splitting the old category. Only redirect known fragments.
const legacy=`<script>(()=>{const routes={'#careers':'${jobs}','#internships':'${careers}#internships','#qualifications':'${careers}#qualifications'};function move(){const u=routes[location.hash];if(u)location.replace(u)}move();addEventListener('hashchange',move)})();</script>`;
const interactions=`<script>
(()=>{
 const root=document.getElementById('directory'), search=root.querySelector('input');
 const tabs=[...root.querySelectorAll('button[data-tab]')], cards=[...root.querySelectorAll('article[data-tab]')];
 const sections=[...root.querySelectorAll('.cd-sec')];
 const clean=s=>s.toLowerCase().replaceAll('臺','台').replace(/\\s+/g,'');
 let tab='all';
 function show(){
   const q=clean(search.value);
   let n=0;
   for(const b of tabs){const on=b.dataset.tab===tab;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
   for(const card of cards){
     const text=clean(card.textContent+' '+card.id+' '+(card.dataset.keywords||''));
     card.hidden=!(tab==='all'||card.dataset.tab===tab)||!text.includes(q);
     if(!card.hidden)n++;
   }
   for(const h of sections){
     const size=cards.filter(c=>c.dataset.sec===h.dataset.sec&&!c.hidden).length;
     h.hidden=!size; h.querySelector('em').textContent=size+' 項';
   }
   root.querySelector('.cd-count').textContent=n;
   root.querySelector('.cd-empty').style.display=n?'none':'block';
 }
 function jump(){
   const el=document.getElementById(location.hash.slice(1));
   if(!el||!root.contains(el)){tab='all';show();return}
   search.value='';tab=el.dataset.sec||'all';show();el.scrollIntoView({block:'start'});
 }
 tabs.forEach(b=>b.addEventListener('click',()=>{
   tab=b.dataset.tab;history.replaceState(null,'',location.pathname+location.search+(tab==='all'?'':'#'+tab));show();
 }));
 search.addEventListener('input',()=>{if(tab!=='all'&&search.value){tab='all';history.replaceState(null,'',location.pathname+location.search)}show()});
 addEventListener('hashchange',jump);
 document.querySelectorAll('#hero-facts a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)jump()}));
 jump();
})();
</script>`;
function countryCard(c){
  const aliases={au:'澳大利亞 Australia 澳洲求職',nz:'新西蘭 NZ',gb:'UK 英國求職 英國就業',us:'美國求職 美國就業',jp:'日本求職',it:'義大利',ae:'阿拉伯聯合大公國 杜拜',hk:'香港求職'};
  return {id:c.id,tab:c.region,group:c.region,title:c.name,region:regions[c.region],
    desc:links(c.links), keywords:[c.code,aliases[c.code],c.name+'求職',c.name+'就業',c.name+'工作',c.name+'找工作',...c.links.map(([name])=>c.name+name),c.links.some(([name])=>name.includes('實習'))?c.name+'實習':''].join(' ')};
}
function serviceCard([title,href,desc],key,heading){
  return {tab:key,group:key,title,region:heading,desc:esc(desc),primary:{label:title+' →',href}};
}
function directory(route){
 const byCountry=route===jobs;
 const rows=route===learning?learningRows:careerRows;
 const groups=byCountry?Object.entries(regions).map(([id,label])=>({id,label,anchor:id})):
   rows.map(([id,label])=>({id,label,anchor:id}));
 const cards=byCountry?countries.map(countryCard):rows.flatMap(([id,label,items])=>items.map(item=>serviceCard(item,id,label)));
 if(route===careers){
   groups.unshift({id:'overseas',label:'海外求職',anchor:'overseas'});
   for(const [region,label] of Object.entries(regions)){
     const list=countries.filter(c=>c.region===region);
     cards.push({tab:'overseas',group:'overseas',title:label,region:'按國家找工作',
       keywords:list.map(c=>c.id+' '+countryCard(c).keywords).join(' '),
       desc:links(list.map(c=>[c.name,jobs+'#'+c.id])),
       primary:{label:label+'求職與實習 →',href:jobs+'#'+region}});
   }
   cards.unshift({tab:'overseas',group:'overseas',title:'海外求職',region:'全部目的地',
     desc:'按國家找工作，查看招聘、實習和工作簽證資料。',primary:{label:'按國家找工作 →',href:jobs}});
 }
 return {groups,cards};
}
module.exports=category=>{
 const [route,title,subtitle,description,searchPlaceholder]=options[category];
 const {groups,cards}=directory(route);
 const facts=groups.map(({id,label})=>({value:label,note:'',href:id==='overseas'?jobs:'#'+id,
   count:id==='overseas'?countries.length+' 個目的地':cards.filter(c=>c.group===id).length+(route===jobs?' 個目的地':' 項')}));
 const cover=require('./service-native-headers.json')[route];
 const hero=`<section class="page-hero services-hero" data-hero-size="compact"><div class="band"><div class="service-hero-layout">
 <div><div class="eyebrow">海外督導 OTC · ${route===jobs?'求職與實習':'服務總台'}</div><h1>${title}</h1><h2>${subtitle}</h2><p class="hero-sub">${description}</p>
 <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('你好，我想查詢'+title+'。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parents[route]}" title="返回上級：${route===jobs?'求職與實習':'服務總台'}">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
 <aside class="service-hero-panel"></aside></div></div></section>`;
 const {renderCard}=require('./card-directory.cjs');
 const grid=renderCardDirectory({title:route===jobs?'國家及地區':route===careers?'按需求查找':'課程目錄',
  tabs:groups,groups,cards,searchPlaceholder,groupTitle:route===jobs?'目的地':'服務項目',
  footer:route===jobs?'實習案例列出過往查閱的職缺。最新空缺及截止日期請查閱僱主的招聘頁。':''},
  {script:'',render:c=>renderCard(c).replace('<article ',`<article data-keywords="${esc(c.keywords||'')}" `)})
  .replace('<main class="cd"','<section class="cd"').replace('</main>','</section>');
 const topicNote=route===jobs ? topicNoteStyle+renderTopicNote('taiwan') : '';
 const body=hero+'<main class="band desk-index">'+topicNote+grid+'</main>'+(route===learning?legacy:'')+interactions;
 const html=pageShell({title:title+'｜'+subtitle+'｜海外督導 OTC',path:route,body,lang:'zh-Hant',locale:'zh',current:'services',
   bodyClass:'service-desk-page career-hub',description,image:cover.image+'?'+cover.version,imageWidth:1200,imageHeight:600,imageAlt:title});
 return heroFacts(html,facts)
   .replace(/<script>\(\(\)=>\{const p=document\.getElementById\('hero-facts'\)[\s\S]*?<\/script>/,'')
   .replaceAll('<span class="hf-note"></span>','')
   .replace('</head>','<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><link rel="stylesheet" href="/assets/career-hubs.css?v=20261220"></head>').replace(/[ \t]+$/gm,'');
};
