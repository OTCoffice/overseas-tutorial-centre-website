// 國際轉學：卡片目錄版（2026-12-12）。資料：content/international-transfer-destinations.json
const fs=require('node:fs'),path=require('node:path');
const {pageShell}=require('../site');
const regions=require('../content/international-transfer-destinations.json');
const P='/zh/services/international-transfer/';
const SHARE='/assets/social/international-transfer-share-20261228.png',VER='v=20261228-us-style';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=code=>code==='PT'?'portugal':code.toLowerCase();
const GROUPS={
 europe:[['西歐','英愛法德荷比瑞士等','GB IE FR BE NL LU MC CH LI AT DE'],['北歐','北歐五國及波羅的海','DK FI IS NO SE EE LV LT'],['南歐','葡西義希及小國','PT ES IT MT GR SM VA AD'],['中東歐','波捷匈等歐盟成員','PL CZ SK HU SI HR RO BG'],['巴爾幹','西巴爾幹及摩爾多瓦','AL BA XK ME MK RS MD'],['東歐','俄烏白','BY RU UA']],
 'north-america':[['北美','美加墨','CA US MX']],
 oceania:[['澳紐','澳洲、紐西蘭','AU NZ'],['太平洋','太平洋島國','CK FJ KI MH FM NR NU PW PG WS SB TO TV VU']],
 asia:[['東亞','中港澳台日韓蒙','CN HK MO TW JP KR KP MN'],['東南亞','東盟各國及東帝汶','BN KH ID LA MY MM PH SG TH TL VN'],['南亞','印巴孟斯等','AF BD BT IN MV NP PK LK'],['中亞','中亞及高加索','KZ KG TJ TM UZ AM AZ GE']],
 'middle-east':[['海灣','海灣國家及葉門','BH KW OM QA SA AE YE'],['西亞','土耳其、以色列、黎凡特等','CY IR IQ IL JO LB PS SY TR']],
 'latin-america':[['南美','南美洲各國','AR BO BR CL CO EC GY PY PE SR UY VE'],['中美','中美洲','BZ CR SV GT HN NI PA'],['加勒比','加勒比海島國及地區','AG AW BS BB CU CW DM DO GD HT JM PR KN LC VC TT']],
 africa:[['北非','北非及蘇丹','DZ EG LY MA TN SD'],['西非','西非各國','BJ BF CV CI GM GH GN GW LR ML MR NE NG SN SL TG'],['中非','中部非洲','AO CM CF TD CG CD GQ GA ST'],['東非','東非及印度洋島國','BI KM DJ ER ET KE MG MU RW SC SO SS TZ UG'],['南部非洲','南非及鄰國','BW LS MW MZ NA ZA SZ ZM ZW']]};
