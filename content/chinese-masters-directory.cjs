const {pageShell}=require('../site');
const {renderCardDirectory}=require('./card-directory.cjs');
const refine=require('./recent-hero.cjs');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
module.exports=a=>{
 const first=a.part==='上集', parent='/zh/services/chinese-major-abroad/';
 const other=first?'下集・跨科碩士 →':'← 上集・中文碩士';
 const hero=`<section class="page-hero services-hero" aria-label="${a.name}"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 漢語言文學留學 · ${a.part}</div><h1>${a.name}</h1><h2>${a.sub}</h2><p class="hero-sub">${a.summaryZh}</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('你好，我想諮詢漢語言文學留學・'+a.name)}">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="中文出路">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
 const cards=a.programmes.map((p,i)=>{
 const info=[['修讀期',p.duration],['學費',p.fee],['截止日期',p.deadline]].filter(x=>x[1]!=='-');
 const line=info.map(([k,v])=>esc(v)).join(' · ');
 return {id:'course-'+i,tab:p.group,group:p.group,region:p.country+' · '+p.university,badge:p.background,title:p.title,chips:[],desc:esc(p.desc),note:line||'查閱'+p.university+'的'+(p.background==='歷年課表'?'歷年資料':p.background==='研究方向'?'研究方向':'課程資料'),noteLabel:line?'資料':'來源',more:`<p>${esc(p.university)} · ${esc(p.title)}</p><h4>官方說明｜中文摘要</h4><p>${esc(p.detail)}</p>${info.map(([k,v])=>'<p>'+k+'　'+esc(v)+'</p>').join('')}<h4>選校建議</h4><p>${esc(p.desc)}</p><small>來源　${esc(p.university)} · 2026-12-13 核對<br>未列的授課語言、學費、學制、資助與申請輪次請查當屆簡章。</small>`,primary:{label:'官方說明',href:p.url}};
 });
 const tabs=a.groups.map(label=>({id:label,label}));
 const select=(key,label)=>`<select aria-label="${label}" id="pick-${key}"><option value="">${label}</option>${[...new Set(a.programmes.map(p=>p[key]))].map(x=>'<option>'+esc(x)+'</option>').join('')}</select>`;
 const footer=`<details><summary>申請資格與年度</summary><p>本頁為精選目錄。研究室和歷年課表供選題參考，申請前請確認該年度是否招收海外碩士生。「未限學科」指所查條件未寫明科系限制。英國學位等級須按原學歷所在地換算。</p><p>讀中文相關課程也要查授課、考試及論文語言。日本的「博士前期課程」可對應碩士階段，報名前請核對學位名稱。</p></details><details><summary>學費與獎學金</summary><p>學費按所列年度、身份及修讀方式計算，住宿及生活費另計。未列金額或日期的項目請查院校當季簡章。申請獎學金須另查資格和截止日。</p></details><details><summary>選校與申請服務</summary><p>準備成績單、語言成績、預算和入學年份，透過頁首「立即諮詢」聯絡海外督導。初步選校諮詢免費，正式委託前確認服務及報價。院校申請費、考試及翻譯等費用另計。</p><a href="/zh/application-fees/">服務收費</a></details><p><a href="${parent}">中文出路</a>　<a href="${a.other}">${other}</a></p>`;
 const dir=renderCardDirectory({title:first?'課程與研究方向':'課程與本科要求',subtitle:'精選 30 項 · 2026 年 12 月 13 日核對，收錄不表示現正招生。',searchPlaceholder:'搜尋院校、課程或關鍵詞',groupTitle:'符合條件',tabs,groups:tabs,cards,footer})
 .replace('<div class="cd-head">','<div class="cd-head"><a class="next-part" href="'+a.other+'">'+other+'</a>')
 .replace('<div class="cd-grouphead">','<div class="cd-bar">'+select('country','所有地區')+select('background','所有背景')+'<button type="button" id="clear-all">清除篩選</button></div><div class="cd-grouphead" aria-live="polite">')
 .replace("const ok=(t===", "const ok=accept(x)&&(t===")
 .replace('function f(){',`const data=${JSON.stringify(a.programmes.map(p=>[p.country,p.background]))},menus=[...r.querySelectorAll('select')];function accept(x){return menus.every((m,i)=>!m.value||data[cs.indexOf(x)][i]===m.value)}menus.forEach(m=>m.onchange=()=>f());function reset(){q.value='';menus.forEach(m=>m.value='');r.querySelector('.cd-tab').click()}r.querySelector('#clear-all').onclick=reset;document.querySelector('#hero-facts').addEventListener('click',reset,true);function f(){`);
 const css=`<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style><style>
html:root body.masters .cd .cd-card{border:1px solid #dce1e5!important;border-radius:7px;padding:14px;background:#fff;min-width:0;overflow-wrap:anywhere}
html:root body.masters .cd .cd-card h3{line-height:1.35!important;min-height:2.7em;font-weight:600}
html:root body.masters .cd .cd-top{min-height:2.8em}
html:root body.masters .cd .cd-note{overflow-wrap:anywhere}
html:root body.masters .cd .cd-btns{margin-top:auto!important}
html:root body.masters .cd .cd-bar{flex-wrap:wrap!important}
html:root:root:root body:is(.masters,#otc-compact-layout) .services-hero[data-hero-refined] .service-hero-layout .actions{display:flex!important;align-items:center!important;flex-direction:row!important;flex-wrap:wrap!important;gap:5px!important}
html:root:root:root body:is(.masters,#otc-compact-layout) .services-hero[data-hero-refined] .service-hero-layout .actions a.btn{flex:0 0 auto!important;min-width:0!important;min-height:32px!important;width:auto!important;padding:6px 9px!important;white-space:nowrap!important;font-size:12px!important}
@media(max-width:600px){html:root:root body.masters .cd .cd-card h3,html:root:root body.masters .cd .cd-top{min-height:0!important}html:root:root body.masters .cd .cd-desc{height:auto!important;min-height:3.3em}}
html:root body.masters .services-hero .actions .btn{width:auto!important;padding:6px 12px!important;font-size:12px!important}

html:root body.masters .cd .cd-desc{line-height:1.65!important;height:6.6em!important;flex:none!important;display:-webkit-box!important;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
html:root body.masters .cd .cd-note{min-height:3em;line-height:1.5}
html:root body.masters .cd .cd-search{width:220px!important;max-width:100%!important;min-width:0!important;height:30px!important;padding:4px 8px!important;font-size:12px!important;flex:0 1 220px!important}
html:root body.masters .cd .cd-search:focus{font-size:16px!important}
.masters .cd select,.masters #clear-all{font:inherit;font-size:12px;color:#26384c;background:white;border:1px solid #ccd2d8;border-radius:5px;padding:5px 9px;cursor:pointer}
.masters .next-part{float:right;font-weight:600;padding:5px 0;color:#74333a}
.masters .cd-foot details{padding:12px 0;border-bottom:1px solid #ddd}.masters summary{cursor:pointer}
html:root body.masters .cd :is(.cd-card,.cd-sec)[style*="display: none"]{display:none!important}
@media(max-width:580px){.masters .next-part{display:block;float:none}.masters .cd .cd-search{margin-left:0}.masters .cd{padding-inline:12px}}
</style>`;
 return refine(pageShell({title:a.titleZh,current:'services',bodyClass:'professional-page masters',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.name,body:hero+dir}).replace('</head>',css+'</head>'),a.path);
};
