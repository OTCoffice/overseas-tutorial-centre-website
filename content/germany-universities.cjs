// 德國院校：一校一條記錄（records），六種視圖由前端 JS 分組（數據庫＋卡片格式，2026-12-09）
const {pageShell}=require('../site');
const a=require('./germany-universities.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TYPE={tu9:'TU9 工大',uni:'綜合大學',haw:'應用科大',art:'藝術院校',private:'私立院校'};
const byId=Object.fromEntries(a.records.map(r=>[r.id,r]));
const applicationLink=r=>r.application?`<a class="gu-apply" href="#${esc(r.application.id)}">${esc(r.application.label)}</a>`:'';
function applicationNotes(r){
 const m=r.application;
 return `<section id="${esc(m.id)}" class="gu-application" aria-labelledby="${esc(m.id)}-title">
<h2 id="${esc(m.id)}-title">${esc(m.title)}</h2><p>${esc(m.lead)}</p>
<ol>${m.steps.map(([label,copy])=>`<li><strong>${esc(label)}</strong>${esc(copy)}</li>`).join('')}</ol>
<p>${esc(m.extra)}</p>
<div class="gu-citations"><span>校方資料 · ${esc(m.checked)} 核對</span>${m.sources.map(([title,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>`).join('')}</div>
</section>`;
}
const mini=r=>`<article class="gu-card t-${r.type}" id="u-${r.id}" data-type="${r.type}" data-region="${r.region}" data-feeKey="${r.feeKey}" data-qsBand="${r.qsBand}" data-subj="${r.subj}" data-eng="${r.eng}" data-qs="${r.qs??9999}">
<div class="gu-loc">${esc(r.loc)}</div>
<div class="gu-head"><h3>${esc(r.zh)}</h3><span class="gu-qs">${esc(r.qsLabel)}</span></div>
<p class="gu-en">${esc(r.en)}</p><p class="gu-prog">${esc(r.prog)}</p>
<dl><dt>學費</dt><dd class="gu-fee">${esc(r.fee)}</dd><dt>要求</dt><dd>${esc(r.req)}</dd></dl>
${applicationLink(r)}<div class="gu-foot"><span>${r.page?`<a href="${esc(r.page)}">查看專頁</a>`:TYPE[r.type]}</span><a href="${esc(r.href)}" target="_blank" rel="noopener">官網 ↗</a></div></article>`;
const big=f=>{const r=byId[f.id];return `<article class="cd-card gu-big t-${r.type}" id="f-${r.id}">
<div class="gu-bigtop"><h3 class="gu-uni">${esc(r.zh)}<i>${esc(r.en)}</i></h3><span class="gu-qsb">${esc(r.qsLabel.replace('QS ','QS 2027 第 '))}</span></div>
<div class="gu-tags">${f.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
<div class="gu-g"><b>基本資料</b><dl><dt>城市</dt><dd>${esc(r.loc)}</dd><dt>強項</dt><dd>${esc(r.prog.split('；')[0])}</dd><dt>學費</dt><dd class="gu-fee">${esc(r.fee)}</dd></dl></div>
<div class="gu-g"><b>入學要求</b><dl><dt>成績</dt><dd class="gu-score">本科對口、按課程看均分</dd><dt>語言</dt><dd class="gu-score">德授 DSH-2／TestDaF；英授看課程</dd><dt>審核</dt><dd>內地學歷需 APS 證書</dd></dl></div>
<p class="gu-hl"><b>學術地位：</b>${esc(f.hl)}</p>${applicationLink(r)}
<div class="cd-btns"><a class="cd-p" href="${esc(r.href)}" target="_blank" rel="noopener">官方說明</a></div>
<template class="cd-more"><p class="cd-source">院校摘要</p><h4>學校</h4><p>${esc(r.zh)} ${esc(r.en)}</p><h4>所在</h4><p>${esc(r.loc)}</p><h4>QS 2027</h4><p>${esc(r.qsLabel)}（世界大學綜合排名）</p><h4>學費</h4><p>${esc(r.fee)}；另繳學期費。收費按州法及校方章程，可能調整。</p><h4>強項</h4><p>${esc(r.prog)}</p><p class="cd-source">核對：2026-12-09。排名取自 QS 2027 官方榜單；學費以學校收費章程為準。</p></template></article>`};
const views=JSON.stringify(a.views);
const total=a.records.length;
module.exports=()=>pageShell({title:a.titleZh,current:'services',bodyClass:'gu-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<main class="em-directory cd gu" id="directory">
<header class="em-heading"><div><p class="em-kicker">OTC · 德國留學</p><h1>${a.name}<span>TU9 · 綜合大學 · 應用科大 · 私立</span></h1></div><a class="em-catalogue" href="https://www.hochschulkompass.de/en/" target="_blank" rel="noopener">官方院校庫 ↗</a></header>
<nav class="em-crumb" aria-label="麵包屑"><a href="/zh/countries/">留學國家</a> / <a href="/zh/countries/germany/" class="page-parent-link">德國留學</a> / 德國院校</nav>
<p class="em-intro">收錄 ${total} 所：56 所大學（含 TU9）、14 所應用科大、2 所藝術院校、4 所私立。同一批院校可按六種方式看；排名為 QS 2027 世界大學綜合排名，學費指非歐盟生。</p>
<section class="gu-featsec" id="sec-feat"><div class="gu-sechead"><b>精選</b><span>熱門六校詳情</span><em>6 項</em></div><div class="gu-feat">${a.featured.map(big).join('')}</div></section>
${a.records.filter(r=>r.application).map(applicationNotes).join('')}
<div class="gu-bar"><div class="gu-views" role="group" aria-label="視圖">${a.views.map((v,i)=>`<button type="button" data-view="${v.id}" aria-pressed="${i?'false':'true'}">${v.label}</button>`).join('')}</div><input id="gu-q" type="search" placeholder="搜尋 慕尼黑、醫學、英授" aria-label="搜尋"><span class="gu-count"><b id="gu-n">${total}</b> / ${total} 所</span></div>
<div id="gu-db">${a.records.map(mini).join('\n')}</div><p id="gu-empty" hidden>沒有符合的院校，請換關鍵詞。</p>
<p class="em-checked">核對：2026-12-09 · QS 2027（2026 年 6 月 18 日公布）；萊比錫、耶拿、烏爾姆名次為第三方轉載，雷根斯堡為校方公布。巴符州 €1,500、TUM、FAU、紐倫堡應科收費按各校章程；薩克森收費草案仍在審議。WHU、ESMT 學費為第三方資料。音樂學院 24 所見 <a href="/zh/countries/germany-music/">德國音樂</a>。</p>
</main>
<style>
.gu-page .gu{max-width:1120px;margin:0 auto;padding:22px 20px 32px;color:#303b43;font-family:Arial,"Noto Sans TC",sans-serif;font-size:13px}
.gu .em-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;border-left:3px solid #74333a;padding-left:12px}.gu .em-heading h1{font-size:24px;margin:0;color:#1b263d}.gu .em-heading h1 span{display:block;font-size:12px;font-weight:400;color:#677078}.gu .em-kicker{margin:0;font-size:10px;color:#68756c}.gu .em-catalogue{font-size:12px;color:#74333a;white-space:nowrap}
.gu .em-crumb{font-size:12px;color:#5b6675;margin:8px 0}.gu .em-crumb a{color:#174f68}.gu .em-intro{font-size:12.5px;line-height:1.7;color:#4b5563;margin:0 0 14px}
.gu .gu-sechead{display:flex;align-items:baseline;gap:8px;margin:18px 0 10px;position:relative;padding-bottom:6px}.gu .gu-sechead:after{content:"";position:absolute;left:0;bottom:0;width:36px;height:1px;background:#ae9340}.gu .gu-sechead b{font-size:14px;color:#1b263d}.gu .gu-sechead span{font-size:12px;color:#7b8189}.gu .gu-sechead em{margin-left:auto;font-style:normal;font-size:12px;color:#7b8189}
.gu .gu-feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.gu .gu-big{background:#fff;border:1px solid #ddd6c6;border-top:3px solid #ae9340;border-radius:6px;padding:12px;display:flex;flex-direction:column;gap:8px}.gu .gu-big.t-tu9{border-top-color:#1b263d}
.gu .gu-bigtop{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.gu .gu-uni{font-weight:700;color:#1b263d;font-size:15px;line-height:1.35}.gu .gu-uni i{display:block;font-style:normal;font-family:Georgia,serif;font-weight:400;font-size:11.5px;color:#74333a}.gu .gu-qsb{background:#74333a;color:#fff;font-size:11px;border-radius:3px;padding:2px 6px;white-space:nowrap}
.gu .gu-tags{display:flex;gap:5px;flex-wrap:wrap}.gu .gu-tags span{font-size:11px;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:3px;padding:1px 6px;color:#1b263d}
.gu .gu-g{background:#fbf9f4;border-radius:4px;padding:6px 8px}.gu .gu-g b{font-size:11px;color:#ae9340}.gu .gu-g dl{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;margin:3px 0 0;font-size:12px;line-height:1.55}.gu .gu-g dt{color:#8a8f98}.gu .gu-g dd{margin:0;color:#1b263d}.gu .gu-score{font-weight:700}.gu .gu-fee{color:#74333a!important;font-weight:700}
.gu .gu-hl{font-size:12px;line-height:1.6;color:#4b5563;margin:0}.gu .gu-hl b{color:#1b263d}
.gu .gu-uni{margin:0;min-width:0;overflow-wrap:anywhere}.gu [hidden]{display:none!important}
.gu a.gu-apply,.gu .gu-citations a{color:#174f68;text-decoration:underline;text-underline-offset:3px;font-size:12px;overflow-wrap:anywhere}
.gu .gu-application{scroll-margin-top:90px;margin:18px 0;padding:14px;background:#fffdf7;border:1px solid #ddd6c6;border-radius:6px;font:12px/1.65 Arial,"Noto Sans TC",sans-serif;color:#303b43;overflow-wrap:anywhere}
.gu .gu-application h2{font-size:16px;margin:0;color:#1b263d}.gu .gu-application p{margin:6px 0}
.gu .gu-application ol{display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:15px;margin:12px 0;padding:0}
.gu .gu-application li{margin-left:18px;min-width:0;padding:0}.gu .gu-application li::marker{color:#74333a;font-weight:700}.gu .gu-application strong{display:block;color:#1b263d;margin-bottom:3px}
.gu .gu-citations{display:flex;gap:5px 14px;flex-wrap:wrap;border-top:1px solid #ddd6c6;margin-top:10px;padding-top:8px}
@media(max-width:720px){.gu .gu-application ol{grid-template-columns:1fr;gap:9px}.gu .gu-application{padding:12px}}
.gu .gu-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid #e2ddd0;margin-top:20px;padding-top:12px}.gu .gu-views{display:flex;gap:5px;flex-wrap:wrap}.gu .gu-views button{font:inherit;font-size:12.5px;border:1px solid #d9cfb4;background:#fff;color:#1b263d;border-radius:999px;padding:5px 13px;cursor:pointer}.gu .gu-views button[aria-pressed=true]{background:#1b263d;color:#f9f6ee;border-color:#1b263d;box-shadow:inset 0 -2px 0 #ae9340}
.gu #gu-q{margin-left:auto;width:200px;height:30px;font-size:12px;border:1px solid #d4d8d4;border-radius:5px;padding:4px 8px}.gu #gu-q:focus{font-size:16px}.gu .gu-count{font-size:12px;color:#6b6b6b}
.gu .gu-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.gu .gu-card{background:#fff;border:1px solid #e1ddd3;border-top:2px solid #ae9340;border-radius:5px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;min-width:0}
.gu .gu-card.t-tu9{border-top-color:#1b263d}.gu .gu-card.t-haw{border-top-color:#6f8279}.gu .gu-card.t-art{border-top-color:#b5272d}.gu .gu-card.t-private{border-top-color:#74333a}
.gu .gu-loc{font-size:10.5px;color:#8a8f98;line-height:1.4}.gu .gu-head{display:flex;justify-content:space-between;gap:6px;align-items:flex-start}.gu .gu-head h3{font-size:12.5px;line-height:1.35;margin:1px 0 0;color:#1b263d}.gu .gu-qs{font-size:10px;white-space:nowrap;background:#f7efef;color:#74333a;border-radius:3px;padding:1px 5px;font-weight:700}.gu .t-haw .gu-qs{background:#eef2f0;color:#4d6158}.gu .t-art .gu-qs,.gu .t-private .gu-qs{background:#f1f2f4;color:#4b5563}
.gu .gu-en{font-family:Georgia,serif;font-size:10.5px;line-height:1.35;color:#74333a;margin:0}.gu .gu-prog{font-size:11px;line-height:1.45;color:#5b6472;margin:1px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}
.gu .gu-card dl{display:grid;grid-template-columns:auto 1fr;gap:1px 6px;margin:4px 0 0;padding:4px 6px;background:#fbf9f4;border-radius:3px;font-size:11px;line-height:1.5}.gu .gu-card dt{color:#8a8f98}.gu .gu-card dd{margin:0;color:#1b263d}
.gu .gu-foot{display:flex;justify-content:space-between;align-items:center;margin-top:5px}.gu .gu-foot span{font-size:11px;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:3px;padding:0 5px;color:#1b263d}.gu .gu-foot a{font-size:11px;color:#74333a;font-weight:600;text-decoration:none}
html:root body:is(body,#otc-compact-layout) .gu .gu-card p,html:root body:is(body,#otc-compact-layout) .gu .gu-card h3,html:root body:is(body,#otc-compact-layout) .gu .gu-card dl{margin-top:0!important;margin-bottom:0!important}html:root body:is(body,#otc-compact-layout) .gu .gu-card dl{margin-top:4px!important}html:root body:is(body,#otc-compact-layout) .gu .gu-card h3{font-size:12.5px!important}
.gu .em-checked{font-size:11px;color:#747c74;line-height:1.7;margin:14px 0 0}.gu .em-checked a{color:#74333a}
.gu .cd-btns{display:flex;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}.gu .cd-btns .cd-p,.gu .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;background:transparent;color:#364152;border:0;padding:7px 5px;min-height:34px;font:inherit;font-size:12px;text-decoration:none}.gu .cd-btns .cdx-btn{background:#4b5563;color:#fff;border-left:1px solid #c8ced6;cursor:pointer}
@media(max-width:900px){.gu .gu-feat{grid-template-columns:repeat(2,minmax(0,1fr))}.gu .gu-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:600px){.gu-page .gu{padding:16px 12px 24px}.gu .gu-feat{grid-template-columns:1fr}.gu .gu-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.gu #gu-q{margin-left:0;width:100%}}
.gu #gu-q{width:220px;max-width:100%;box-sizing:border-box}
</style>
<script>(()=>{const V=${views},db=document.getElementById('gu-db'),cards=[...db.querySelectorAll('.gu-card')],q=document.getElementById('gu-q'),n=document.getElementById('gu-n'),empty=document.getElementById('gu-empty'),btns=[...document.querySelectorAll('.gu-views button')];const txt=new Map(cards.map(c=>[c,c.textContent.toLowerCase()]));let cur=V[0];
cards.sort((x,y)=>(+x.dataset.qs)-(+y.dataset.qs));
function build(){db.innerHTML='';const attr=cur.key.toLowerCase();for(const [k,label,desc] of cur.groups){const s=document.createElement('section');s.className='gu-sec';s.id='sec-'+cur.id+'-'+k;s.innerHTML='<div class="gu-sechead"><b>'+label+'</b><span>'+desc+'</span><em></em></div><div class="gu-grid"></div>';const g=s.lastChild;cards.filter(c=>c.getAttribute('data-'+attr)===k).forEach(c=>g.appendChild(c));db.appendChild(s)}filter()}
function filter(){const t=q.value.trim().toLowerCase();let c=0;db.querySelectorAll('.gu-sec').forEach(s=>{let m=0;s.querySelectorAll('.gu-card').forEach(x=>{const ok=!t||txt.get(x).includes(t);x.hidden=!ok;if(ok)m++});s.hidden=!m;s.querySelector('em').textContent=m+' 所';c+=m});n.textContent=c;empty.hidden=!!c}
btns.forEach(b=>b.onclick=()=>{btns.forEach(y=>y.setAttribute('aria-pressed',y===b));cur=V.find(v=>v.id===b.dataset.view);build()});q.oninput=filter;build();
if(location.hash){const h=document.querySelector(location.hash);if(h)setTimeout(()=>h.scrollIntoView(),50)}})();</script>
<script src="/assets/cd-detail.js?v=20261226c" defer></script>`}).replace('<a class="page-parent-link" href="/zh/countries/">','<a class="page-parent-link" href="/zh/countries/germany/">');
