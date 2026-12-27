const { renderStudyNote, style: noteStyle } = require('./study-topic-note.cjs');
const {pageShell}=require('../site');
const a=require('./phd-application-coaching.json');
const {renderCardDirectory}=require('./card-directory.cjs');
// 計劃書小卡：學費／期程／要求 改為 篇幅／內容／注意
const ppLabels=h=>h.replace(/<article\b[^>]*id="pp-\d+"[\s\S]*?<\/article>/g,x=>x.replace('<dt>學費</dt>','<dt>篇幅</dt>').replace('<dt>期程</dt>','<dt>內容</dt>').replace('<dt>要求</dt>','<dt>注意</dt>'));
const __page=()=>{
const intro='你好，我想諮詢博士申請。\n專業、學位及畢業年月：\n研究方向：\n研究／論文／項目經歷：\n目標國家及入學時間：\n語言程度及資助需要：\n目前最想解決的問題：';
const wa='https://wa.me/447947991572?text='+encodeURIComponent(intro);
const email='mailto:office@overseasuk.com?subject='+encodeURIComponent('博士申請｜立即諮詢')+'&body='+encodeURIComponent(intro);
const cover=a.shareImageZh+'?'+a.socialImageVersion;
const btn=`<div class="phd-actions"><a class="phd-button" href="${wa}">立即諮詢 <span aria-hidden="true">↗</span></a><a class="phd-email" href="${email}">電郵諮詢 →</a></div>`;
const heroBtn=`<div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢<span class="phd-cta-long">｜開始規劃申博</span></a><a class="btn btn-secondary" href="${email}">電郵諮詢</a></div>`;
return pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:cover,imageWidth:1200,imageHeight:600,imageAlt:'博士申請：研究方向、導師與資助、研究計劃及面試',body:`
<style>
.phd-layout .phd-intro{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:26px 0;border-top:3px solid #263e4f;border-bottom:1px solid #cacbc5;margin-top:28px}
.phd-layout .phd-intro h2{font-size:28px;margin:0 0 10px;line-height:1.4}.phd-intro p{font-size:15px;margin:0;color:#43525b;line-height:1.8}.phd-intro .phd-kicker{font-size:12px;margin-bottom:8px;color:#8b7549}.phd-intro .phd-button{flex-shrink:0}
.phd-steps{margin:0;padding-left:22px}.phd-steps li{padding:0 0 14px 6px;font-size:15px;line-height:1.8}.phd-steps li:last-child{padding-bottom:0}.phd-steps strong{display:block;color:#263e4f}.phd-steps span{color:#43525b}
.phd-table-wrap{overflow-x:auto;margin:16px 0}.phd-layout table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.8}.phd-layout th,.phd-layout td{text-align:left;border-bottom:1px solid #d8d9d2;padding:12px 14px;vertical-align:top}.phd-layout thead{background:#eaece7}.phd-layout tbody th{white-space:nowrap;font-weight:600}.phd-layout .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:700px){.phd-layout .phd-intro{align-items:flex-start;flex-direction:column}.phd-layout th,.phd-layout td{padding:10px 6px;font-size:12px}.phd-steps li{font-size:14px}}

.phd-layout{max-width:1040px;margin:0 auto;padding:0 32px 56px}
.phd-layout *{box-sizing:border-box}
.phd-kicker{font:11px/1.5 Arial,sans-serif;letter-spacing:.16em;color:#637077;margin:0 0 14px}

.phd-actions{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.phd-button{display:inline-flex;align-items:center;gap:32px;background:#203c50;color:#fff!important;padding:12px 22px;text-decoration:none!important;font-size:15px;border-radius:2px}
.phd-button:hover{background:#34556a}.phd-email{font-size:14px;color:#324e60;text-underline-offset:5px}
.phd-layout a:focus-visible{outline:3px solid #a88a43;outline-offset:4px}

.phd-row{display:grid;grid-template-columns:210px minmax(0,1fr);gap:32px;padding:26px 0;border-bottom:1px solid #d8d9d2;scroll-margin-top:24px}
.phd-label{display:flex;gap:14px;align-items:baseline}.phd-label span{font:12px/1.5 Georgia,serif;color:#917d56}
.phd-layout .phd-label h2{font-size:18px;line-height:1.6;font-weight:600;margin:0;color:#263e4f}
.phd-text p{font-size:15px;line-height:1.95;margin:0 0 12px;color:#43525b}.phd-text p:last-child{margin-bottom:0}
.phd-text strong{font-weight:600}.phd-contact{margin-top:30px;padding:26px 30px;background:#eaece7;border-left:3px solid #8e7c55}
.phd-layout .phd-contact h2{font-family:"Noto Serif TC","Songti TC",serif;font-size:24px;margin:0 0 10px}.phd-contact p{font-size:14px;line-height:1.85;margin:0 0 16px}.phd-contact .phd-contact-meta{margin:16px 0 0;font-size:12px;color:#5b686d}
.phd-references{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:36px;margin-top:30px;align-items:start}
.phd-layout .phd-references h2{font-size:16px;margin:0 0 10px}.phd-references p,.phd-references li{font-size:12px;line-height:1.85;color:#647078}.phd-references ul{padding-left:18px;margin:0}.phd-references a{color:#48616e}
.phd-cover{margin:0}.phd-cover img{display:block;width:100%;height:auto;border:1px solid #d7dbd6}.phd-cover figcaption{font-size:10px;margin-top:6px;color:#788083}
@media(max-width:700px){.phd-layout{padding:0 20px 36px}.phd-row{grid-template-columns:1fr;gap:10px;padding:22px 0}.phd-text p{font-size:14px}.phd-contact{padding:22px}.phd-references{grid-template-columns:1fr;gap:20px}.phd-cover{max-width:220px}}
#insar-phd{scroll-margin-top:92px;padding-top:20px;overflow-wrap:anywhere}
#insar-phd .phd-text,#insar-phd .phd-text p{font-size:14px;line-height:1.8;color:#354450}
#insar-phd .phd-text h3{font-size:15px;line-height:1.6;color:#1b263d;margin:18px 0 8px}
#insar-phd .insar-award{padding:13px 16px;background:#f9f6ee;border-left:3px solid #ae9340}
#insar-phd .insar-award h3{margin-top:0}
#insar-phd .phd-text ul{margin:0;padding-left:18px}
#insar-phd .phd-text li{margin:0 0 10px}
#insar-phd a{color:#74333a;text-decoration:underline;text-underline-offset:3px}
html body .phd-layout #topic-insar .cd-btns .cd-s{background:#4b5563;color:#fff}
html body .phd-layout #topic-insar .cd-btns .cd-s:hover{background:#374151}
html:root body:is(body,#otc-compact-layout) .phd-layout .cd .cd-search{box-sizing:border-box;width:220px;max-width:100%;min-width:0;min-height:30px;height:30px;flex:0 1 220px;padding:4px 8px;font-size:12px}
html:root body:is(body,#otc-compact-layout) .phd-layout .cd .cd-search::placeholder{font-size:12px}
@media(max-width:700px){
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero h1{font-family:"Noto Serif CJK TC","Noto Serif TC",serif!important;font-size:22px!important;font-weight:700!important;line-height:1.3!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero :is(.eyebrow,h2,p,.actions .btn,#hero-facts.hf-compact .hf-value,#hero-facts.hf-compact .hf-count),html:root body:is(body,#otc-compact-layout) .phd-layout .cd :is(.cd-tab,.cd-card .cd-desc,.cd-card .cd-desc>p){font-family:Arial,"Noto Sans TC",sans-serif!important;font-size:12px!important;font-weight:400!important;line-height:1.5!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions,#hero-facts.hf-compact),html:root body:is(body,#otc-compact-layout) .phd-layout .cd .cd-bar{display:flex!important;flex-flow:row wrap!important;justify-content:flex-start!important;align-items:center!important;gap:4px!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero .actions{margin-top:10px!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions .btn,#hero-facts.hf-compact>a),html:root body:is(body,#otc-compact-layout) .phd-layout .cd .cd-tab{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;flex-direction:row!important;width:max-content!important;min-width:0!important;max-width:100%!important;min-height:22px!important;height:22px!important;padding:0 5px!important;margin:0!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.hf-compact:not(.hf-lite)>a{padding:0 4px 0 9px!important;gap:0!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.hf-compact:not(.hf-lite)>a::before{top:50%!important;transform:translateY(-50%)!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.hf-compact .hf-count{display:inline!important;margin:0!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions .phd-cta-long,.actions .btn[href^="mailto:"],#hero-facts.hf-compact .hf-note,#hero-facts.hf-compact .hf-more){display:none!important}
html:root body:is(body,#otc-compact-layout) .page-hero.services-hero a:focus-visible{outline:2px solid #fff!important;outline-offset:1px!important}
html:root body:is(body,#otc-compact-layout) .phd-layout .cd .cd-search:focus{font-size:16px}
.phd-layout .cd{padding-left:0;padding-right:0}
.phd-layout .cd .cd-card,.phd-layout .cd .cd-grid,.phd-layout .phd-text{min-width:0;overflow-wrap:anywhere}
#insar-phd .insar-award{padding:10px 12px}
}
</style>
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · PHD APPLICATION COACHING</div><h1>博士申請</h1><h2>博士申請與研究規劃</h2><p class="hero-sub">提供選校與導師、研究計劃、申請文書及面試輔導。可選單項服務或全程申請。</p>${heroBtn}<p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"><a href="#sec-svc"><strong>服務內容</strong><span>選校、文書與面試</span></a><a href="#sec-p-ldn"><strong>英國院校</strong><span>倫敦、英格蘭、蘇威北愛</span></a><a href="#sec-p-use"><strong>北美院校</strong><span>美國東岸、中南、西岸、加拿大</span></a><a href="#sec-p-west"><strong>歐洲院校</strong><span>西歐、德語區、北歐、南歐、中東歐</span></a><a href="#sec-p-au8"><strong>澳洲院校</strong><span>八大名校與政府全獎</span></a><a href="#sec-p-subject"><strong>學科規劃</strong><span>遙感、社會學、運動教練、藝術史</span></a><a href="/zh/services/europe-phd/"><strong>歐洲讀博</strong><span>各國制度與職缺</span></a></aside></div></div></section>

<div class="phd-layout">
<section class="phd-intro"><div><p class="phd-kicker">博士申請輔導</p><h2>服務內容</h2><p>選校、文書、面試及錄取跟進，按申請進度安排輔導。</p></div><a class="phd-button" href="${wa}">立即諮詢 <span aria-hidden="true">↗</span></a></section>
${renderStudyNote(a.prospectNote)}
${ppLabels(renderCardDirectory(a.directory))}
<section id="insar-phd" class="phd-row" aria-labelledby="insar-phd-title">
<div class="phd-label"><h2 id="insar-phd-title">InSAR 全獎博士與簽證</h2></div>
<div class="phd-text">
<p><strong>做 InSAR 研究，國際生仍有機會申請全獎博士。</strong>校方審核錄取和資助，簽證由主管機關另行審查。只憑「干涉合成孔徑雷達」這個研究方法，無法預測個人的簽證結果。</p>
<section class="insar-award" aria-labelledby="insar-exeter">
<h3 id="insar-exeter">英國艾希特大學（University of Exeter）｜2027 年 9 月入學</h3>
<p><a href="https://www.exeter.ac.uk/study/funding/award/?id=6058">InSAR 閉合相位與土壤水分、植被變化監測（6058）</a>採用 Sentinel-1 和 NISAR 衛星觀測資料。研究重點是分辨土壤濕度和植被變化對雷達訊號的影響。</p>
<p><strong>申請截止為 2027 年 1 月 7 日 23:59（英國時間）。</strong>同一輪 GW4+ 博士培訓計劃只能選一個題目。通常要求相當於英國二等一或以上榮譽學位，二等二另有碩士者也可獲考慮。申請須用指定格式的個人陳述，並備妥履歷、成績單、兩位推薦人及適用的英語證明。</p>
<p><strong>資助採競爭制。</strong>國際生全獎名額有限。2027 年獲此全獎者按本地生標準收費，由獎學金支付學費，另有 3.5 年全日制生活津貼。校方列出的 2026/27 年度津貼基準為每年 £21,805，入學年度金額以正式通知為準。簽證費、醫療附加費和搬遷費自理。</p>
</section>
<h3>各地簽證與資助</h3>
<ul>
<li><strong>英國</strong>　向學校確認錄取信上的 CAH3 學科代碼，再依國籍及簽證身分核對 ATAS 要求。適用者須在申請學生簽證前取得證書。其他 UKRI 資助項目也要另問校方是否承擔國際學費差額。<a href="https://www.gov.uk/guidance/academic-technology-approval-scheme">ATAS 指引</a> · <a href="https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-atas-academic-technology-approval-scheme-atas">學科與豁免名單</a> · <a href="https://www.ukri.org/apply-for-funding/ukri-funded-studentships/">UKRI 資助</a></li>
<li><strong>美國</strong>　申請 F-1 時要備妥學校簽發的 I-20。領事官員可要求學術背景、經費及學成離境意向的證明，部分個案須進一步行政審查。中國籍申請人另須核對第 10043 號總統公告對部分 F／J 申請人的限制與例外，包括與支持軍民融合的特定機構之間的就學、任職、研究或資助關係。<a href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html">美國國務院</a> · <a href="https://public-inspection.federalregister.gov/2020-12217.pdf">公告原文</a></li>
<li><strong>澳洲</strong>　研究型博士的學生簽證申請須接受 PIC 4003B 關鍵技術風險審查。適用 8208 條件的持有人如改讀涉及關鍵技術的新課程或研究題目，須事先取得書面批准。國際生可向大學申請 RTP，核對獎助通知是否同時涵蓋學費及生活津貼。<a href="https://www.homeaffairs.gov.au/about-us/our-portfolios/national-security/technology-and-data-security/critical-technology">澳洲內政部</a> · <a href="https://www.education.gov.au/research-block-grants/research-training-program/research-training-program-frequently-asked-questions-students">RTP 資助</a></li>
<li><strong>荷蘭</strong>　若以研究人員身分申請居留，先確認研究機構有無認可擔保資格，再看聘僱合約或接待協議所列的研究內容、經費及期限。其他歐洲國家的規定各異。<a href="https://ind.nl/en/residence-permits/work/residence-permit-researcher-directive-eu-2016801">荷蘭移民局</a> · <a href="/zh/services/europe-funded-phd/">歐洲受薪博士</a></li>
</ul>
<h3>研究方向與聯絡準備</h3>
<p>做地表形變的同學可對照<a href="https://cometarchive.leeds.ac.uk/earth-observation/insar/">英國 COMET 的地震與火山研究</a>、<a href="https://research.tudelft.nl/en/publications/evaluation-of-insar-monitoring-data-for-post-tunnelling-settlemen/">荷蘭代爾夫特理工大學的隧道施工沉陷研究</a>及<a href="https://geodesy.curtin.edu.au/research/insar/">澳洲科廷大學的地表位移研究</a>。這些連結介紹研究成果，招生及資助情況須另向團隊確認。</p>
<p>先用一段摘要說清楚研究對象、資料來源、實際用途和本人貢獻。聯絡導師時可附履歷和公開論文，確認國際生能否參與、資料使用限制及資助年限。申請時如實申報學經歷、資助及合作機構。</p>
<p><small>官方資料核對於 2026 年 12 月 21 日。個人資格以校方及主管機關書面決定為準。</small> <a href="#consultation">博士申請諮詢</a></p>
</div></section>
<script>(()=>{function reveal(){const h=document.getElementById(location.hash.slice(1));if(!h)return;const r=h.closest('.cd');if(r){const card=h.matches('.cd-card')?h:[...r.querySelectorAll('.cd-card')].find(x=>x.dataset.sec===h.dataset.sec);if(card){const tab=[...r.querySelectorAll('.cd-tab')].find(b=>b.dataset.tab===card.dataset.tab);const q=r.querySelector('.cd-search');if(q)q.value='';if(tab)tab.click();}}requestAnimationFrame(()=>h.scrollIntoView());}window.addEventListener('hashchange',reveal);document.addEventListener('click',e=>{const l=e.target.closest('a');if(l&&l.getAttribute('href')?.startsWith('#')&&l.hash===location.hash)requestAnimationFrame(reveal)});if(location.hash)reveal();})();</script>
<section class="phd-contact" id="consultation"><h2>申博諮詢</h2><p>請提供學歷與專業、研究方向、目標國家、入學時間及資助需要。未確定的項目可留空。</p>${btn}<p class="phd-contact-meta">海外督導 OTC｜海圖規劃・留學諮詢<br>WhatsApp +44 7947 991572 · <a href="${email}">office@overseasuk.com</a></p></section>
${renderStudyNote(a.studyNote)}
<section class="phd-references" id="canada-humanities-funding"><div><h2>加拿大人文社科研究碩士與博士資助</h2><p>預算有限可先比較研究型碩士的資助與學費差額，不只看校名。社會學例子：<a href="https://www.ualberta.ca/en/sociology/graduate-programs/awards-and-funding/funding.html">University of Alberta</a> 全日制論文型 MA 兩年四個學期保證資助，約 CAD 37,500，暑期不含資助；學費須由收入支付。<a href="https://arts.ucalgary.ca/sociology/future-students/graduate/fees-and-funding">University of Calgary</a> 論文型 MA 國際生首 24 個月至少 CAD 24,000（兩年合計）；PhD 國際生首四年每年至少 CAD 24,000。<a href="https://www.mcgill.ca/sociology/grad/fellowships">McGill</a> 優先資助博士，碩士資助需視學系資源而定。</p><p>資助包可能含助教及研究助理工作，務必看錄取信中實際金額、學費扣除、年限、夏季和保證條件。研究型碩士不保證升博士；博士資助不等於畢業有教職。除學術外可考慮政策研究、社會調查、項目評估及市場研究等方向，可在碩士階段加強定量、訪談與資料分析技能。按本科專業、研究興趣、方法訓練及畢業去向選課。核對：2026 年 12 月 21 日。</p></div></section>
<section class="phd-references" id="sources"><div><h2>官方資料</h2><p>申請要求以院校公布為準。OTC 不保證錄取或獎學金。</p><ul><li><a href="https://www.ox.ac.uk/admissions/graduate/application-guide/starting-your-application/research-project-and-supervisor">Oxford｜研究項目與導師</a></li><li><a href="https://www.ox.ac.uk/admissions/graduate/application-guide/supporting-documents/research-proposal">Oxford｜研究計劃要求</a></li><li><a href="https://euraxess.ec.europa.eu/jobs">EURAXESS｜研究職位與資助</a></li></ul><p><a href="/zh/application-service-standards/">申請服務準則</a> · <a href="/zh/services/">所有服務</a></p></div><figure class="phd-cover"><img src="${cover}" width="1200" height="600" alt="博士申請：研究方向、導師與資助、研究計劃及面試" loading="lazy"><figcaption>海外督導 OTC · 博士申請</figcaption></figure></section>
</div>`});};

const GRAYBAR='<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
const {apcss,rulecss}=require('./card-page-styles.cjs');
const AP=/<div class="cd-top">(?:(?!<\/div>)[\s\S])*<\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g;
module.exports=()=>__page().replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/study/">').replace(AP,(m,t,mid,top,en)=>`<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`).replace('</head>',noteStyle+GRAYBAR+apcss+rulecss+'<style>.cd .cd-sec{scroll-margin-top:92px}</style></head>');
