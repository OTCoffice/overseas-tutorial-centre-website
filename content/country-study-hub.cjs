const {pageShell}=require('../site');
const guides=require('./country-study-destinations.json');
const destinations=require('./international-transfer-destinations.json');
const {countries:careerCountries,jobs}=require('./career-navigation.cjs');
const careersByCode=new Map(careerCountries.map(c=>[c.code,c]));
const times=require('./country-study-times.json');
const route='/zh/countries/';
const cover=require('./service-native-headers.json')[route];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

// Order neighbouring destinations together, without changing the source or its transfer links.
const areas={
 asia:[
  ['東亞','JP KR HK TW CN MO MN KP'],
  ['東南亞','SG MY TH VN ID PH BN KH LA MM TL'],
  ['南亞','IN PK BD LK NP BT MV AF'],
  ['中亞','KZ KG TJ TM UZ'],
  ['西亞及高加索','AE SA QA BH KW OM YE CY IR IQ IL JO LB PS SY TR AM AZ GE']
 ],
 europe:[
  ['英國與愛爾蘭','GB IE'],
  ['西歐與中歐','FR DE NL BE AT CH LU LI MC PL CZ SK HU'],
  ['南歐','IT ES PT GR MT AD SM VA'],
  ['北歐與波羅的海','FI SE DK NO IS EE LV LT'],
  ['東歐與東南歐','RO BG SI HR RS AL BA XK ME MK MD UA BY RU']
 ],
 americas:[
  ['北美洲','US CA MX'],
  ['南美洲','BR AR CL PE CO UY EC VE BO GY PY SR'],
  ['中美洲','CR PA BZ SV GT HN NI'],
  ['加勒比海','AG AW BS BB CU CW DM DO GD HT JM PR KN LC VC TT']
 ],
 oceania:[['澳洲與紐西蘭','AU NZ'],['太平洋島嶼','FJ PG WS CK KI MH FM NR NU PW SB TO TV VU']],
 africa:[
  ['北非','EG MA DZ LY TN SD'],
  ['南部非洲','ZA BW LS MW MZ NA SZ ZM ZW'],
  ['東非與印度洋','KE TZ UG ET MU BI KM DJ ER MG RW SC SO SS'],
  ['西非','NG GH SN BJ BF CV CI GM GN GW LR ML MR NE SL TG'],
  ['中非','AO CM CF TD CG CD GQ GA ST']
 ]
};
const subjects={
 JP:[['本科與 EJU','japan-undergraduate-application'],['語言學校','japan-language-school']],
 KR:[['本科申請','korea-undergraduate-application'],['碩士申請','korea-masters-application']],
 HK:[['授課碩士','hong-kong-taught-masters'],['研究碩博','hong-kong-research-degree-application']],
 TW:[['碩士申請','taiwan-masters']],
 GB:[['大學申請','uk-university-application']],
 US:[['本科申請','us-undergraduate-application'],['碩士申請','us-masters-application']],
 IE:[['碩士申請','ireland-masters']],
 AU:[['澳洲留學','australia-study']],
 NZ:[['紐西蘭留學','new-zealand-study']],
 FI:[['本科與碩士','/zh/study-in-finland/']],
 BE:[['比利時留學規劃','/zh/countries/belgium/']]
};
const notes={
 JP:'日語授課可查 EJU 考科與校內考，英語授課可按學位和專業選校。',
 KR:'比較本科和碩士的授課語言、TOPIK 要求、學費與獎學金。',
 HK:'授課碩士可查截止日與面試，研究型碩博可比較導師與資助。',
 TW:'按申請身分查碩士入學途徑，也可查藝術與設計科系的作品集要求。',
 CN:'查教育部的高校名單，再到各校招生網核對專業和申請資格。',
 MO:'從教青局查本澳院校，再向院校確認招生對象及入學考試安排。',
 SG:'查新加坡國立大學的招生要求，或按年級比較私立學校。',
 MY:'按學費和生活費比較留學預算，再查院校與科系的入學要求。',
 TH:'查大學英語授課課程，按專業核對授課語言和申請材料。',
 IN:'以院校英文全名查學校資料，再確認校區、授課語言與學位頒發機構。',
 GB:'比較大學學費、成績與英語要求，另可查升學銜接課程與寄宿學校。',
 US:'本科可查 SAT、文書與獎學金，碩士可查申請輪次和英語要求。',
 CA:'大專院校可按課程和學費選校，中小學另按年級查申請安排。',
 DE:'查大學與音樂院校、碩博申請、APS 審核和資金準備。',
 FR:'比較高等商學院與大學課程，查 Campus France 申請程序。',
 IE:'比較授課碩士的學費、平均成績和雅思要求。',
 NL:'查英語授課課程、申請條件和入學前的住宿安排。',
 IT:'查博洛尼亞大學 Global Cultures 與北義院校的申請安排。',
 ES:'比較官方碩士與學費，另可在 RUCT 核對大學和學位登記。',
 BE:'比較荷語區與法語區的大學、學費及授課語言。',
 PT:'查高等教育總局的轉學指引，再向目標院校確認名額、資格與期限。',
 FI:'查英語授課的本科與碩士、學費及獎學金。',
 AU:'比較大學、預科、文憑銜接和 TAFE 職業教育，查 HKDSE 入學要求。',
 NZ:'按年級選中學，或比較公立大學、護理與社工課程。',
 EG:'從 Study in Egypt 查國際學生的申請程序及入學文件。',
 ZA:'查南非政府的國際學生入學指南和院校註冊程序。',
 XK:'查科索沃認證機構的院校名單，核對課程的認證範圍。'
};
const aliases={
 GB:'UK Britain 英国 England 英格蘭',US:'USA 美國 美国 美利堅',HK:'港大 港碩 港校',JP:'日文 日語 語校 研究所',
 KR:'韓文 韓語 南韓 韩国',TW:'臺灣 台湾 臺北',MO:'Macau 澳门',CN:'中國 中國內地 內地 中国大陆 北京 Beijing',
 AU:'澳大利亞 澳大利亚 澳洲 雪梨 悉尼',NZ:'新西蘭 新西兰',SG:'星加坡 新加坡',MY:'馬來亞 马来西亚 大馬',
 CA:'加拿大 加國',FR:'法国',DE:'德国',NL:'荷兰 Holland',IT:'義大利',IE:'爱尔兰',
 TH:'泰国',CH:'瑞士',XK:'Pristina',IN:'Kolkata Calcutta',AE:'UAE 阿聯酋',VN:'越南',CZ:'Czech Republic',TR:'Turkey',ZA:'南非'
};
const transfer=new Map(destinations.flatMap(g=>g.destinations).map(d=>[d.code,d]));
function country(code,curated){
 const source=transfer.get(code);
 if(!source) throw Error('Missing destination '+code);
 const {english,name}=source;
 const guide=curated.get(({US:'United States',HK:'Hong Kong'})[code]||english);
 const links=[...(guide||source).links];
 // The Spanish guide owns the RUCT link. Keep the two other directories too.
 if(code==='ES') links.push(...source.links.filter(([,url])=>!links.some(l=>l[1]===url)));
 for(const [title,path] of subjects[code]||[]){
  const url=path.startsWith('/')?path:'/zh/services/'+path+'/';
  if(!links.some(l=>l[1]===url)) links.push([title,url]);
 }
 const career=careersByCode.get(code.toLowerCase());
 if(career){
  const n=career.links.filter(([title])=>title.includes('實習')).length;
  const label=n===career.links.length?'實習':n?'求職與實習':career.links.every(([title])=>title==='打工度假')?'打工度假':'求職';
  links.push([career.name+label,jobs+'#'+career.id]);
 }
 if(code==='AU') links.push(['澳洲求職網站與工權','/zh/australia-job-search-coaching/']);
 const desc=notes[code]||guide?.desc||(
  source.links.some(([s])=>s.includes('西印度大學'))?'查西印度大學 Global Campus 的課程、招生和學分抵免安排。':
  source.links.some(([s])=>s.includes('南太平洋大學'))?'查南太平洋大學當地校區開設的課程、授課地點與入學方式。':
  source.links.some(([s])=>s.includes('ENIC-NARIC'))?'從 ENIC-NARIC 查教育主管機關，在 WHED 查院校及學位制度。':
  source.links.some(([s])=>s.includes('WHED'))?'查閱'+name+'的高等教育制度、院校名錄與轉學申請方式。':
  source.route);
 return {code,name:guide?.name||name,en:guide?.en||english,desc,links};
}
const groups=guides.map(g=>{
 const curated=new Map(g.countries.map(c=>[c.en,c]));
 const sections=areas[g.id].map(([label,codes])=>({label,countries:codes.split(' ').map(c=>country(c,curated))}));
 return {...g,sections,countries:sections.flatMap(s=>s.countries)};
});
const all=groups.flatMap(g=>g.countries);
if(all.length!==transfer.size||new Set(all.map(c=>c.code)).size!==transfer.size) throw Error('Check regional grouping');

