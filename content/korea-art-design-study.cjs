const {pageShell}=require('../site');
const a=require('./korea-art-design-study.json');
const {renderCardDirectory}=require('./card-directory.cjs');
const {renderSteps,STEP_CSS}=require('./step-flow.cjs');
const {heroFacts}=require('./hero-facts.cjs');
const facts=require('./hero-facts.json')[a.path.slice(0,-1)];
const d=a.directory;
const wa='https://wa.me/447947991572?text=';
const hero=`<section class="page-hero services-hero" data-hero-refined="true" aria-label="韓國設計留學"><div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">OTC · 韓國留學</div><h1>韓國設計</h1>
<h2>本科・插班・碩士・交換</h2><p class="hero-sub">從想做的作品找學系，再比較韓語門檻、實技考試和學費。</p>
<div class="actions"><a class="btn btn-primary" href="${wa+encodeURIComponent('你好，我想諮詢韓國設計留學')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/countries/south-korea/" title="韓國留學">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>
<a class="kad-link" href="https://www.topik.go.kr/" target="_blank" rel="noopener">TOPIK 官網 ↗</a></div><aside class="service-hero-panel"></aside></div></div></section>`;
const hongik=`<h4>產業設計碩士</h4><p>弘益大學的一般大學院和產業美術大學院都有產業設計方向。查簡章時先對照大學院的韓文名稱，再查該學期外國人招生名額與作品集格式。</p><p><a href="https://www.hongik.ac.kr/kr/education/notice-grad-department.do?articleNo=155999&amp;mode=view">一般大學院專業公告</a> · <a href="https://g-industrialarts.hongik.ac.kr/g-industrialarts/0102.do">產業美術大學院介紹</a></p><small>弘益大學官網 · 2026 年 12 月 13 日核對</small>`;
const cards=d.cards.filter(c=>c.mini).map(c=>({
 id:c.id,tab:c.tab,group:c.group,region:c.loc,title:c.zh,badge:c.tab==='arts'?'藝術與實務':'設計學系',
 desc:`<p class="kad-en">${c.en}</p>${/^QS/.test(c.tag||'')?`<p class="kad-qs">${c.tag}</p>`:`<p class="kad-qs kad-qs-alt">${c.tag}</p>`}`+c.prog+'<br>'+c.req,noteLabel:'學費',note:c.fee,
 more:`<p>${c.en} · ${c.loc}</p><p>${c.prog}</p>${c.id==='kad-hongik'?hongik:''}<h4>申請參考</h4><p>${c.req}</p><p>學費　${c.fee}</p><p>${c.tag||''}</p><small>資料整理於 2026 年 12 月 11 日。請按學位、校區和入學學期查閱該校最新簡章，第三方估算只供預算參考。</small>`,
 primary:{label:'官方說明',href:c.href},secondary:{label:'立即諮詢',href:wa+encodeURIComponent('你好，我想諮詢韓國設計留學・'+c.zh)}
}));
const group=(tab,title)=>`<section class="kad-info" id="${tab}"><h2>${title}</h2>${d.cards.filter(c=>c.tab===tab).map(c=>`<details id="${c.id}"><summary>${c.title}</summary>${c.steps?renderSteps(c.steps):''}${c.desc}${c.primary?'<a href="'+c.primary.href+'">官方說明 ↗</a>':''}</details>`).join('')}</section>`;
const route=d.cards[0];
const footer=`<section class="kad-info" id="gpa"><h2>碩士績點</h2>${a.masterGpa}</section>`+
 `<section class="kad-info" id="${route.id}"><h2>按學歷選路線</h2>${renderSteps(route.steps)}</section>`+
 group('portfolio','作品集與韓語')+group('cost','學費與生活預算')+group('service','申請服務')+d.footer;
const dir=renderCardDirectory({title:'院校比較',tabs:[{id:'design',label:'設計學系'},{id:'arts',label:'藝術與實務'}],
 groups:[{id:'seoul',label:'設計學系',desc:'視覺傳達、工業設計與數碼媒體'},{id:'arts',label:'藝術實務',desc:'影視、表演與跨領域設計'}],
 searchPlaceholder:'搜尋校名、地區或專業',groupTitle:'精選院校',cards,footer})
 .replace('x.textContent.toLowerCase()',"(x.textContent+' '+x.querySelector('template').content.textContent).toLowerCase()")
 .replace('if(location.hash){const h=r.querySelector(location.hash);if(h)h.scrollIntoView()}',
 "function jump(){const h=document.getElementById(location.hash.slice(1));if(h&&r.contains(h)){if(h.tagName==='DETAILS')h.open=true;h.scrollIntoView()}}addEventListener('hashchange',jump);jump()");