const TAB={europe:'歐洲','north-america':'北美',oceania:'大洋洲',asia:'亞洲','middle-east':'中東','latin-america':'中南美',africa:'非洲'};
// 重點國家：轉入方式、年級、學分（不寫無出處數字）
const FEAT={
 GB:['多數一、二年級','UCAS 或直接申請','英國大學轉學多為一年級或二年級入讀（Year 2 entry），最後一年插班極少；先問目標校是否收轉學生、哪個年級，再看是否經 UCAS。','院系逐模組比對，認可後才確定年級。'],
 US:['按學分定年級','轉學申請 Transfer','美國大學設轉學申請類別（Transfer Admission），不少學校經 Common App 轉學版申請；國際生要另查英語和財力要求。','逐科評估學分，分清主修、選修與須在新校修讀的學分。',[['Common App 轉學申請','https://www.commonapp.org/transfer']]],
 CA:['按學分定年級','各省各校不同','加拿大轉學由各校自訂；卑詩省、安大略省有官方轉學分系統，可先查已修課程能否對應。','用省級轉學分系統預查，再向目標校申請正式評估。',[['卑詩省轉學分指南 BCCAT','https://www.bctransferguide.ca/'],['安大略省 ONTransfer','https://www.ontransfer.ca/']]],
 AU:['可入高年級','先修學分減免','澳洲大學按已修課程給予先修學分減免（advanced standing／credit for prior learning），批得多可直接入讀二、三年級。','直接向大學申請學分減免，附課程大綱。'],
 NZ:['可入高年級','學分認可','紐西蘭大學可按已修課程認可學分（credit recognition），入讀年級按批准學分而定。','向大學申請學分認可，附成績單及課程大綱。'],
 IE:['多由一年級','直接申請','愛爾蘭大學國際生多直接向大學申請，轉學高年級入學（advanced entry）名額少，個別課程才開放。','向院系申請豁免，以目標校書面確認為準。'],
 DE:['可入高年級','學分認定 Anrechnung','德國可申請以已修學分入讀較高學期（höheres Fachsemester）；國際生多經 uni-assist 或大學直接申請。','學校按已修課程做學分認定（Anrechnung），決定入讀學期。',[['uni-assist 國際生申請','https://www.uni-assist.de/']]],
 NL:['多由一年級','學分豁免','荷蘭大學轉學一般重新申請一年級，再向考試委員會申請已修科目豁免（exemptions）。','向考試委員會逐科申請豁免。'],
 JP:['二、三年級','編入學','日本大學設「編入学」，一般讓已修兩年或短大畢業生入讀三年級；招不招國際生看各校簡章。','校方認定已修年限和科目，確認入學後要修的學分。'],
 KR:['多入三年級','編入學 편입학','韓國大學設編入學（편입학），一般招已修滿兩年者入讀三年級；外國人編入另有招生簡章。','按各校簡章認定學分，韓語能力常是門檻。',[['Study in Korea 留學韓國','https://www.studyinkorea.go.kr/']]],
 HK:['非本地多一年級','國際／非聯招','香港非本地生轉校多經國際／非聯招重新入讀一年級，再轉學分；高年級資助名額多只限本地生。詳見 OTC 轉讀港校專頁。','錄取後按各校規則申請學分轉移或豁免。',[['OTC 轉讀港校（逐校規則）','/zh/services/hong-kong-university-transfer/']]],
 SG:['按學分定年級','轉學申請類別','新加坡公立大學設轉學申請（transfer applicants）類別，錄取後按已修課程評估學分。','按目標校轉學生規則評估學分。']};
