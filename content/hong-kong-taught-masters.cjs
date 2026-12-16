const {pageShell}=require('../site');
const a=require('./hong-kong-taught-masters.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,text)=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const {heroFacts}=require('./hero-facts.cjs');
const sections=require('./hero-facts.json')[a.path];
const hero=`<section class="page-hero services-hero" data-hero-refined="true" aria-label="港碩申請"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 香港留學</div><h1>港碩申請</h1><h2>香港授課型碩士 · 2027 入學</h2><p class="hero-sub">比較八所大學的學費、入學要求和申請輪次。想兼讀或跨境上課，也可查學制和晚課安排。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=港碩申請">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/" title="留學服務">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
const rows=xs=>xs.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
const card=p=>{
 const u=p.uni;
 const name=u?u.zh:p.code+' · '+p.title;
 const en=u?.en||p.en||p.region;
 const info=u?[['學費',u.fee.replace('按課程定價｜例：','').replace('按課程定價｜','').replace('按學分計｜','').replace('一年全日制 ','').replace('「一帶一路」商務傳意文學碩士','商務傳意').replace('商業分析理學碩士','商業分析')],['成績',u.score.replace('未設統一分數線，要求','')],['語言',u.lang.replace(/（部分.*$/,'')]]:p.facts;
 const date=p.checked||(u?'2026-12-10':/-(jd|llm)$/.test(p.id)?'2026-12-11':'2026-12-02');
 const consult='https://wa.me/447947991572?text='+encodeURIComponent('你好，想諮詢港碩申請「'+name+'」'+(p.en?'（'+p.en+'）':''));
 return `<article class="cd-card" id="${p.id}" data-subject="${p.subject}">
<div class="cd-top"><span class="cd-region">${esc(p.region)}</span><span class="cd-badge">${u?'QS 2027 第 '+u.qs:esc(p.badge)}</span></div>
<h3>${esc(name)}</h3><div class="hk-en" lang="${p.en?'en':'zh-Hant'}">${esc(p.en?en:p.badge+' · '+p.chips[0])}</div>
<p class="hk-focus">${esc(p.focus)}</p><dl class="em-facts">${rows(info)}</dl>
<template class="cd-more"><strong>${esc(en)}</strong><p>${esc(p.focus)}</p><h4>官方說明｜中文摘要</h4><p>${esc(p.intro)}</p><dl class="em-facts">${rows(p.facts)}</dl>${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}<p class="cd-source">核對日期 ${date} · 中文摘要，非官方譯文。費用及要求以入學年度公告為準。</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(name)} 官方說明">官方說明</a><a class="cd-s" href="${consult}" target="_blank" rel="noopener" aria-label="${esc(name)} 立即諮詢">立即諮詢</a></div></article>`;
};
const directory=sections.map(s=>{
 const id=s.href.slice(1),items=a.programmes.filter(p=>p.subject===id.slice(8));
 return `<section class="hk-section" id="${id}"><div class="hk-heading"><h3>${esc(s.label.split('（')[0])}</h3><span>${esc(s.note)}</span><small>${items.length} 項</small></div><div class="em-grid">${items.map(card).join('')}</div></section>`;
}).join('');
const groups=[['plan','面試輪次'],['apply','申請材料'],['service','申請服務']];
const guide=groups.map(([tab,title])=>`<details class="em-guide"><summary>${title}</summary><div class="em-guide-body">${a.guide.filter(c=>c.tab===tab).map(c=>`<section id="${c.id}"><h3>${esc(c.title)}</h3>${c.desc}${c.primary?`<p>${link(c.primary.href,c.primary.label)}</p>`:''}</section>`).join('')}</div></details>`).join('');
module.exports=()=>heroFacts(pageShell({title:a.titleZh,current:'services',bodyClass:'hk-tpg-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
${hero}
<main class="em-directory cd" id="directory">
<div class="em-controls"><div class="em-tabs" role="group" aria-label="項目分類"><button type="button" data-subject="all" aria-pressed="true">全部</button><button type="button" data-subject="hku" aria-pressed="false">港大</button><button type="button" data-subject="cuhk" aria-pressed="false">中大</button><button type="button" data-subject="hkust" aria-pressed="false">科大</button><button type="button" data-subject="polyu" aria-pressed="false">理大</button><button type="button" data-subject="cityu" aria-pressed="false">城大</button><button type="button" data-subject="other" aria-pressed="false">其他</button><button type="button" data-subject="ai" aria-pressed="false">人工智能</button><button type="button" data-subject="rules" aria-pressed="false">面試留港</button><button type="button" data-subject="commute" aria-pressed="false">跨境通勤</button></div><input id="em-search" type="search" aria-label="搜尋項目" placeholder="院校、課程、截止"><button type="button" id="em-reset">清除篩選</button></div>
<div class="em-count"><h2>院校與課程</h2><span role="status" aria-live="polite"><b id="em-count">${a.programmes.length}</b> / ${a.programmes.length} 項（精選，非完整名單）</span></div>
${directory}<p id="em-empty" hidden>沒有符合的項目，請調整條件或清除篩選。</p>
<p class="em-checked">資料於 2026 年 12 月 2–16 日分項核對。院校卡列校級要求及學費例子，個別課程要求可能較高。往屆資料僅供參考。</p>
<section class="em-guides" aria-label="共用申請說明">${guide}</section>
</main>
<style>
.hk-tpg-page .em-directory{max-width:1120px;margin:0 auto;padding:22px 20px 32px;color:#303b43;font-family:Arial,"Noto Sans TC",sans-serif;font-size:13px}
.em-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;border-left:3px solid #74333a;padding-left:12px}.em-heading h1{font-size:24px;line-height:1.35;margin:0;color:#1b263d}.em-heading h1 span{display:block;font-size:12px;font-weight:400;color:#677078;margin-top:3px}.em-kicker{margin:0 0 3px;font-size:10px;letter-spacing:.08em;color:#68756c}.em-catalogue{white-space:nowrap;font-size:12px;color:#44514a}.em-intro{margin:12px 0;color:#606970;font-size:12px}
.em-controls{display:flex;gap:12px;align-items:center;border-top:1px solid #deded8;padding-top:12px}.em-tabs{display:flex;gap:5px;flex-wrap:wrap}.em-tabs button,.em-refine select,.em-refine button,#em-search{font:inherit;font-size:12px;border:1px solid #d4d8d4;background:#fcfcfa;color:#39423d;border-radius:5px;min-height:34px;padding:6px 10px}.em-tabs button{border-radius:18px;cursor:pointer}.em-tabs button[aria-pressed="true"]{background:#344139;color:#fff;border-color:#344139}#em-search{margin-left:auto;flex:0 1 220px;min-width:0;width:220px;max-width:100%;min-height:30px;height:30px;padding:4px 8px;font-size:12px;line-height:20px}#em-search::placeholder{font-size:12px}.em-refine{display:flex;gap:7px;align-items:center;margin:8px 0 10px}.em-refine button{background:transparent;border-color:transparent;color:#68716c;cursor:pointer}.em-tip{padding:8px 10px;margin:0 0 12px;background:#f0f2ef;border:1px solid #e1e4df;border-radius:4px;font-size:12px;line-height:1.6}.em-tip strong{color:#40564a;margin-right:5px}.em-count{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:10px}.em-count h2{font-size:13px;margin:0}.em-count>span{color:#6a736d;font-size:11px}.em-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.hk-tpg-page .cd-card{background:#fdfdfb;border:1px solid #d5d9d3;border-radius:7px;padding:11px;display:flex;flex-direction:column;gap:7px;min-width:0;scroll-margin-top:100px}.hk-tpg-page .cd-card[hidden]{display:none}.cd-top{display:flex;gap:7px;align-items:flex-start;justify-content:space-between}.cd-region{font-size:10px;line-height:1.5;color:#727970}.cd-badge{font-size:10px;white-space:nowrap;padding:2px 5px;background:#e9e9e4;color:#64685e;border-radius:3px}.cd-badge.funded{background:#e3ebe3;color:#3b5843}.hk-tpg-page .cd-card h3{margin:0;font-size:14px;line-height:1.45;color:#29332e}.cd-card h3 span{display:block;font-size:13px;font-weight:600}.cd-chips{display:flex;flex-wrap:wrap;gap:4px}.cd-chips span{font-size:10px;padding:2px 5px;background:#f0f1ec;border:1px solid #e4e6df;border-radius:3px}.cd-desc{font-size:12px;line-height:1.65;margin:0;flex:1;color:#58615a}.em-facts{margin:0;font-size:11px;line-height:1.65}.em-facts>div{display:flex;gap:7px}.em-facts dt{flex:0 0 24px;color:#7a817b}.em-facts dd{margin:0;overflow-wrap:anywhere}.em-deadline{margin:0;font-size:10px;line-height:1.6;background:#f2f3f0;border:1px solid #e7e8e3;padding:5px 6px;border-radius:3px}.em-deadline b{font-weight:400;color:#747c74;margin-right:4px}
.hk-tpg-page .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;margin-top:1px}
.hk-tpg-page .cd .cd-btns .cd-p,.hk-tpg-page .cd .cd-btns .cd-p:visited,.hk-tpg-page .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none}
.hk-tpg-page .cd .cd-btns .cdx-btn{border-left:1px solid #c8ced6;cursor:pointer}.hk-tpg-page .cd .cd-btns .cd-p:hover,.hk-tpg-page .cd .cd-btns .cdx-btn:hover{background:#d5dae0;color:#1b263d}.em-directory :focus-visible{outline:2px solid #526780;outline-offset:2px}.em-checked{font-size:11px;color:#747c74;line-height:1.7;margin:12px 0 20px}.em-guides{border-top:1px solid #d7dcd5}.em-guide{border-bottom:1px solid #d7dcd5}.em-guide summary{padding:12px 0;cursor:pointer;font-weight:600;font-size:13px}.em-guide-body{padding:0 0 12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;line-height:1.8}.em-guide-body h3{font-size:13px;margin:0 0 5px}.em-guide-body p{margin:0 0 6px}.em-guide-body a{color:#74333a}.em-guide-body table{width:100%;border-collapse:collapse;font-size:12px}.em-guide-body th,.em-guide-body td{border:1px solid #dde0d8;padding:6px;text-align:left}.em-guide-body ol{padding-left:20px}.hk-tpg-page .cd-source{font-size:12px;color:#647080}.hk-tpg-page .cdx-c{display:none}.hk-tpg-page .cdx-b h4{font-size:14px;margin:12px 0 4px}.hk-tpg-page .cdx-links{display:none}
@media(max-width:900px){.em-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.em-controls{flex-wrap:wrap}#em-search{flex:0 1 220px}}
@media(max-width:600px){.hk-tpg-page .em-directory{padding:16px 12px 24px}.em-heading{gap:8px;padding-left:9px}.em-heading h1{font-size:21px}.em-heading h1 span{font-size:10px}.em-catalogue{font-size:10px;white-space:normal;max-width:65px}.em-intro{font-size:11px}.em-controls{gap:8px;padding-top:9px}.em-tabs{width:100%;gap:4px}.em-tabs button{padding:6px 9px;font-size:11px}#em-search{width:220px;max-width:100%;min-width:0;flex:0 1 220px;margin-left:0;font-size:12px}#em-search:focus{font-size:16px}.em-refine{flex-wrap:wrap;gap:4px}.em-refine select,.em-refine button{font-size:11px;padding:6px}.em-grid,.em-guide-body{grid-template-columns:1fr}.hk-tpg-page .cd .cd-btns .cd-p,.hk-tpg-page .cd .cd-btns .cdx-btn{min-height:40px}.hk-tpg-page .site-header .nav{padding-top:8px;padding-bottom:8px;gap:8px}.hk-tpg-page .site-header .brand small{display:none}.hk-tpg-page .site-header .brand-mark{width:30px;height:30px}.hk-tpg-page .site-header .nav-links{gap:2px}.hk-tpg-page .site-header .nav-links a{font-size:11px;padding:5px 6px}}
.hk-tpg-page .cd .cd-btns{overflow:hidden}.hk-tpg-page .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff}.hk-tpg-page .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
</style>
<script>(()=>{const r=document.querySelector('.em-directory'),cards=[...r.querySelectorAll('.cd-card')],q=r.querySelector('#em-search'),tabs=[...r.querySelectorAll('.em-tabs button')];let subject='all';const searchable=new Map(cards.map(c=>[c,(c.innerText+' '+c.querySelector('template').content.textContent).toLowerCase()]));function update(){const term=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const visible=(subject==='all'||c.dataset.subject===subject)&&searchable.get(c).includes(term);c.hidden=!visible;if(visible)n++});r.querySelector('#em-count').textContent=n;r.querySelector('#em-empty').hidden=n>0;r.querySelectorAll('.hk-section').forEach(s=>{const count=s.querySelectorAll('article:not([hidden])').length;s.hidden=!count;s.querySelector('small').textContent=count+' 項'})}tabs.forEach(t=>t.addEventListener('click',()=>{subject=t.dataset.subject;tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===t)));update()}));q.addEventListener('input',update);r.querySelector('#em-reset').addEventListener('click',()=>{q.value='';subject='all';tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.subject==='all')));update()});document.querySelectorAll('#hero-facts a').forEach(a=>a.addEventListener('click',()=>r.querySelector('#em-reset').click()));if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target){const d=target.closest('details');if(d)d.open=true;target.scrollIntoView()}}})();</script>
<style>
html:root:root:root body:is(.hk-tpg-page,#otc-compact-layout) .services-hero[data-hero-refined] .service-hero-layout .actions{display:flex!important;align-items:center!important;flex-direction:row!important;flex-wrap:wrap!important;gap:5px!important}
html:root:root:root body:is(.hk-tpg-page,#otc-compact-layout) .services-hero[data-hero-refined] .service-hero-layout .actions a.btn{flex:0 0 auto!important;min-width:0!important;min-height:32px!important;width:auto!important;padding:6px 9px!important;white-space:nowrap!important;font-size:12px!important}
.hk-tpg-page .em-controls{flex-wrap:wrap;border:0;padding:0;margin-bottom:10px;gap:7px}
.hk-tpg-page #em-reset{border:0;color:#42546a;background:none;cursor:pointer;font-size:12px}
.hk-section{scroll-margin-top:85px;margin-bottom:18px}
.hk-heading{display:flex;align-items:center;gap:9px;color:#687385;font-size:12px;margin:12px 0 8px;padding-bottom:6px;background:linear-gradient(#b29140,#b29140) left bottom/36px 1px no-repeat}
.hk-heading h3{margin:0;color:#1b304a;font-size:14px}.hk-heading small{margin-left:auto;font-size:12px}
html:root body.hk-tpg-page .em-directory .cd-card{padding:10px;gap:3px;background:white;border-color:#d8dee4}
html:root body.hk-tpg-page .cd-card h3{font-size:15px!important;line-height:21px!important;color:#192f4a;margin:0!important}
.hk-tpg-page .hk-en{font:12px/16px Arial,sans-serif;color:#616f82}
.hk-tpg-page .cd-badge{color:#76352d;background:#f7eee8;font-size:11px}
.hk-tpg-page .cd-region{font-size:11px}
html:root body.hk-tpg-page .cd-card .hk-focus{margin:2px 0!important;padding:4px 7px;background:#faf7ee;border-left:2px solid #ad9043;font:12px/18px Arial,sans-serif!important;min-height:44px;color:#32465b}
.hk-tpg-page article .em-facts{min-height:69px}.hk-tpg-page .em-facts{margin:0 0 3px;font:12px/18px Arial,sans-serif}
.hk-tpg-page .em-facts>div{padding:2px 0;border-bottom:1px solid #edf0f3}
.hk-tpg-page .em-facts dt{color:#656e7d}
.hk-tpg-page .em-facts dd{color:#263a50}
html:root body.hk-tpg-page .cd .cd-btns{margin-top:auto!important}
html:root body.hk-tpg-page .cd .cd-btns>*{padding:5px 2px!important;min-height:32px!important}
.hk-tpg-page [hidden]{display:none!important}
@media(max-width:600px){.hk-tpg-page #em-search{margin-left:0;flex:0 1 220px}.hk-tpg-page #em-search:focus{font-size:16px}}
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
<script src="/assets/cd-detail.js?v=20261130b" defer></script>`}).replace('</head>','<link rel="stylesheet" href="/assets/recent-hero.css?v=20261213a"></head>'),sections);