const css=`<link rel="stylesheet" href="/assets/recent-hero.css?v=20261213a">
<style id="kad-layout">
.kad-link{display:inline-block;margin-top:8px;font-size:12px;color:#f3d592!important}
html:root body.kad .services-hero .actions{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;flex-wrap:wrap!important;gap:5px!important}
html:root body.kad .services-hero .actions .btn{flex:0 0 auto!important;width:fit-content!important;min-width:0!important;min-height:24px!important;padding:4px 8px!important;font-size:12px!important;line-height:1.3!important}
html:root body.kad .cd .cd-search{width:220px!important;max-width:100%!important;min-width:0!important;height:30px!important;padding:4px 8px!important;flex:0 1 220px!important;font-size:12px!important}
html:root body.kad .cd .cd-search:focus{font-size:16px!important}
.kad .cd-search::placeholder{font-size:12px}
html:root body.kad .cd .cd-card{min-width:0;border:1px solid #dfd9cb!important;border-radius:7px;padding:12px!important;gap:6px;background:#fffcf6}
html:root body.kad .cd .cd-desc,.kad .cd .cd-note{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;line-height:1.65!important;overflow-wrap:anywhere}
html:root body.kad .cd .cd-desc{font-size:13px!important;height:6.6em!important;flex:none!important;-webkit-line-clamp:4}
.kad .cd .cd-note{font-size:12px;height:3.3em;-webkit-line-clamp:2;color:#60564b}
html body.kad .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
.kad .cd .cd-btns>*:focus-visible{outline:2px solid #c49826;outline-offset:-3px}
html:root:root body:is(body,#otc-compact-layout).kad .cd :is(.cd-card,.cd-sec)[style*="display: none"]{display:none!important}
.kad .cd .cd-foot{background:none;border:0;padding:0;color:#364152;font-size:13px}
.kad .kad-info,.kad #directory,.kad details{scroll-margin-top:90px}
.kad .kad-info{margin:24px 0}
.kad .kad-info h2,.kad .cd-head h2{font-weight:600;line-height:1.5;color:#1b263d;font-size:17px!important;border:none!important;padding:0!important}
.kad .kad-info h2:after{content:"";display:block;width:36px;height:1px;background:#ae9340;margin:6px 0 10px}
.kad .kad-info details{border-bottom:1px solid #dedbd3;padding:10px 0;line-height:1.75}
.kad .kad-info summary{cursor:pointer;color:#1b263d;font-weight:600}
.kad .kad-info table{width:100%;table-layout:fixed;border-collapse:collapse;overflow-wrap:anywhere;font-size:13px}
.kad .kad-info :is(th,td){padding:6px;border:1px solid #dfd9cb;text-align:left}
@media(max-width:600px){.kad .cd{padding-inline:12px}.kad .cd .cd-bar{gap:5px}.kad .cd .cd-tab{font-size:12px;padding:5px 10px}.kad .cd .cd-grid{gap:10px}}
</style>`;
module.exports=()=>heroFacts(pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',bodyClass:'professional-page kad',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:1200,imageHeight:600,imageAlt:a.name,body:hero+STEP_CSS+dir}).replace('</head>',css+require('./card-page-styles.cjs').graybar+'<style id="kad-en-qs">html:root body.kad:is(body,#otc-compact-layout) .cd .kad-en{font-family:Georgia,serif!important;font-size:11px!important;color:#74333a!important;margin:0 0 3px!important;line-height:1.35!important}html:root body.kad:is(body,#otc-compact-layout) .cd .kad-qs{display:table!important;background:#74333a!important;color:#fff!important;font-size:10.5px!important;font-weight:600!important;padding:1px 6px!important;border-radius:3px!important;margin:0 0 5px!important}html:root body.kad:is(body,#otc-compact-layout) .cd .kad-qs-alt{background:#ae9340!important}</style></head>'),facts);