// 逐校轉學規則：英美加澳在 content/transfer-school-rules.json，香港取自轉讀港校頁資料
const rules=require('../content/transfer-school-rules.json');
const hk=require('../content/hong-kong-university-transfer.json').programmes.filter(p=>['ugc','self'].includes(p.subject));
const ST={y:['可轉','ok'],p:['有限制','tbd'],n:['很難','no'],q:['待確認','ask']};
const APPLY='https://wa.me/447947991572?text=';
const school=(tab,s)=>{const [lab,cls]=s.tag?[s.tag,'ok']:ST[s.st];const rows=s.rows||[['入讀',s.entry],['學分',s.credit],['成績',s.grade],['注意',s.note]];
return `<article class="cd-card cd-school" data-tab="${tab}" data-st="${s.st}"><div class="itm-top"><span class="itm-code">${s.qs?'QS 2027 第 '+esc(s.qs):''}</span><span class="sr-v ${cls}">${lab}</span></div><h3 class="itm-zh">${esc(s.zh)}<span class="itm-en">${esc(s.en)}</span></h3>${s.st==='q'?'<p class="itm-route">官網未找到清楚的轉學規則。交成績單後，我們替你向招生處問。</p>':`<dl class="sr-dl">${rows.filter(r=>r[1]).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`}<div class="cd-btns"><a class="cd-p" href="${esc(s.url)}"${s.url[0]==='/'?'':' target="_blank" rel="noopener"'}>${s.url[0]==='/'?'查看專頁':s.st==='q'?'學校官網':'官方說明'}</a><a class="cd-s" href="${APPLY+encodeURIComponent('想問轉學：'+s.zh)}" target="_blank" rel="noopener">委託申請</a></div></article>`};
const hkRow=p=>{const f={};for(const [,r] of p.n.g)for(const [k,v] of r)f[k]=v;const m=/第 ([\d–]+)/.exec(p.n.mark[1]);return {zh:p.n.uni,en:p.n.uen,qs:m?m[1]:'',st:['hkust','cityu','lingnan','hsuhk','hksyu','sfu','uowchk','local-hkbu','local-eduhk','thei'].includes(p.id)?'y':'p',rows:[['入讀',f['入讀']],['成績',f['成績']],['對象',f['誰可報']],['截止',f['截止']]],url:'/zh/services/hong-kong-university-transfer/#'+p.id}};
const lists=[...rules.countries.map(c=>({id:c.id+'-schools',label:c.label,groups:c.groups})),{id:'hk-schools',label:'香港院校',groups:[['ugc','資助八大','大學教育資助委員會資助'],['self','自資院校','自資院校及演藝學院']].map(([k,label,desc])=>({label,desc,schools:hk.filter(p=>p.subject===k).map(hkRow)}))}];
const count=l=>l.groups.reduce((n,g)=>n+g.schools.length,0);
const schoolTotal=lists.filter(l=>!l.id.startsWith('us-path')).reduce((n,l)=>n+count(l),0),ask=lists.flatMap(l=>l.groups.flatMap(g=>g.schools)).filter(s=>s.st==='q').length;
const LINK={GB:'uk-schools',US:'us-schools',CA:'ca-schools',AU:'au-schools',HK:'hk-schools'};
const all=regions.flatMap(r=>r.destinations.map(d=>({...d,region:r.id})));
const by=Object.fromEntries(all.map(d=>[d.code,d]));
for(const r of regions){const codes=GROUPS[r.id].flatMap(g=>g[2].split(' '));const miss=r.destinations.filter(d=>!codes.includes(d.code));if(miss.length)throw Error('ungrouped '+miss.map(m=>m.code));for(const c of codes)if(!by[c])throw Error('unknown '+c)}
const guideOf=d=>d.links.find(([l])=>!/^(ENIC-NARIC|IAU WHED)/.test(l));
const more=(d,extra=[])=>`<template class="cd-more"><p class="cd-source">官方入口｜中文整理</p><h4>轉學途徑</h4><p>${esc(d.route)}</p><h4>學分認定</h4><p>${esc(d.credit)}</p><h4>官方查詢</h4><ul>${[...extra,...d.links].map(([t,u])=>`<li><a href="${esc(u)}"${u.startsWith('/')?'':' target="_blank" rel="noopener"'}>${esc(t)}</a></li>`).join('')}</ul><p class="cd-source">核對：2026-12-12。實際名額、年級及學分由目標院校確認。</p></template>`;
const mini=d=>{const g=guideOf(d),first=d.links[0];return `<article class="cd-card cd-mini" id="${slug(d.code)}" data-tab="${d.region}" data-code="${d.code}"><div class="itm-top"><span class="itm-code">${d.code}</span><span class="itm-tag ${g?'on':''}">${g?'有指引':'查院校'}</span></div><h3 class="itm-zh">${esc(d.name)}</h3><p class="itm-en">${esc(d.english)}</p><p class="itm-route">${esc(d.route)}</p>${more(d)}<div class="cd-btns"><a class="cd-p" href="${esc((g||first)[1])}" target="_blank" rel="noopener">官方說明</a></div></article>`};
const feat=code=>{const d=by[code],[grade,way,text,credit,extra=[]]=FEAT[code],g=extra[0]||guideOf(d)||d.links[0],internal=g[1].startsWith('/');return `<article class="cd-card cd-feat" id="feat-${slug(d.code)}" data-tab="featured"><div class="itm-top"><span class="itm-code">${d.code}</span><span class="itm-tag on">重點</span></div><h3 class="itm-zh">${esc(d.name)}<span class="itm-en">${esc(d.english)}</span></h3><div class="ft-tags"><span>${esc(grade)}</span><span>${esc(way)}</span></div><p class="ft-text">${esc(text)}</p><dl class="ft-dl"><div><dt>學分</dt><dd>${esc(credit)}</dd></div></dl>${more(d,extra)}<div class="cd-btns"><a class="cd-p" href="${esc(g[1])}"${internal?'':' target="_blank" rel="noopener"'}>${internal?'查看專頁':'官方說明'}</a>${LINK[code]?`<a class="cd-s" href="#${LINK[code]}">逐校規則</a>`:''}</div></article>`};
const sec=(id,label,desc,n)=>`<div class="cd-sec" data-tab="${id}"><h3>${label}</h3><span>${esc(desc)}</span><b>${n} 項</b></div>`;
let cards=lists.map(l=>`<span id="${l.id}"></span>`+l.groups.map(g=>sec(l.id,g.label,g.desc,g.schools.length)+g.schools.map(s=>school(l.id,s)).join('')).join('')).join('')+`<span id="destinations"></span>`+sec('featured','重點國家','十二個熱門轉學目的地',12)+Object.keys(FEAT).map(feat).join('');
for(const r of regions){cards+=`<span id="${r.id}"></span>`;for(const [label,desc,codes] of GROUPS[r.id]){const list=codes.split(' ');cards+=sec(r.id,label,desc,list.length)+list.map(c=>mini(by[c])).join('')}}
const tabs=[...lists.map(l=>[l.id,l.label]),['featured','重點國家'],...regions.map(r=>[r.id,TAB[r.id]])];
const total=all.length;
const wa='https://wa.me/447947991572?text='+encodeURIComponent('我想問國際轉學。\n現讀國家及院校：\n專業及年級：\n想轉去：');
const body=`
<section class="page-hero services-hero" data-share-image="${SHARE}?${VER}" data-share-width="1200" data-share-height="600" aria-label="國際轉學"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>國際轉學</h1><h2>${schoolTotal} 所院校逐校學分規則</h2><p class="hero-sub">英國、美國、加拿大、澳洲、香港逐校列出（美國另有州內保送通道）能入幾年級、學分最多抵多少、成績要求、哪些專業不收；另有全球 ${total} 個國家及地區的官方入口。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"><a href="#destinations"><strong>重點國家</strong><span>12 個熱門地</span></a></aside></div></div></section>
<main class="em-directory cd it-dir" id="directory">
<nav aria-label="麵包屑" class="em-crumb"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/study/">留學申請</a> / 國際轉學</nav>
<div class="em-controls"><div class="em-tabs" role="group" aria-label="地區">${tabs.map(([id,l],i)=>`<button type="button" data-tab="${id}" aria-pressed="${i?'false':'true'}">${l}</button>`).join('')}</div><input id="em-search" type="search" aria-label="搜尋" placeholder="學校、專業、國家"><select id="em-st" aria-label="轉學難度"><option value="">全部難度</option><option value="y">可轉</option><option value="p">有限制</option><option value="n">很難</option><option value="q">待確認</option></select></div>
<p class="em-tip"><strong>怎樣看</strong>「可轉」＝官網寫明收；「有限制」＝只收部分專業、年級或學生；「很難」＝名額極少或基本不收；「待確認」＝官網沒查到清楚規則，共 ${ask} 所，要向招生處問。英國一年 120 學分，等於歐洲 60 學分；美國一年約 30 學分。學分抵多少由學校逐門審，錄取前不要先退學。</p>
<div class="em-count"><h2>轉學規則</h2><span role="status" aria-live="polite"><b id="em-count">${count(lists[0])}</b> 項</span></div>
<div class="it-grid">${cards}</div><p id="em-empty" hidden>沒有符合的院校或國家。</p>
<section class="em-guides" aria-label="申請說明">
<details class="em-guide"><summary id="documents">申請材料與流程</summary><div class="em-guide-body"><section><h3>流程</h3><ol><li>確認目標校接受的申請類別、入學年級及期限。</li><li>準備正式成績單、在讀證明、已修學分、課程大綱及考核方式，按校方要求補交翻譯或認證。</li><li>確認錄取結果、可認定的必修及選修、剩餘修業時間和費用，再安排離開原校。</li></ol></section><section><h3>同校轉科</h3><p>想留在同校換主修、學位或學院，可看<a href="/zh/services/change-of-major/">轉專業與轉學院</a>。</p></section></div></details>
<details class="em-guide"><summary id="fees">免費評估與代辦</summary><div class="em-guide-body"><section><h3>費用</h3><p>初次評估免費。符合 OTC 合作院校、課程及代辦範圍的申請可免費代辦；校方申請費、翻譯及認證等第三方費用另付。其他個案先書面確認服務內容及費用。</p><p><a href="/zh/application-fees/">免費代辦與收費標準</a></p></section><section id="contact"><h3>要提供</h3><p>目前的國家、院校、專業、年級、已修學分、想轉入的地區及入學時間。</p></section></div></details>
</section></main>
<style>
.it-page .em-directory{max-width:1120px;margin:0 auto;padding:22px 20px 32px;color:#303b43;font-family:Arial,"Noto Sans TC",sans-serif;font-size:13px}
.it-page .em-crumb{font-size:13px;color:#677078;margin:0 0 14px}.it-page .em-crumb a{color:#677078}
.it-page .em-controls{display:flex;gap:12px;align-items:center;border-top:1px solid #deded8;padding-top:12px;flex-wrap:wrap}.it-page .em-tabs{display:flex;gap:5px;flex-wrap:wrap}.it-page .em-tabs button{font:inherit;font-size:12px;border:1px solid #d4d8d4;background:#fcfcfa;color:#39423d;border-radius:18px;min-height:32px;padding:5px 11px;cursor:pointer}.it-page .em-tabs button[aria-pressed="true"]{background:#1b263d;color:#fff;border-color:#1b263d}
.it-page #em-search{margin-left:auto;flex:0 1 220px;width:220px;max-width:100%;min-width:0;height:30px;padding:4px 8px;font:inherit;font-size:12px;border:1px solid #d4d8d4;border-radius:5px;background:#fff}
.it-page .em-tip{padding:8px 10px;margin:12px 0;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:4px;font-size:12px;line-height:1.6}.it-page .em-tip strong{color:#74333a;margin-right:5px}
.it-page .em-count{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.it-page .em-count h2{font-size:13px;margin:0}.it-page .em-count>span{color:#6a736d;font-size:11px}
.it-page .it-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px}
.it-page .cd-sec{grid-column:1/-1;display:flex;align-items:baseline;gap:8px;margin:14px 0 2px;position:relative;padding-bottom:6px}.it-page .cd-sec:after{content:"";position:absolute;left:0;bottom:0;width:36px;height:1px;background:#ae9340}.it-page .cd-sec h3{font-size:14px;margin:0;color:#1b263d}.it-page .cd-sec span{font-size:12px;color:#7a817b}.it-page .cd-sec b{margin-left:auto;font-size:11px;font-weight:400;color:#7a817b}
.it-page .cd-card{background:#fdfdfb;border:1px solid #d5d9d3;border-radius:6px;padding:9px;display:flex;flex-direction:column;gap:5px;min-width:0;scroll-margin-top:110px}.it-page .cd-card[hidden],.it-page .cd-sec[hidden]{display:none}
.it-page .cd-mini{grid-column:span 3}.it-page .cd-feat{grid-column:span 4;border-top:2px solid #74333a;background:#fff}
.it-page .itm-top{display:flex;justify-content:space-between;align-items:center}.it-page .itm-code{font-size:10px;color:#7a817b;letter-spacing:.06em}.it-page .itm-tag{font-size:10px;padding:1px 5px;border-radius:3px;background:#eef0f3;color:#5b6472}.it-page .itm-tag.on{background:#f7efef;color:#74333a}
.it-page h3.itm-zh{margin:0;font-size:13.5px;line-height:1.35;color:#1b263d}.it-page .cd-feat h3.itm-zh{font-size:15px}.it-page .itm-en{display:block;margin:0;font:10.5px/1.4 Georgia,serif;color:#74333a}.it-page .cd-feat .itm-en{font-size:11.5px;margin-top:2px}
.it-page .itm-route{margin:0;font-size:11.5px;line-height:1.55;color:#58615a;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;flex:1}
.it-page .ft-tags{display:flex;gap:5px;flex-wrap:wrap}.it-page .ft-tags span{font-size:11px;font-weight:600;padding:2px 7px;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:3px;color:#1b263d}
.it-page .cd-school{grid-column:span 4;background:#fff}.it-page .sr-v{font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:3px;color:#fff}.it-page .sr-v.ok{background:#2f6b4f}.it-page .sr-v.tbd{background:#8a6d1f}.it-page .sr-v.no{background:#74333a}.it-page .sr-v.ask{background:#6b7280}.it-page .cd-school h3.itm-zh{font-size:14.5px}.it-page .sr-dl{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;margin:0 0 4px;padding:7px 9px;background:#fbf9f4;border:1px solid #ece5d3;border-radius:4px;font-size:12px;line-height:1.55;flex:1;align-content:start}.it-page .sr-dl dt{color:#8a6d1f;font-weight:600;white-space:nowrap}.it-page .sr-dl dd{margin:0;color:#1b263d;overflow-wrap:anywhere}.it-page #em-st{font:inherit;font-size:12px;height:30px;padding:2px 6px;border:1px solid #d4d8d4;border-radius:5px;background:#fff;color:#39423d}
.it-page .ft-text{margin:0;font-size:12px;line-height:1.65;color:#3d474f;flex:1}.it-page .ft-dl{margin:0;font-size:11.5px;background:#fbf9f4;border:1px solid #ece5d3;border-radius:4px;padding:6px 8px}.it-page .ft-dl div{display:flex;gap:8px}.it-page .ft-dl dt{color:#ae9340;font-weight:600;flex:0 0 auto}.it-page .ft-dl dd{margin:0;color:#1b263d}
.it-page .em-guides{border-top:1px solid #d7dcd5;margin-top:22px}.it-page .em-guide{border-bottom:1px solid #d7dcd5}.it-page .em-guide summary{padding:12px 0;cursor:pointer;font-weight:600;font-size:13px;scroll-margin-top:110px}.it-page .em-guide-body{padding:0 0 12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;line-height:1.8}.it-page .em-guide-body h3{font-size:13px;margin:0 0 5px}.it-page .em-guide-body a{color:#74333a}
.it-page .cd-source{font-size:12px;color:#647080}.it-page .cdx-c,.it-page .cdx-links{display:none}.it-page .cdx-b h4{font-size:14px;margin:12px 0 4px}
@media(max-width:900px){.it-page .cd-mini{grid-column:span 4}.it-page .cd-feat,.it-page .cd-school{grid-column:span 6}}
@media(max-width:600px){.it-page .em-directory{padding:16px 12px 24px}.it-page .cd-mini{grid-column:span 6}.it-page .cd-feat,.it-page .cd-school{grid-column:1/-1}.it-page .em-guide-body{grid-template-columns:1fr}.it-page #em-search{margin-left:0}.it-page #em-search:focus{font-size:16px}}
</style>
<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>
<script>(()=>{const r=document.querySelector('.it-dir'),cards=[...r.querySelectorAll('.cd-card')],secs=[...r.querySelectorAll('.cd-sec')],q=r.querySelector('#em-search'),tabs=[...r.querySelectorAll('.em-tabs button')];let tab='uk-schools';const st=r.querySelector('#em-st');const txt=new Map(cards.map(c=>[c,(c.innerText+' '+(c.dataset.code||'')).toLowerCase()]));function up(){const t=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const v=(t?(!c.classList.contains('cd-feat')&&txt.get(c).includes(t)):c.dataset.tab===tab)&&(!st.value||c.dataset.st===st.value);c.hidden=!v;if(v)n++});secs.forEach(s=>{let e=s.nextElementSibling,any=false;while(e&&!e.classList.contains('cd-sec')){if(e.classList.contains('cd-card')&&!e.hidden)any=true;e=e.nextElementSibling}s.hidden=!any});r.querySelector('#em-count').textContent=n;r.querySelector('#em-empty').hidden=n>0}function sel(id){tab=id;tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===id)));q.value='';st.value='';st.hidden=!/-schools$/.test(id);up()}tabs.forEach(b=>b.addEventListener('click',()=>sel(b.dataset.tab)));q.addEventListener('input',()=>{st.hidden=false;up()});st.addEventListener('change',up);function hash(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const el=document.getElementById(id);if(!el)return;const d=el.closest('details');if(d){d.open=true;el.scrollIntoView();return}const c=el.matches('.cd-card')?el:(el.nextElementSibling&&el.nextElementSibling.dataset.tab?el.nextElementSibling:null);if(c){sel(c.dataset.tab);el.scrollIntoView()}}window.addEventListener('hashchange',hash);up();hash()})();</script>
<script src="/assets/cd-detail.js?v=20261226c" defer></script>`;
const html=pageShell({title:`國際轉學｜英美加澳港 ${schoolTotal} 所大學轉學規則：入讀年級、學分上限、成績要求｜海外督導 OTC`,current:'services',bodyClass:'it-page',lang:'zh-Hant',locale:'zh',path:P,description:`英國、美國、加拿大、澳洲、香港 ${schoolTotal} 所大學逐校列出能入幾年級、學分最多抵多少、成績要求和不收的專業，另附全球 ${total} 個國家及地區官方轉學入口。`,image:SHARE+'?'+VER,imageWidth:1200,imageHeight:600,imageAlt:'國際轉學',body});
fs.writeFileSync(path.join(__dirname,'..'+P+'index.html'),html);
console.log('schools:',schoolTotal,'ask:',ask,'| destinations:',total+12);
