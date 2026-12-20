/* Leeds-only supplement for the standard university directory page. */
const title = '里茲大學｜數位媒體碩士與入學申請';
const desc = 'University of Leeds（利茲大學）Digital Media MA 2027 入學要求、傳媒學院中國院校名單、個人陳述六題與相關實習範例。';
const image = 'https://overseasuk.com/assets/social/university-of-leeds-share-20261220.png?v=20261220';
const imageAlt = '里茲大學數位媒體碩士｜傳媒學院認可名單、藝術背景與實習、個人陳述六題';
const meta = `<meta property="og:image" content="${image}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="600">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${imageAlt}">`;
const link=(href,label)=>`<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const guide='https://www.leeds.ac.uk/study/doc/accepted-chinese-institutions-postgraduate-admissions';
const ma='https://courses.leeds.ac.uk/j692/digital-media-ma';
const portal='https://www.leeds.ac.uk/masters-applying/doc/apply-masters-courses';
const card=(name,short,url,summary,source='里茲大學')=>`<article class="ld-card">
<h3>${name}</h3><p class="ld-intro">${short}</p>
<div class="ld-actions"><a href="${url}" aria-label="${name} 官方說明" target="_blank" rel="noopener">官方說明</a>
<details><summary aria-label="${name} 詳情">詳情</summary><div class="ld-notes"><p>${summary}</p><small>中文摘要 · ${link(url,source)} · 2026 年 12 月 20 日核對</small></div></details></div>
</article>`;
const courses=[
  card('數位媒體｜Digital Media MA','傳媒與傳播學院，重視媒體理論。數位媒體藝術、視覺傳達設計等相關背景可申請。',ma,
    '2027 年 9 月入學，全日制 12 個月，國際生全程學費 £30,400。要求英國二等一級榮譽學士學位或同等學歷，優先考慮相關科系。校方也會考慮其他學科的申請人，包括具備相關經驗或對數位媒體和傳播有興趣者。申請須交最新履歷及個人陳述。'),
  card('設計｜Design MA','設計管理與策略創新是設計碩士的方向之一，適合希望結合創作與商業決策的學生。','https://courses.leeds.ac.uk/a672/design-ma',
    '2027 年 9 月入學，全日制 12 個月，國際生全程學費 £33,700。要求英國二等一級榮譽學士學位或同等學歷，設計相關背景優先。校方可在遞交後要求作品集，呈現調研、構思與成品，團體作品須註明個人分工。'),
  card('行銷管理與廣告｜Marketing Management with Advertising MSc','商學院課程涵蓋品牌管理、廣告及數位行銷。請按申請回執上的正式課名查商學院名單。','https://courses.leeds.ac.uk/j795/marketing-management-with-advertising-msc',
    '2027 年 9 月入學，全日制 12 個月，國際生全程學費 £33,500。要求英國二等一級榮譽學士學位或同等學歷，接受各科系。課程探討消費者行為、品牌定位和媒體策略，並有獨立論文。')
];
const hero=`<section id="leeds-hero" class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">海外督導 OTC · 英國大學</div><h1 class="uni-hero-name">里茲大學</h1>
<p class="uni-hero-en">University of Leeds</p>
<p class="hero-sub">數位媒體、設計與行銷碩士申請</p>
<div class="actions"><a class="btn btn-primary" href="#consultation">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/universities/united-kingdom/" title="返回上級：英國大學">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
<aside class="service-hero-panel"><a href="#digital-media">數位媒體</a><a href="#leeds-courses">碩士 3 項</a><a href="#statement">陳述 6 題</a><a href="#asia-options">港新對照</a><a href="#universities">招生入口</a><a href="#fees">學費資助</a></aside>
</div></div></section>`;
const styles=`<style id="leeds-layout">
:root{--ld-text:400 12px/1.6 "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif}
html:root body:is(body,#otc-compact-layout) #leeds-hero :is(.eyebrow,.uni-hero-en,.hero-sub,.actions .btn,.service-hero-panel>a),#leeds-content,#leeds-content :is(p,li,summary,.ld-actions>a){font:var(--ld-text)!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero h1{font:700 26px/1.26 "Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important;margin:4px 0!important}
#leeds-hero .uni-hero-en{color:#efd598!important;margin:0 0 4px!important}
#leeds-hero .hero-sub{margin:0!important;color:#fff!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero .service-hero-panel:not(#hero-facts)>a{justify-content:center!important}
#leeds-hero a:focus-visible{outline:2px solid #ffd583!important;outline-offset:2px}
@media(max-width:740px){
html:root body:is(body,#otc-compact-layout) #leeds-hero h1{font-size:22px!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero .service-hero-layout{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:10px!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero :is(.actions,.service-hero-panel:not(#hero-facts)){display:flex!important;flex-flow:row wrap!important;gap:4px!important;width:100%!important;margin:0!important;justify-content:flex-start!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero .actions{margin-top:8px!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero :is(.actions .btn,.service-hero-panel:not(#hero-facts)>a){box-sizing:border-box!important;flex:none!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:22px!important;padding:0 4px!important;white-space:nowrap!important;align-items:center!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero .service-hero-panel:not(#hero-facts)>a{padding-left:8px!important}
html:root body:is(body,#otc-compact-layout) #leeds-hero .service-hero-panel:not(#hero-facts)>a:before{top:5px!important;left:2px!important}}
#leeds-content{overflow-wrap:anywhere;margin-bottom:24px}
#leeds-content :is(section,h2,h3),.uni-main .uni-section{scroll-margin-top:100px}
#leeds-content section+section{margin-top:18px}
#leeds-content h2{font-size:18px;margin:0 0 7px}
#leeds-content h3{font-size:14px;margin:0 0 6px}
#leeds-content p{margin:0 0 8px}
#leeds-content :is(ol,ul){padding-left:1.7em;margin:5px 0 10px}
#leeds-content :is(a:not(.ld-actions>a),a:not(.ld-actions>a):visited){color:#234d73;text-decoration:underline;text-underline-offset:2px}
#leeds-content .ld-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:10px 0}
#leeds-content .ld-card{display:flex;flex-direction:column;background:#fffdf8;padding:11px;border:1px solid #d7d6cc;border-radius:5px;min-width:0}
#leeds-content .ld-card .ld-intro{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;min-height:6.4em}
#leeds-content .ld-actions{position:relative;margin-top:auto;border-radius:5px;background:#e1e4e8;border:1px solid #c8ced6;overflow:hidden}
#leeds-content .ld-actions>a,#leeds-content .ld-actions summary{display:flex;align-items:center;justify-content:center;height:36px;width:50%;cursor:pointer;white-space:nowrap;text-decoration:none!important;border:0}
#leeds-content .ld-actions>a{position:absolute;top:0;left:0;color:#364152}
#leeds-content .ld-actions>a:hover{background:#d5dae0}
#leeds-content .ld-actions details{border:0;padding:0;margin:0;background:none}
#leeds-content .ld-actions summary{margin:0 0 0 50%;padding:0;border-left:1px solid #c8ced6;background:#4b5563;color:white;list-style:none}
#leeds-content summary::-webkit-details-marker{display:none}
#leeds-content summary:after{display:none}
#leeds-content .ld-actions summary:hover{background:#374151}
#leeds-content .ld-actions :is(a,summary):focus-visible{outline:2px solid #1b263d;outline-offset:-3px}
#leeds-content .ld-actions summary:focus-visible{outline-color:#ffdc8d}
#leeds-content .ld-notes{background:#fffdf8;color:#172b40;padding:10px;border-top:1px solid #c8ced6}
#leeds-content small{font-size:11px;color:#4b5563}
@media(max-width:950px){#leeds-content .ld-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){#leeds-content .ld-list{grid-template-columns:1fr}}
</style>`;
const asia = [
  card('香港城市大學｜創意媒體 P81','接受應屆生。數位策展、社群平台和互動媒體作品可用來說明研究興趣。','https://www.cityu.edu.hk/en/pg/programme/program-list/2027/school-of-creative-media/school-of-creative-media/p81',
    '創意媒體文學碩士結合人文、媒體與科技研究。2027 年 3 月 31 日截止，滾動審理。入學學歷非英語授課者可用 IELTS 申請，總分剛好 6.0 須另通過英語能力面試。','香港城市大學'),
  card('香港城市大學｜跨界領導學 P92','中文授課，涉及公共領導、社會創業和文化創新。可舉一次跨機構合作的實例。','https://www.cityu.edu.hk/pg/programme/program-list/2027/college-of-liberal-arts-and-social-sciences/college-of-liberal-arts-and-social-sciences/p92',
    '全日制一年。2027 年 3 月 31 日截止，滾動審理。中文授課仍有英語要求，入學學歷非英語授課者若以 IELTS 總分 6.0 申請，須另通過英語能力面試。','香港城市大學'),
  card('香港浸會大學｜媒體管理','重視媒體機構的營運與管理，具專業經驗者優先。非本地申請於 2027 年 6 月 7 日截止。','https://ar.hkbu.edu.hk/tpg-admissions/programmes/master-of-social-sciences-msocsc-in-media-management',
    '須具認可院校榮譽學士學位，提交 500 字英文短文說明學術興趣及目標。如有已發表作品或研究論文，可附樣本。本科非英語授課者若用 IELTS，總分至少 6.5。','香港浸會大學'),
  card('香港浸會大學｜國際新聞','國際新聞及財經新聞兩個方向，都涉及英文採訪與報道。非本地申請於 2027 年 6 月 7 日截止。','https://ar.hkbu.edu.hk/tpg-admissions/programmes/master-of-arts-ma-in-international-journalism-studies',
    '可交 500 字英文自述，或本人撰寫的英文新聞、研究論文等樣本。入圍者須面試。本科非英語授課者若用 IELTS，總分至少 6.5。','香港浸會大學'),
  card('新加坡國立大學｜當代東南亞','課程著重區域研究。申請人可用亞洲相關課程、論文或專題，說明對區域的認識。','https://fass.nus.edu.sg/sea/masters-by-coursework/admission-and-application/',
    '一般學歷途徑要求相關人文、社會科學、區域或跨學科背景，且須具備東南亞或亞洲相關知識。部分學歷途徑另須通過分班測試。母語與本科教學語言均非英語者，選用 IELTS 須達總分 6.5、各項至少 6.0。入圍後有面試。','新加坡國立大學')
];
const content=`<div id="leeds-content">
<section id="digital-media">
<h2>里茲大學數位媒體碩士｜Digital Media MA</h2>
<p>藝術本科申請這門課，值得先看兩處。成績單上有沒有媒體理論、視覺傳達或受眾研究等課程？實習中有沒有親自做過數位內容、社群經營或使用者研究？校方列出的相關背景包括偏重理論的數位媒體藝術與視覺傳達設計，也會考慮其他科系和相關經驗。</p>
<p><strong>中國大陸本科院校名單。</strong>${link(guide,'校方名單首頁')}目前標明適用於 2026/27 入學。${link(guide+'/page/3','傳媒與傳播學院名單')}所列最低均分為 75% 至 80%，視院校和課程而定。舉例來說，均分 86% 高於這個範圍，但若申請 2027 年 9 月入學，仍須核實新學年的要求。校方未提供以均分、實習數量或獎學金推算個人錄取機率的公式。</p>
<p><strong>雅思成績未出。</strong>2027 年課程容許先申請，IELTS Academic 要求總分 6.5、各項至少 6.0。已遞交的申請可查看電郵和${link(portal,'申請系統通知')}，按校方要求補交成績或近期寫作樣本。國際生一般申請期限為 2027 年 7 月 30 日，個別課程可提早截止。</p>
<p><a href="#statement">個人陳述六題</a> · <a href="#asia-options">香港及新加坡課程對照</a></p>
</section>
<section id="leeds-courses"><h2>2027 年英國碩士課程</h2>
<p>申請回執上的英文全名決定應查哪個學院。DM 可能指數位媒體，也可能指數位行銷或設計管理。後兩個方向可參考下列課程。三者均要求 IELTS 6.5、各項 6.0。${link('https://www.leeds.ac.uk/international-admissions/doc/entry-requirements','TOEFL iBT')} 若於 2026 年 1 月 21 日起應考，碩士一般要求總分 4.5、各項至少 4，須為同一次考場考試，開學時成績不超過兩年。</p>
<div class="ld-list">${courses.join('')}</div></section>
<section id="statement"><h2>數位媒體碩士的個人陳述</h2>
<p>${link(ma,'里茲大學課程頁')}要求分段編號回答六題。以下為中文摘要。</p>
<ol><li>哪些課程內容吸引你？過往有何相關學習？</li><li>為何選擇里茲？可談研究方向、師資或在地資源。</li><li>你想研究甚麼論文題目？</li><li>這個碩士如何幫助你達成長期目標？</li><li>你認為這個學科的價值在哪裡？</li><li>哪些技能、畢業專題或工作經驗讓你有能力修讀這門課？</li></ol>
<p><strong>實習寫法示例。</strong>假設你為展覽製作短片，可交代自己剪了哪兩版開場、怎樣比較觀眾反應，再提出想研究的問題，例如「作品特寫和藝術家訪談，哪種開場更能讓第一次接觸當代藝術的觀眾理解展覽？」只寫自己實際參與的工作。舉例中的研究題目由 OTC 擬定。</p></section>
<section id="asia-options"><h2>香港與新加坡｜2027 年選課對照</h2>
<p>同一段實習可有不同寫法。親自設計互動展覽，可從創意媒體談觀眾體驗。若負責預算與排期，可從媒體管理談如何分配資源。若想轉讀新聞或區域研究，則要說明寫作或研究的準備。</p>
<div class="ld-list">${asia.join('')}</div>
<small>2026 年 12 月 20 日核對。各校接受的英語證明和豁免條件不同，里茲允許先申請後補英語成績的安排不適用於判斷其他院校。</small>
</section></div>`;

// Apply only to the University of Leeds record. Keep pageShell's navigational
// content, links, contact actions, sharing controls and remaining school sections.
function enrich(html) {
  if(html.includes('id="leeds-content"'))return html;
  const previousTitle='里茲大學｜課程與入學申請';
  let page=html.replaceAll(previousTitle,title).replaceAll(encodeURIComponent(previousTitle),encodeURIComponent(title))
    .replace(/(<meta (?:name="(?:twitter:)?description"|property="og:description") content=")[^"]*/g,(_,before)=>before+desc)
    .replace(/<meta [^>]*(?:property="og:image[^"]*"|name="twitter:(?:image[^"]*|card)"|itemprop="image")[^>]*>\s*/g,'')
    .replace('</head>',meta+'\n'+styles+'\n</head>')
    .replace(/<section class="page-hero services-hero">[\s\S]*?<\/section>/,hero)
    .replace(/<section class="uni-section uni-school-info">[\s\S]*?<\/section>/,content)
    .replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習')
    .replace(/<p>海外督導雙語世界 · 招生部　｜　WhatsApp [^<]+<\/p>/,'');
  const share=page.match(/<div class="page-utility-bar" data-page-share>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
  if(share && share.index<page.indexOf('</main>'))page=page.replace(share[0],'').replace('<footer class="site-footer">',share[0]+'\n    <footer class="site-footer">');
  return page;
}
module.exports={title,desc,enrich};
