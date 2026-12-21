const { addGuide } = require('./study-work-guide.cjs');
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
 ['malaysia','馬來西亞','專科畢業多插大二，英語授課。'],
 ['korea','韓國插班','雙語項目可插大四，一年拿學士。'],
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
const tabs=[['all','全部'],['malaysia','馬來西亞'],['korea','韓國'],['masters','專升碩'],['uk','英國'],['topup','英國大三 Top-up'],['othm','OTHM Level 5'],['au','澳洲'],['other','其他地區'],['rules','簽證打工']];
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
${(p.mappings||[]).map(m=>`<section class="uk-path" data-award="${esc(m.subject)}"><h4>${esc(m.header)}</h4><p class="uk-level">${esc(m.levels)}</p><strong>${esc(m.titles)}</strong><ul>${m.awards.map(d=>'<li lang="en">'+(p.links[d]?link(p.links[d],d):esc(d))+'</li>').join('')}</ul>${m.notes?'<p>'+esc(m.notes)+'</p>':''}</section>`).join('')}
${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}<p class="cd-source">核對日期 ${esc(p.checked || '2026-12-02')}。中文摘要供參考，當期入學要求以校方公布為準。</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" ${p.url.startsWith('#')?'':'target="_blank" rel="noopener" '}aria-label="${esc(p.code+' '+p.title)}">${p.url.startsWith('#')?'預算對比':/people\.com\.cn|neogoals|globalassistant|sdlcjy|bjmyibc|your-uni/.test(p.url)?'資料來源':'官方說明'}</a></div>
</article>`;
const grid=sections.map(([id,label,desc])=>{
 const rows=entries.filter(p=>p.group===id);
 if(!rows.length)return '';
 return `<div class="uk-group" data-group="${id}" id="section-${id}"><h2>${label}</h2><span>${desc}</span><b>${rows.length} 項</b></div>`+rows.map(card).join('\n');
}).join('\n');
const groups=[['plan','路線比較'],['apply','材料時程'],['service','申請服務']];
const guide=groups.map(([tab,title])=>`<details class="em-guide"><summary>${title}</summary><div class="em-guide-body">${a.guide.filter(c=>c.tab===tab).map(c=>`<section id="${c.id}"><h3>${esc(c.title)}</h3>${c.desc}${c.primary?`<p>${link(c.primary.href,c.primary.label)}</p>`:''}</section>`).join('')}</div></details>`).join('');
// 預算算法放在四條路線對比之後
function placeBudget(html){
 const m=html.match(/<details class="swg" id="one-year-budget">[\s\S]*?<\/details>\s*<script>[\s\S]*?<\/script>/),end='算法和資料來源</a></p></section>';
 if(!m||!html.includes(end))throw Error('Budget section missing');
 return html.replace(m[0],'').replace(end,()=>end+'\n'+m[0]);
}
module.exports=()=>placeBudget(addGuide(pageShell({title:a.titleZh,current:'services',bodyClass:'diploma-degree-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<main class="em-directory cd" id="directory">
<header class="em-heading"><div><p class="em-kicker">OTC · 本科轉學</p><h1>${a.name}<span>馬來西亞、韓國專升本 · 專升碩 · 英國 Top-up</span></h1></div><a class="em-catalogue" href="#routes">路線比較 ↓</a></header>
<p class="em-intro">預算 15 萬左右，先比較馬來西亞和韓國。英國、澳洲及 OTHM Level 5 銜接課程列在後面。</p>
<section class="bc" id="budget-compare" aria-labelledby="bc-title"><h2 id="bc-title">人民幣 15 萬，專升本還是專升碩？</h2>
<p class="bc-lead">一年內想拿學歷，先看韓國專升本。想讀到碩士，未滿 30 歲要先補本科，兩年約 15–20 萬。</p>
<div class="bc-grid">
<article class="ok"><p class="bc-tag">專升本 · 15 萬內</p><h3>韓國一年制</h3><strong>約 7–10 萬</strong><dl><div><dt>時間</dt><dd>1 年，拿學士</dd></div><div><dt>條件</dt><dd>三年制全日制專科，專業對口</dd></div><div><dt>語言</dt><dd>中韓雙語，入學免韓語成績</dd></div><div><dt>適合</dt><dd>想快、想省，回國先補本科</dd></div></dl><a href="#tab-korea">看韓國學校</a></article>
<article class="mid"><p class="bc-tag">專升本 · 每年 15 萬內</p><h3>馬來西亞兩年</h3><strong>兩年約 12–21 萬</strong><dl><div><dt>時間</dt><dd>約 2 年，拿學士</dd></div><div><dt>條件</dt><dd>專科畢業，獲准減免約 1 年學分</dd></div><div><dt>語言</dt><dd>英語授課</dd></div><div><dt>適合</dt><dd>想練英語，或專科只有兩年</dd></div></dl><a href="#tab-malaysia">看馬來西亞學校</a></article>
<article class="mid"><p class="bc-tag">專升碩 · 每年 15 萬內</p><h3>先本後碩</h3><strong>兩年約 15–20 萬</strong><dl><div><dt>時間</dt><dd>韓國本科 1 年＋馬來西亞碩士 1 年</dd></div><div><dt>條件</dt><dd>先拿學士，再交英語成績申請碩士</dd></div><div><dt>學歷</dt><dd>本科、碩士各一個學位</dd></div><div><dt>適合</dt><dd>未滿 30 歲，想讀到碩士</dd></div></dl><a href="#tab-masters">看碩士銜接</a></article>
<article class="no"><p class="bc-tag">專升碩 · 有年齡門檻</p><h3>專科直讀碩士</h3><strong>約 8–15 萬</strong><dl><div><dt>時間</dt><dd>馬來西亞約 1–1.5 年</dd></div><div><dt>條件</dt><dd>滿 30 歲，有相關工作經驗，通過評核</dd></div><div><dt>學歷</dt><dd>只有碩士，中間缺本科</dd></div><div><dt>適合</dt><dd>年資夠、不看重本科學歷的在職人士</dd></div></dl><a href="#ms-apel">看申請條件</a></article>
</div><p class="bc-note">估算含學費和食宿，未計機票及個人消費。<a href="#one-year-budget">算法和資料來源</a></p></section>
<div class="em-controls" id="course-finder"><div class="em-tabs" role="group" aria-label="項目分類">${tabs.map(([id,name])=>`<button type="button" data-subject="${id}" id="${id==='othm'?'othm-level-5':id==='topup'?'uk-top-up':'tab-'+id}" aria-pressed="${id==='all'}">${name}</button>`).join('')}</div></div>
<div class="em-refine">
<input id="em-search" type="search" aria-label="搜尋項目" placeholder="中英文校名、專業、學歷">
<select id="uk-section" aria-label="地區及課程類別"><option value="all">全部地區及類別</option>${options(sections.map(([v,l])=>[v,l]))}</select>
<select id="uk-award" aria-label="OTHM 文憑專業"><option value="all">OTHM 文憑專業</option>${options(subjectOptions.map(s=>[s,s]))}</select>
<button type="button" id="em-reset">清除篩選</button>
</div>
<div class="em-tip" id="uk-tip"><strong>英國大三 Top-up</strong>收錄 ${totalUK} 所院校，含網課、合作授課及限定生源課程。同一大學不同校區合併計算。其中 ${direct.length} 所由 OTHM 或校方列明銜接要求，涵蓋 ${directions} 個學位及專業方向。其他課程須個別審核。<a href="/zh/services/uk-top-up/">英國各科學費與英語要求</a>
<details id="othm-guide"><summary>OTHM Level 5 文憑與學分</summary>
<p>以商業管理為例，Level 5 Diploma 有 120 學分，Level 5 Extended Diploma 有 240 學分，涵蓋 Level 4 和 5。分開修讀兩級的學生，請一併提交兩份成績單及課程大綱。</p>
<p>在「OTHM 文憑專業」選擇已修專業，可查看各校對應的學位。課程只列 HND、基礎學位或同等資歷時，須另請校方確認。蘇格蘭大三及海外授課另列，未計入上述數字。</p>
<p>${link(progression,'OTHM 銜接表')} · ${link(qualifications+'diploma-in-business-management','商管 Diploma')} · ${link(qualifications+'extended-diploma-in-business-management','商管 Extended Diploma')} · <a href="/zh/othm-qualifications/">OTC 文憑課程</a></p></details></div>
<div class="em-count"><h2>院校與政策</h2><span role="status" aria-live="polite"><b id="em-count">${entries.length}</b> / ${entries.length} 項<span id="uk-count"></span></span></div>
<div class="em-grid">${grid}</div><p id="em-empty" hidden>沒有符合的項目，請調整條件或清除篩選。</p>
<p class="em-checked">各項核對日期見詳情 · 入讀年級與學分按各校公開頁面，最終以個人評估及錄取通知為準。更多院校見 <a href="https://www.ucas.com/" target="_blank" rel="noopener">UCAS</a>、<a href="https://www.studyinkorea.go.kr/" target="_blank" rel="noopener">Study in Korea</a>、<a href="https://www.studyaustralia.gov.au/" target="_blank" rel="noopener">Study Australia</a>。</p>
<section class="em-guides" aria-label="共用申請說明">${guide}</section>
</main>
<style>
.diploma-degree-page .bc{margin:14px 0 16px;scroll-margin-top:110px}.diploma-degree-page .bc h2{font-size:17px;line-height:1.4;margin:0 0 4px;color:#1b263d}
.diploma-degree-page .bc-lead{margin:0 0 10px;font-size:13px;line-height:1.7;color:#4d5862}
.diploma-degree-page .bc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.diploma-degree-page .bc article{display:flex;flex-direction:column;min-width:0;padding:11px;background:#fbf9f4;border:1px solid #e4dcc8;border-top:2px solid #ae9340;border-radius:6px}
.diploma-degree-page .bc article.ok{border-top-color:#2f6b4f}.diploma-degree-page .bc article.no{border-top-color:#74333a}
.diploma-degree-page .bc-tag{margin:0;font-size:11px;color:#6d5a1d}.diploma-degree-page .bc .ok .bc-tag{color:#2f6b4f}.diploma-degree-page .bc .no .bc-tag{color:#74333a}
.diploma-degree-page .bc h3{margin:2px 0;font-size:15px;line-height:1.4;color:#1b263d}.diploma-degree-page .bc strong{font-size:16px;line-height:1.4;color:#74333a}
.diploma-degree-page .bc dl{margin:7px 0 9px;font-size:12px;line-height:1.6}.diploma-degree-page .bc dl>div{display:flex;gap:7px;padding:3px 0;border-top:1px solid #ece6d8}.diploma-degree-page .bc dt{flex:0 0 26px;color:#6b7078}.diploma-degree-page .bc dd{margin:0;min-width:0;color:#26334a}
.diploma-degree-page .bc a{color:#74333a;text-decoration:underline;font-size:12px}.diploma-degree-page .bc article>a{margin-top:auto}.diploma-degree-page .bc-note{margin:7px 0 0;font-size:11px;color:#647080}.diploma-degree-page .bc-note a{font-size:11px}
@media(max-width:900px){.diploma-degree-page .bc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.diploma-degree-page .bc-grid{grid-template-columns:1fr}}
</style>
<style>
.diploma-degree-page .em-directory{max-width:1120px;margin:0 auto;padding:22px 20px 32px;color:#303b43;font-family:Arial,"Noto Sans TC",sans-serif;font-size:13px}
.em-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;border-left:3px solid #74333a;padding-left:12px}.em-heading h1{font-size:24px;line-height:1.35;margin:0;color:#1b263d}.em-heading h1 span{display:block;font-size:12px;font-weight:400;color:#677078;margin-top:3px}.em-kicker{margin:0 0 3px;font-size:10px;letter-spacing:.08em;color:#68756c}.em-catalogue{white-space:nowrap;font-size:12px;color:#44514a}.em-intro{margin:12px 0;color:#606970;font-size:12px}
.em-controls{display:flex;gap:12px;align-items:center;border-top:1px solid #deded8;padding-top:12px}.em-tabs{display:flex;gap:5px;flex-wrap:wrap}.em-tabs button,.em-refine select,.em-refine button,#em-search{font:inherit;font-size:12px;border:1px solid #d4d8d4;background:#fcfcfa;color:#39423d;border-radius:5px;min-height:34px;padding:6px 10px}.em-tabs button{border-radius:18px;cursor:pointer}.em-tabs button[aria-pressed="true"]{background:#344139;color:#fff;border-color:#344139}#em-search{margin-left:auto;flex:0 1 220px;min-width:0;width:220px;max-width:100%;min-height:30px;height:30px;padding:4px 8px;font-size:12px;line-height:20px}#em-search::placeholder{font-size:12px}.em-refine{display:flex;gap:7px;align-items:center;margin:8px 0 10px}.em-refine button{background:transparent;border-color:transparent;color:#68716c;cursor:pointer}.em-tip{padding:8px 10px;margin:0 0 12px;background:#f0f2ef;border:1px solid #e1e4df;border-radius:4px;font-size:12px;line-height:1.6}.em-tip strong{color:#40564a;margin-right:5px}.em-count{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:10px}.em-count h2{font-size:13px;margin:0}.em-count>span{color:#6a736d;font-size:11px}.em-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.diploma-degree-page .cd-card{background:#fdfdfb;border:1px solid #d5d9d3;border-radius:7px;padding:11px;display:flex;flex-direction:column;gap:7px;min-width:0;scroll-margin-top:100px}.diploma-degree-page .cd-card[hidden]{display:none}.cd-top{display:flex;gap:7px;align-items:flex-start;justify-content:space-between}.cd-region{font-size:10px;line-height:1.5;color:#727970}.cd-badge{font-size:10px;white-space:nowrap;padding:2px 5px;background:#e9e9e4;color:#64685e;border-radius:3px}.cd-badge.funded{background:#e3ebe3;color:#3b5843}.diploma-degree-page .cd-card h3{margin:0;font-size:14px;line-height:1.45;color:#29332e}.cd-card h3 span{display:block;font-size:13px;font-weight:600}.cd-chips{display:flex;flex-wrap:wrap;gap:4px}.cd-chips span{font-size:10px;padding:2px 5px;background:#f0f1ec;border:1px solid #e4e6df;border-radius:3px}.cd-desc{font-size:12px;line-height:1.65;margin:0;flex:1;color:#58615a}.em-facts{margin:0;font-size:11px;line-height:1.65}.em-facts>div{display:flex;gap:7px}.em-facts dt{flex:0 0 24px;color:#7a817b}.em-facts dd{margin:0;overflow-wrap:anywhere}.em-deadline{margin:0;font-size:10px;line-height:1.6;background:#f2f3f0;border:1px solid #e7e8e3;padding:5px 6px;border-radius:3px}.em-deadline b{font-weight:400;color:#747c74;margin-right:4px}
.diploma-degree-page .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;margin-top:1px}
.diploma-degree-page .cd .cd-btns .cd-p,.diploma-degree-page .cd .cd-btns .cd-p:visited,.diploma-degree-page .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none}
.diploma-degree-page .cd .cd-btns .cdx-btn{border-left:1px solid #c8ced6;cursor:pointer}.diploma-degree-page .cd .cd-btns .cd-p:hover,.diploma-degree-page .cd .cd-btns .cdx-btn:hover{background:#d5dae0;color:#1b263d}.em-directory :focus-visible{outline:2px solid #526780;outline-offset:2px}.em-checked{font-size:11px;color:#747c74;line-height:1.7;margin:12px 0 20px}.em-guides{border-top:1px solid #d7dcd5}.em-guide{border-bottom:1px solid #d7dcd5}.em-guide summary{padding:12px 0;cursor:pointer;font-weight:600;font-size:13px}.em-guide-body{padding:0 0 12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;line-height:1.8}.em-guide-body h3{font-size:13px;margin:0 0 5px}.em-guide-body p{margin:0 0 6px}.em-guide-body a{color:#74333a}.em-guide-body table{width:100%;border-collapse:collapse;font-size:12px}.em-guide-body th,.em-guide-body td{border:1px solid #dde0d8;padding:6px;text-align:left}.em-guide-body ol{padding-left:20px}.diploma-degree-page .cd-source{font-size:12px;color:#647080}.diploma-degree-page .cdx-c{display:none}.diploma-degree-page .cdx-b h4{font-size:14px;margin:12px 0 4px}.diploma-degree-page .cdx-links{display:none}
@media(max-width:900px){.em-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.em-controls{flex-wrap:wrap}#em-search{flex:0 1 220px}}
@media(max-width:600px){.diploma-degree-page .em-directory{padding:16px 12px 24px}.em-heading{gap:8px;padding-left:9px}.em-heading h1{font-size:21px}.em-heading h1 span{font-size:10px}.em-catalogue{font-size:10px;white-space:normal;max-width:65px}.em-intro{font-size:11px}.em-controls{gap:8px;padding-top:9px}.em-tabs{width:100%;gap:4px}.em-tabs button{padding:6px 9px;font-size:11px}#em-search{width:220px;max-width:100%;min-width:0;flex:0 1 220px;margin-left:0;font-size:12px}#em-search:focus{font-size:16px}.em-refine{flex-wrap:wrap;gap:4px}.em-refine select,.em-refine button{font-size:11px;padding:6px}.em-grid,.em-guide-body{grid-template-columns:1fr}.diploma-degree-page .cd .cd-btns .cd-p,.diploma-degree-page .cd .cd-btns .cdx-btn{min-height:40px}.diploma-degree-page .site-header .nav{padding-top:8px;padding-bottom:8px;gap:8px}.diploma-degree-page .site-header .brand small{display:none}.diploma-degree-page .site-header .brand-mark{width:30px;height:30px}.diploma-degree-page .site-header .nav-links{gap:2px}.diploma-degree-page .site-header .nav-links a{font-size:11px;padding:5px 6px}}
.diploma-degree-page .cd .cd-btns{overflow:hidden}.diploma-degree-page .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff}.diploma-degree-page .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
.diploma-degree-page .em-refine{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.diploma-degree-page #em-search{margin:0;flex:0 1 220px}
.diploma-degree-page .em-refine select{max-width:100%;min-width:0;height:30px;min-height:30px;padding:3px 6px}
.em-directory [hidden],.cdx-b .uk-path[hidden]{display:none!important}
.diploma-degree-page .em-tabs button,.em-controls,.uk-group,.em-guides{scroll-margin-top:98px}
.diploma-degree-page .em-tabs button[aria-pressed="true"]{background:#1b304c;border-color:#1b304c;color:#fff}
.em-tip details{margin-top:4px}.em-tip summary{cursor:pointer;font-weight:600;color:#71383d}
.em-tip a{color:#71383d;text-decoration:underline}.em-tip p{margin:6px 0}
.diploma-degree-page .uk-group{grid-column:1/-1;display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 10px;margin:10px 0 0;color:#596674;font-size:12px}
.diploma-degree-page .uk-group h2{font-size:14px;line-height:1.5;color:#172d47;margin:0}
.uk-group:after{content:"";flex-basis:100%;background:linear-gradient(to right,#b58c49 36px,transparent 36px);height:1px;margin-top:2px}
.uk-group b{margin-left:auto;font-weight:400;white-space:nowrap}
.em-directory .uk-en{margin:-3px 0 0;color:#576476;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
.em-directory [data-section="othm"] .cd-badge{color:#23564d;background:#e4f0eb}
.em-directory [data-section="limited"] .cd-badge{color:#74333a;background:#f4e7e5}
.em-directory .uk-match{padding:6px 8px;border-left:2px solid #b58c49;color:#1b304c;background:#f7f4ed;font-size:12px;line-height:1.6}
.em-directory .cd-card .cd-desc{flex:0 0 auto}
.diploma-degree-page .cd-card .em-facts,.diploma-degree-page .cd-card .cd-region,.diploma-degree-page .cd-card .cd-badge{font-size:12px}
.diploma-degree-page .cd-card .cd-region,.diploma-degree-page .cd-card .em-facts dt{color:#56645f}
.diploma-degree-page .cd-card .cd-chips span{font-size:11px}
.uk-path{border-bottom:1px solid #e4e5e5;padding-bottom:6px}
.cdx-b .uk-path strong{color:#365854}
.diploma-degree-page .cdx-b{overflow-wrap:anywhere}
@media(max-width:600px){
 .diploma-degree-page .em-refine select{font-size:12px;max-width:100%}
 .em-directory .uk-group h2{order:0}.em-directory .uk-group b{order:1}.em-directory .uk-group span{order:2;flex-basis:100%}.em-directory .uk-group:after{order:3}
 .em-count{flex-wrap:wrap}.diploma-degree-page .em-tabs button{font-size:12px;padding:5px 8px}
}
</style>
<script>(()=>{
 const root=document.querySelector('.em-directory');
 const $=id=>document.getElementById(id);
 const tabs=[...root.querySelectorAll('.em-tabs button')];
 const headings=[...root.querySelectorAll('[data-group]')];
 const q=$('em-search'),section=$('uk-section'),award=$('uk-award');
 const normal=s=>s.normalize('NFKC').replace(/商管/g,'商業管理').replace(/商[业業]管理/g,'商業管理').replace(/会计/g,'會計').replace(/计算机/g,'計算機').replace(/大专/g,'大專').replace(/英国/g,'英國').replace(/护理/g,'護理').replace(/供应链/g,'供應鏈').toLowerCase().replace(/[\\s·‐‑–—-]+/g,'');
 const rows=[...root.querySelectorAll('.cd-card')].map(el=>{
   const tpl=el.querySelector('template').content;
   const paths=[...tpl.querySelectorAll('.uk-path')];
   return {el,paths,group:el.dataset.section,subject:el.dataset.subject,
     intro:el.querySelector('.cd-desc').textContent,text:normal(el.textContent+' '+tpl.textContent+(el.hasAttribute('data-topup')?' 英國 大三 Top-up':'')+(paths.length?' OTHM Level 5':''))};
 });
 let active='all';
 const accepts=row=>active==='all'||row.subject===active||(active==='topup'&&row.el.hasAttribute('data-topup'))||(active==='othm'&&row.group==='othm');
 function update(){
   const terms=q.value.trim().split(/\\s+/).map(normal),counts=new Map(),schools=new Set();
   let total=0;
   for(const row of rows){
     const {el,group,paths}=row;
     const match=paths.find(p=>p.dataset.award===award.value);
     const rowText=match?normal(el.dataset.school+' '+el.querySelector('h3').textContent+' '+el.querySelector('.cd-top').textContent+' '+match.textContent+' 大三 Top-up OTHM Level 5'+(row.subject==='uk'?' 英國':'')):row.text;
     const show=accepts(row)&&(section.value==='all'||section.value===group)&&
       (award.value==='all'||match)&&terms.every(t=>rowText.includes(t));
     el.hidden=!show;
     if(!show)continue;
     if(paths.length){
       const box=el.querySelector('.uk-match');
       box.hidden=!match;
       el.querySelector('.cd-desc').textContent=match&&paths.length>1?match.querySelector('.uk-level').textContent:row.intro;
       el.querySelector('.cd-chips').hidden=!!match;
       el.querySelector('.em-facts').hidden=!!match;
       if(match){
         box.textContent=award.value+' → '+match.querySelector('strong').textContent;
         paths.forEach(p=>{p.hidden=p!==match});
       }else paths.forEach(p=>{p.hidden=false});
     }
     total++;
     if(el.hasAttribute('data-topup'))schools.add(el.dataset.school);
     counts.set(group,(counts.get(group)||0)+1);
   }
   for(const h of headings){
     const n=counts.get(h.dataset.group)||0;
     h.hidden=n===0;
     h.querySelector('b').textContent=n+' 項';
   }
   $('em-count').textContent=total;
   $('em-empty').hidden=total>0;
   $('uk-count').textContent=['topup','othm'].includes(active)?' · '+schools.size+' 所院校':'';
 }
 function select(id){
   active=id;
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.subject===active)));
   const available=new Set(rows.filter(accepts).map(row=>row.group));
   section.value=award.value='all';
   for(const opt of section.options)opt.hidden=opt.disabled=opt.value!=='all'&&!available.has(opt.value);
   section.hidden=available.size<2;
   award.hidden=$('uk-tip').hidden=!available.has('othm');
   update();
 }
 tabs.forEach(b=>b.addEventListener('click',()=>select(b.dataset.subject)));
 q.addEventListener('input',update);
 section.addEventListener('change',()=>{
   award.value='all';
   award.hidden=section.value!=='all'&&!['othm','scotland','overseas'].includes(section.value);
   update();
 });
 award.addEventListener('change',()=>{
   const value=award.value;
   if(value!=='all'&&section.value==='all'&&active!=='othm'){select('othm');award.value=value}
   update();
 });
 $('em-reset').addEventListener('click',()=>{q.value='';select('all')});
 const targetOf=hash=>{try{return $(decodeURIComponent(hash.slice(1)))}catch{return null}};
 function reveal(hash){
   const target=targetOf(hash);
   if(!target)return;
   if(target.matches('.em-tabs button')){
     q.value='';select(target.dataset.subject);
   }else if(target.hidden&&target.closest('.em-grid')){
     q.value='';select('all');
   }
   const details=target.closest('details');
   if(details)details.open=true;
   target.scrollIntoView({block:'start'});
 }
 document.addEventListener('click',event=>{
   const anchor=event.target.closest('a[href^="#"]');
   if(!anchor)return;
   const target=targetOf(anchor.hash);
   if(target&&target.matches('.em-tabs button,.em-grid>[hidden]'))reveal(anchor.hash);
 },true);
 window.addEventListener('hashchange',()=>reveal(location.hash));
 select('all');
 if(location.hash)reveal(location.hash);
})();</script>
<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>
<script src="/assets/cd-detail.js?v=20261130b" defer></script>`}),a.path));
