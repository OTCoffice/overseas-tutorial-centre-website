const {pageShell}=require('../site');
const guides=require('./country-study-destinations.json');
const destinations=require('./international-transfer-destinations.json');
const {countries:careerCountries,jobs}=require('./career-navigation.cjs');
const careersByCode=new Map(careerCountries.map(c=>[c.code,c]));
const regions={
 asia:['asia','middle-east'],
 europe:['europe'],
 americas:['north-america','latin-america'],
 oceania:['oceania'],
 africa:['africa']
};
const groups=guides.map(group=>{
 const curated=new Map(group.countries.map(country=>[country.en,country]));
 const countries=destinations.filter(region=>regions[group.id].includes(region.id))
  .flatMap(region=>region.destinations)
  .map(({code,name,english,links})=>{
   const curatedNames={US:'United States',HK:'Hong Kong'};
   const guide=curated.get(curatedNames[code] ?? english) ?? {name,en:english,desc:'查閱高等教育體系與院校資料。',links};
   const countryLinks=[...guide.links];
   const career=careersByCode.get(code.toLowerCase());
   if(career){
    const internships=career.links.filter(([title])=>title.includes('實習')).length;
    const label=internships===career.links.length?'實習':internships?'求職與實習':
     career.links.every(([title])=>title==='打工度假')?'打工度假':'求職';
    countryLinks.push([career.name+label,jobs+'#'+career.id]);
   }
   if(code==='AU') countryLinks.push(['澳洲求職網站與工權','/zh/australia-job-search-coaching/']);
   return {...guide,code,links:countryLinks};
  });
 return {...group,countries};
});
const route='/zh/countries/';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const link=([label,url])=>`<a href="${esc(url)}">${esc(label)}${url.startsWith('https:')?' ↗':' →'}</a>`;
function render(){return pageShell({title:'國別留學規劃｜海外督導 OTC',current:'zh',lang:'zh-Hant',locale:'zh',path:route,description:'按亞洲、歐洲、美洲、大洋洲與非洲查閱各國留學、院校、申請與官方資料。',body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">GLOBAL STUDY DESTINATIONS</div><h1>國別留學規劃</h1><h2>五大洲・國家與地區</h2><p class="hero-sub">按目的地查閱院校、留學申請、求職與實習資料。</p><div class="actions"><a class="btn btn-primary" href="#countries-asia">選擇目的地</a><a class="btn btn-secondary" href="/zh/study-planning/">返回留學規劃</a></div></div><aside class="service-hero-panel" aria-label="留學準備"><a href="#countries-europe"><strong>國家地區</strong><span>按五大洲查閱目的地</span></a><a href="/zh/services/university-application-advisory/"><strong>選校申請</strong><span>專業、院校與申請材料</span></a><a href="/zh/services/phd-application-coaching/"><strong>博士研究</strong><span>研究方向、導師與資助</span></a><a href="/zh/services/visa-application-support/"><strong>行前準備</strong><span>簽證資料與時間安排</span></a></aside></div></div></section>
<nav class="band country-study-nav" aria-label="五大洲">${groups.map(g=>`<a href="#countries-${g.id}">${g.name}<small>${g.countries.length} 個國家／地區</small></a>`).join('')}</nav>
<main class="band country-study-main"><p class="country-study-intro">按洲查閱 204 個國家及地區。已有 OTC 專頁的目的地附中文專題，其餘可從院校名錄、主管機關或院校資料查起。</p>${groups.map((g,i)=>`<section class="country-study-region" id="countries-${g.id}"><header><span>0${i+1} · ${g.en}</span><h2>${g.name}</h2></header><div class="country-study-grid">${g.countries.map(c=>`<article id="destination-${c.code.toLowerCase()}"><h3>${esc(c.name)}</h3><small>${esc(c.en)}</small><p>${esc(c.desc)}</p><div class="country-study-links">${c.links.map(link).join('')}</div></article>`).join('')}</div></section>`).join('')}<section class="country-study-contact"><h2>留學諮詢</h2><p>提供目前學歷、意向國家、專業與預算，了解選校及申請服務。</p><a class="btn btn-primary" href="https://wa.me/447947991572">WhatsApp 諮詢</a></section></main>
<style>
@media(max-width:700px){
 html:root body:is(body,#otc-compact-layout) .services-hero .actions,
 html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-panel:not(#hero-facts){display:flex!important;flex-wrap:wrap!important;gap:4px!important}
 html:root body:is(body,#otc-compact-layout) .services-hero .actions .btn,
 html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-panel:not(#hero-facts)>a{box-sizing:border-box!important;height:22px!important;min-height:0!important;padding:0 6px!important;justify-content:center!important;white-space:nowrap!important}
 html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-panel:not(#hero-facts)>a::before{top:5px!important}
 html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-panel:not(#hero-facts)>a>strong{font-size:12px!important;font-weight:400!important}
 html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-panel:not(#hero-facts)>a>span{display:none!important}
 html:root body:is(body,#otc-compact-layout) .services-hero h1{font-size:22px!important;font-weight:700!important}
}
</style>
<style>.country-study-nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding:20px 0}.country-study-nav a{padding:14px;background:#fff7e6;border-top:3px solid #b88a2d;color:#142e45;font-weight:700}.country-study-nav a:nth-child(2){background:#eef3fb;border-color:#426397}.country-study-nav a:nth-child(3){background:#edf7f4;border-color:#39877e}.country-study-nav a:nth-child(4){background:#fff0ea;border-color:#b74732}.country-study-nav a:nth-child(5){background:#f2eef5;border-color:#78618b}.country-study-nav small{display:block;font-size:11px;font-weight:400;margin-top:5px}.country-study-main{padding:0 0 36px}.country-study-intro{font-size:14px;color:#4c596b}.country-study-region{scroll-margin-top:24px;margin:28px 0}.country-study-region header{padding:14px 20px;background:#102d46;border-bottom:3px solid #b88a2d;color:#fff}.country-study-region header span{font-size:10px;letter-spacing:.12em}.country-study-region h2{color:#fff;margin:4px 0 0;font-size:25px}.country-study-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}.country-study-grid article{min-width:0;padding:20px;background:#fff7e6;border:1px solid #ded3c4;border-top:3px solid #b88a2d;display:flex;flex-direction:column}.country-study-grid article:nth-child(4n+2){background:#eef3fb;border-top-color:#426397}.country-study-grid article:nth-child(4n+3){background:#edf7f4;border-top-color:#39877e}.country-study-grid article:nth-child(4n){background:#fff0ea;border-top-color:#b74732}.country-study-grid h3{font-size:23px;margin:0;color:#142e45}.country-study-grid small{font-size:11px;color:#745c35;margin-top:5px}.country-study-grid p{font-size:14px;line-height:1.7;color:#4c596b;margin:12px 0}.country-study-links{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:auto}.country-study-links a{font-size:13px;color:#173e59;text-decoration:underline;text-underline-offset:3px}.country-study-contact{padding:24px;background:#102d46;color:#fff}.country-study-contact h2{color:#fff}.country-study-contact p{color:#fff}@media(max-width:700px){.country-study-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.country-study-nav a:last-child{grid-column:1/-1}.country-study-grid{grid-template-columns:1fr}.country-study-grid article{padding:18px}}</style>`});}
module.exports={route,groups,render};