const short={
 'IAU WHED 國別院校與教育體系':'WHED 院校名錄','ENIC-NARIC 國別資料與主管機關':'ENIC-NARIC',
 '日本 SGU／英語學位選校':'英語學位','日本大學院選校與申請規劃':'大學院','日本寒暑校':'寒暑校',
 '韓國中小學申請':'中小學','台灣本地藝術與設計升學':'藝術與設計','加拿大中小學申請':'中小學',
 '西印度大學 Global Campus 招生與抵免':'西印度大學','南太平洋大學各地校區':'南太平洋大學',
 '葡萄牙高等教育總局轉學指引':'高教總局指引','澳洲求職網站與工權':'工權與求職網站',
 'Study with New Zealand 官方':'官方留學網','Education in Ireland 官方':'官方留學網',
 'Study in Germany 官方':'官方留學網','Study in Denmark 官方':'官方留學網','Study in Austria 官方':'官方留學網',
 'Study in Finland 官方':'官方留學網','Study in Norway 官方':'官方留學網','Study in Greece 官方':'官方留學網',
 'Study in Taiwan 官方':'官方留學網','Study in Japan 官方':'Study in Japan','Study in Korea 官方':'Study in Korea',
 'Study Australia 官方':'Study Australia','法國高商五校規劃':'高等商學院','RUCT 官方學位登記':'RUCT 學位登記'
};
const work=url=>url.startsWith(jobs+'#')||url==='/zh/australia-job-search-coaching/';
function anchor([title,url],c,footer=false){
 const ext=url.startsWith('https:');
 const label=short[title]||title.replace(/ 官方$/,'').replace(new RegExp('^'+c.name+'(?=求職|實習|打工度假|私校|寒暑校)'),'');
 const cls=work(url)?' class="dest-work"':ext?' class="dest-source"':'';
 return `<a href="${esc(url)}"${cls} aria-label="${esc(c.name+' · '+title)}" title="${esc(title)}">${esc(label)}${ext?' ↗':footer?' →':''}</a>`;
}
function card(c){
 const {code,name,en,links}=c;
 const flag=Array.from(code,l=>String.fromCodePoint(127397+l.charCodeAt(0))).join('');
 const slug=code==='PT'?'portugal':code.toLowerCase();
 const primary=links.find(([,url])=>url.startsWith('https:')&&!url.includes('enic-naric'))||links[0];
 const rest=links.filter(l=>l!==primary);
 const guide=links.some(([,u])=>u.startsWith('/')&&!work(u));
 const [city,zone]=times[code]||[];
 const clock=zone?`<span class="dest-clock" data-zone="${zone}" hidden>${esc(city)} <time></time></span>`:'';
 return `<article id="destination-${code.toLowerCase()}">
<div class="dest-title" data-code="${code}" data-alias="${esc(aliases[code]||'')}" data-guide="${guide}">
<span class="dest-flag" aria-hidden="true">${flag}</span><div><h3>${esc(name)}</h3><small lang="en">${esc(en)}</small></div>
<button type="button" class="dest-save" aria-label="收藏${esc(name)}" aria-pressed="false" title="收藏${esc(name)}" hidden><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/></svg></button></div>
<div class="dest-meta">${clock}<span>${links.length+1} 項資料</span></div>
<p>${esc(c.desc)}</p><div class="country-study-links">${rest.map(l=>anchor(l,c)).join('')}</div>
<div class="dest-actions">${anchor(primary,c,true)}${anchor(['轉學與抵免','/zh/services/international-transfer/#'+slug],c,true)}</div>
</article>`;
}
function region(g){
 return `<section id="countries-${g.id}" class="country-study-region" aria-label="${g.name}">
${g.sections.map(s=>`<section class="dest-section"><div class="dest-heading"><h2>${s.label}</h2><span>${g.name}</span><small>${s.countries.length} 個目的地</small><a href="#destinations" aria-label="返回目的地目錄">↑ 目錄</a></div>
<div class="country-study-grid">${s.countries.map(card).join('\n')}</div></section>`).join('\n')}</section>`;
}
function continent(g){
 return `<a href="#countries-${g.id}" data-region="${g.id}">
<svg aria-hidden="true" viewBox="0 0 100 100"><use href="/assets/country-globes.svg#${g.id}" width="100" height="100"/></svg>
<span><strong>${g.name}</strong><small>${g.countries.length} 個<span>目的地</span></small></span></a>`;
}
function render(){
 const html=pageShell({
  title:'國別留學規劃｜海外督導 OTC',current:'zh',lang:'zh-Hant',locale:'zh',path:route,shareAtBottom:true,
  description:'按亞洲、歐洲、美洲、大洋洲與非洲查閱各國留學、院校、申請與官方資料。',
  image:cover.image+'?'+cover.version,imageWidth:cover.width,imageHeight:cover.height,imageAlt:cover.title+'｜五大洲院校與申請資料',
  bodyClass:'study-atlas',body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">GLOBAL STUDY DESTINATIONS</div><h1>留學國家</h1><h2>五大洲・${all.length} 個國家及地區</h2>
<p class="hero-sub">按目的地查院校、入學申請、轉學與實習資料。</p>
<div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/study-planning/" title="返回上級：留學規劃">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
<aside class="service-hero-panel" aria-label="留學準備"><a href="#destinations"><strong>國家地區</strong><span>選擇目的地</span></a><a href="/zh/services/university-application-advisory/"><strong>選校申請</strong><span>專業、院校與申請材料</span></a><a href="/zh/services/phd-application-coaching/"><strong>博士研究</strong><span>研究方向、導師與資助</span></a><a href="/zh/services/visa-application-support/"><strong>行前準備</strong><span>簽證資料與時間安排</span></a></aside></div></div></section>
<main class="band country-study-main" id="destinations">
<nav class="country-study-nav" aria-label="按洲篩選">${groups.map(continent).join('\n')}</nav>
<div class="dest-controls" hidden>
<label class="dest-search"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" autocomplete="off" aria-label="搜尋國家、地區、城市或課程" placeholder="搜尋國家、城市或課程"></label>
<div class="dest-options" role="group" aria-label="篩選目的地">
<button type="button" data-reset>全部</button><button type="button" data-kind="study" aria-pressed="false">留學專題</button>
<button type="button" data-kind="career" aria-pressed="false">求職實習</button>
<button type="button" data-kind="saved" aria-pressed="false">我的收藏 <b>0</b></button></div>
<span class="dest-count" role="status" aria-live="polite"></span></div>
<div class="dest-empty" hidden><p></p><button type="button" data-reset>顯示全部目的地</button></div>
${groups.map(region).join('\n')}
<div class="dest-end"><a href="#destinations">↑ 返回目的地目錄</a><a href="/zh/study-planning/">返回留學規劃</a></div>
</main>`});
 return html.replace('class="page-parent-link" href="/zh/">返回中文首頁','class="page-parent-link" href="/zh/study-planning/">返回留學規劃').replace('</head>',`<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">
<link rel="stylesheet" href="/assets/country-study.css?v=20261220">
<script defer src="/assets/country-study.js?v=20261220"></script>
</head>`);
}
module.exports={route,groups,render};
