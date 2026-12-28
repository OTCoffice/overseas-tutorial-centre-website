// Shared only by the career and internship service pages.
const {pageShell}=require('../site');
const {renderCardDirectory}=require('./card-directory.cjs');
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

const toneCss=(groups,cards)=>{const tones=[['#1b263d','#f2f4f8'],['#74333a','#faf1f1'],['#2f6b6b','#eef5f4'],['#8a6f22','#fbf6e8'],['#526780','#f0f3f7']];const b='html body.career-refresh .cd .cd-card';return groups.map((g,i)=>{const [c,t]=tones[i%5],k=`${b}[data-tab="${g.id}"]`;return `${k}{background:${t};border-color:${c}33;border-top:3px solid ${c}}${k} h3,${k} .detail-facts dt{color:${c}}${k} .cd-chips>*{background:#fff;color:${c};border-color:${c}55}`}).join('')};

const jlCss=(groups)=>{const tones=['#1b263d','#74333a','#2f6b6b','#8a6f22','#526780'],r='html body.career-refresh';return groups.map((g,i)=>`${r} .jl-grid[data-sec="${g.id}"] .jl-card{border-top-color:${tones[i%5]}}${r} .jl-grid[data-sec="${g.id}"] :is(h4,a){color:${tones[i%5]}}`).join('')+`
${r} .cd .jl-in{display:none!important}
${r} .jl-grid{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start}
${r} .jl-grid[hidden],${r} .jl-card[hidden],${r} .jl-card li[hidden]{display:none!important}
${r} .jl-card{background:#fff;border:1px solid #d9d7ce;border-top:3px solid;border-radius:5px;padding:9px 12px;min-width:0}
${r} .jl-card h4{margin:0 0 4px;font-size:13px}
${r} .jl-card ul{list-style:none;margin:0;padding:0}
${r} .jl-card li{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0;padding:4px 0;border-top:1px dotted #e2ddd0;font-size:12px}
${r} .jl-card a{text-decoration:underline;text-underline-offset:3px;min-width:0;overflow-wrap:anywhere}
${r} .jl-card small{flex:none;max-width:45%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#7a808a;font-size:11px}
${r} .jl-dlg{border:0;padding:0;border-radius:8px;width:min(440px,calc(100% - 28px));max-height:calc(100vh - 28px);overflow:auto}
${r} .jl-dlg::backdrop{background:rgba(27,38,61,.55)}
${r} .jl-box{padding:34px 12px 12px!important;position:relative;font-size:12px;line-height:1.8}
${r} .jl-x{position:absolute;right:8px;top:2px;border:0;background:none;font-size:24px;cursor:pointer;color:#74333a;width:34px;height:34px}
@media(max-width:900px){${r} .jl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){${r} .jl-grid{grid-template-columns:1fr}}`};
module.exports=a=>{
 const groups=[...new Set(a.catalogue.map(c=>c.group))].map((id,i)=>({id,label:id,anchor:'group-'+i}));
 const directory=renderCardDirectory({title:a.directoryTitle||(a.slug==='internship-coaching'?'實習與作品目錄':'求職輔導目錄'),subtitle:a.directorySummary||(a.slug==='internship-coaching'?'精選 12 個項目與資源入口、15 項作品練習，並非完整招聘名單。核對日期 2026 年 12 月 15 日。':'24 項輔導內容與 12 個行業方向。可按需要組合，具體數量與課次在委託前確認。'),tabs:groups.map(g=>({id:g.id,label:g.label})),groups,cards:a.catalogue,searchPlaceholder:'搜尋行業、項目或技能',groupTitle:'按分類查閱',footer:a.directoryFooter||(a.slug==='internship-coaching'?'招聘狀態可能更新。外部項目直接連到主辦方；作品練習是準備範例，不代表僱主職缺。':'行業卡列出職位與準備方向，不代表 OTC 正在招聘或已有該行業導師。')}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
 const prompt='你好，我想諮詢'+a.name+'。\n專業及年級／工作背景：\n目標職位與地區：\n可開始時間與申請期限：\n現有履歷與作品：';
 const hero=`<section class="page-hero services-hero" data-hero-refined="true" data-hero-size="compact"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">海外督導 OTC · 職涯服務</div><h1>${esc(a.name)}</h1><h2>${esc(a.sub)}</h2><p class="hero-sub">${esc(a.summaryZh)}</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent(prompt)}">立即諮詢</a><a class="btn btn-secondary" href="/zh/services/" title="服務總覽">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="內容分類">${groups.map(g=>`<a href="#${g.anchor}"><span>${esc(g.label)}</span><span>${a.catalogue.filter(c=>c.group===g.id).length} 項</span></a>`).join('')}</aside></div></div></section>`;
 const body=hero+`<main class="career-content"><section class="career-intro"><h2>${esc(a.introTitle||'從目前階段開始')}</h2><p>${esc(a.intro)}</p><div class="career-stages">${a.stages.map(([t,d,u])=>`<article><h3><a href="${esc(u)}">${esc(t)}</a></h3><p>${esc(d)}</p></article>`).join('')}</div></section>${directory}<div class="career-guidance"><span id="topic-1"></span><span id="practice"></span><span id="career-change"></span>${a.serviceSections.map(([id,title,html])=>`<section class="career-section" id="${id}"><h2>${esc(title)}</h2><div>${html}</div></section>`).join('')}<section class="career-section" id="section-8"><h2>常見問題</h2><div>${a.faqs.map(([q,answer])=>`<details><summary>${esc(q)}</summary><p>${esc(answer)}</p></details>`).join('')}</div></section><section class="career-section" id="consultation"><h2>相關服務</h2><div class="related-links">${a.relatedLinks.map(([u,t])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div></section></div></main>`;
 const interactions=`<script>document.addEventListener('DOMContentLoaded',()=>{const contact=document.querySelector('.cdx-c');if(contact)contact.hidden=true;document.querySelectorAll('#hero-facts a').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(!target)return;const q=document.querySelector('.cd-search');q.value='';const tab=[...document.querySelectorAll('.cd-tab')].find(b=>b.dataset.tab===target.dataset.sec);tab?.click()}))});</script>`;
 let html=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',bodyClass:'career-refresh',description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.name,body:body+interactions});
 html=require('./hero-facts.cjs').heroFacts(html,groups.map(g=>({label:g.label,note:'',value:a.catalogue.filter(c=>c.group===g.id).length+' 項',href:'#'+g.anchor})));
 if(a.slug==='internship-coaching') html=html.replace('<section class="cd" id="directory">','<section class="cd fd jl" id="directory">');
 if(a.slug==='english-cv-interview-support') html=html.replace('</table></div>', '</table></div><p class="otc-pay-note">付款前請先下載閱讀<a href="/downloads/otc-confidentiality-undertaking.pdf" download>《資料保密承諾》</a>，按<a href="/zh/confidentiality/">說明</a>簽妥回傳。</p>');
 const tone=a.slug==='internship-coaching'?`<style id="career-card-tones">${toneCss(groups)}${jlCss(groups)}</style><script defer src="/assets/card-index.js?v=20261228"></script>`:'';
 return html.replace('</head>',`<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><style id="career-refresh-style">
html:root body.career-refresh:is(body,#otc-compact-layout) #hero-facts.hf-compact{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}
html:root body.career-refresh:is(body,#otc-compact-layout) #hero-facts.hf-compact>a{flex-direction:row!important;align-items:center!important;justify-content:space-between!important;padding:0 6px!important;min-height:22px!important;height:22px!important;gap:4px!important;color:#263747!important}
html:root body.career-refresh:is(body,#otc-compact-layout) #hero-facts :is(.hf-label,.hf-value){font-size:12px!important;font-weight:400!important;color:#263747!important;line-height:1.6!important;letter-spacing:normal!important}
@media(max-width:700px){html:root body.career-refresh:is(body,#otc-compact-layout) #hero-facts.hf-compact{grid-template-columns:repeat(2,minmax(0,1fr))!important}}

body.career-refresh .career-content{max-width:1120px;margin:auto;padding:0 20px 30px;font-size:12px;line-height:1.8;color:#263747}
body.career-refresh .career-content h2{font-size:17px;line-height:1.5;color:#1b263d;margin:0 0 10px}
body.career-refresh .career-content h3{font-size:14px;margin:0 0 5px}
body.career-refresh .career-intro{padding:22px 0 14px}
body.career-refresh .career-intro>p{max-width:850px}
body.career-refresh .career-stages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:18px}
body.career-refresh .career-stages article{border-top:2px solid #ac9446;padding-top:10px}
body.career-refresh .career-stages article:nth-child(2){border-color:#74333a}body.career-refresh .career-stages article:nth-child(3){border-color:#68827e}body.career-refresh .career-stages article:nth-child(4){border-color:#728092}
body.career-refresh .career-stages p{margin:0}
body.career-refresh .career-section{display:grid;grid-template-columns:170px minmax(0,1fr);gap:25px;border-top:1px solid #d9d7ce;padding:20px 0;scroll-margin-top:85px}
body.career-refresh .career-section p:first-child{margin-top:0}body.career-refresh .career-section p:last-child{margin-bottom:0}
body.career-refresh .career-section li{margin-bottom:7px}body.career-refresh .career-section ol{padding-left:20px;margin:0}
body.career-refresh .career-section dt{font-weight:700}body.career-refresh .career-section dd{margin:0 0 10px}
body.career-refresh .career-section details{border-bottom:1px solid #e6e0d5;padding:9px 0}body.career-refresh summary{cursor:pointer}
body.career-refresh .related-links{display:flex;flex-wrap:wrap;gap:8px 20px}
body.career-refresh .fee-scroll,body.career-refresh .cd-fee-table{overflow:auto}
body.career-refresh .career-section table{width:100%;border-collapse:collapse;font-size:12px}body.career-refresh .career-section th,body.career-refresh .career-section td{padding:9px;border:1px solid #d9d7ce;text-align:left;vertical-align:top}body.career-refresh .career-section th{background:#f5f2eb}
body.career-refresh .cd{padding:4px 0 24px;font-size:12px}body.career-refresh .cd-head h2{border:0;padding:0}
body.career-refresh .cd .cd-grid{gap:12px}body.career-refresh .cd .cd-card{padding:13px;border:1px solid #d9d7ce;border-radius:5px;gap:7px;min-width:0}
body.career-refresh .cd .cd-desc{display:block;overflow:visible;font-size:12px;line-height:1.75;min-height:0;max-height:none;flex:none}
body.career-refresh .detail-facts{margin:0;overflow-wrap:anywhere}body.career-refresh .detail-facts dt{color:#6b6b6b;font-weight:400;margin-top:6px}body.career-refresh .detail-facts dd{margin:0;color:#263747}body.career-refresh .cd-card h3{overflow-wrap:anywhere}
body.career-refresh .cd .cd-tab{font-size:12px;padding:4px 10px}
body.career-refresh .cd .cd-search{width:220px;min-width:0;max-width:100%;height:30px;padding:4px 8px;font-size:12px;flex:0 1 220px;border-radius:4px}
body.career-refresh .cd .cd-search:focus{font-size:16px}body.career-refresh .cd-search::placeholder{font-size:12px}
html body.career-refresh .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body.career-refresh .cd .cd-btns .cd-p,html body.career-refresh .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;text-decoration:none;white-space:nowrap}
html body.career-refresh .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}html body.career-refresh .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}html body.career-refresh .cd .cd-btns .cdx-btn:hover{background:#374151}html body.career-refresh .cd .cd-btns .cd-p:hover{background:#d5dae0}
body.career-refresh .career-content :is(a,button,input,summary):focus-visible{outline:2px solid #526780;outline-offset:2px}
html body.career-refresh .services-hero .service-hero-layout{display:grid;grid-template-columns:1.4fr 1fr;gap:24px}
html body.career-refresh .services-hero .service-hero-panel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;align-content:center}
html body.career-refresh .services-hero .service-hero-panel a{display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:22px;height:22px;padding:0 6px;border:0;border-left:2px solid #b7a05d;background:#f8f5ed;color:#263747;border-radius:2px}
html body.career-refresh .services-hero .service-hero-panel a:nth-child(4n+2){border-color:#718f89}html body.career-refresh .services-hero .service-hero-panel a:nth-child(4n+3){border-color:#a85b4a}html body.career-refresh .services-hero .service-hero-panel a:nth-child(4n){border-color:#8293aa}
html body.career-refresh .services-hero .service-hero-panel a:before{display:none}
html body.career-refresh .services-hero :is(.eyebrow,h2,p,.btn,.service-hero-panel span){font-size:12px!important;font-weight:400!important;line-height:1.6!important;letter-spacing:normal;writing-mode:horizontal-tb}
html body.career-refresh .services-hero h1{font-family:'Noto Serif TC','Noto Serif CJK TC',serif!important;font-weight:700!important;font-size:28px!important}
html body.career-refresh .services-hero .actions{display:flex;flex-wrap:wrap;gap:4px}
html body.career-refresh .services-hero .actions .btn{display:inline-flex;align-items:center;justify-content:center;min-height:22px;height:22px;padding:0 7px;box-sizing:border-box;flex:none;width:auto}
@media(max-width:700px){body.career-refresh .career-stages{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}body.career-refresh .career-section{grid-template-columns:1fr;gap:3px}html body.career-refresh .services-hero .service-hero-layout{grid-template-columns:1fr;gap:12px}html body.career-refresh .services-hero h1{font-size:22px!important}html body.career-refresh .services-hero .service-hero-panel{grid-template-columns:repeat(2,minmax(0,1fr))}body.career-refresh .career-content{padding:0 16px 24px}body.career-refresh .cd .cd-search{margin-left:0}}
</style>${tone}</head>`);
};
