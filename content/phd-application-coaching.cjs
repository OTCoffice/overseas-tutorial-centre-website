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
const heroBtn=`<div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢｜開始規劃申博</a><a class="btn btn-secondary" href="${email}">電郵諮詢</a></div>`;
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
</style>
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · PHD APPLICATION COACHING</div><h1>博士申請</h1><h2>博士申請與研究規劃</h2><p class="hero-sub">提供選校與導師、研究計劃、申請文書及面試輔導。可選單項服務或全程申請。</p>${heroBtn}<p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"><a href="#sec-svc"><strong>服務內容</strong><span>選校、文書與面試</span></a><a href="#sec-p-ldn"><strong>英國院校</strong><span>倫敦、英格蘭、蘇威北愛</span></a><a href="#sec-p-use"><strong>北美院校</strong><span>美國東岸、中南、西岸、加拿大</span></a><a href="#sec-p-west"><strong>歐洲院校</strong><span>西歐、德語區、北歐、南歐、中東歐</span></a><a href="#sec-p-au8"><strong>澳洲院校</strong><span>八大名校與政府全獎</span></a><a href="#sec-p-subject"><strong>學科規劃</strong><span>遙感、社會學、運動教練、藝術史</span></a><a href="/zh/services/europe-phd/"><strong>歐洲讀博</strong><span>各國制度與職缺</span></a></aside></div></div></section>

<div class="phd-layout">
<section class="phd-intro"><div><p class="phd-kicker">博士申請輔導</p><h2>服務內容</h2><p>選校、文書、面試及錄取跟進，按申請進度安排輔導。</p></div><a class="phd-button" href="${wa}">立即諮詢 <span aria-hidden="true">↗</span></a></section>
${ppLabels(renderCardDirectory(a.directory))}
<section id="insar-phd" class="phd-row" style="scroll-margin-top:92px">
<div class="phd-label"><h2>InSAR 全獎博士與簽證</h2></div>
<div class="phd-text">
<p><strong>干涉合成孔徑雷達（InSAR）並非一律禁止海外讀博。</strong> 研究題目、實際用途、資料及資助來源、申請人國籍與學術經歷均可能影響審查。博士錄取、學費及生活費資助、簽證是三項不同的審核，不可互相替代。</p>
<h3>四地審查與資助</h3>
<ul>
<li><strong>英國：</strong> 由院校確認學科代碼和申請者是否需要 ATAS；如適用，應在簽證申請前取得證書。UKRI 博士資助通常可收國際生，但名額有限，須確認是否補足國際學費。<a href="https://www.gov.uk/guidance/academic-technology-approval-scheme">ATAS 官方說明</a> · <a href="https://www.ukri.org/apply-for-funding/ukri-funded-studentships/">UKRI 資助</a></li>
<li><strong>美國：</strong> F／J 簽證與資助分開。2020 年第 10043 號公告涉及與特定實體有關的部分中國籍研究生及研究者，須按個人真實經歷及申請時最新規則核對；不能單憑 InSAR 名稱推定拒簽。<a href="https://public-inspection.federalregister.gov/2020-12217.pdf">公告原文</a> · <a href="https://fam.state.gov/fam/09fam/09fam040205.html">F／J 簽證指引</a></li>
<li><strong>荷蘭等歐洲國家：</strong> 受薪博士可按研究職位招聘。荷蘭由認可擔保研究機構依研究合約或接待協議等條件申請研究人員居留；其他國家制度各異，亦須遵守研究安全與出口管制。<a href="https://ind.nl/en/residence-permits/work/residence-permit-researcher-directive-eu-2016801">荷蘭 IND</a> · <a href="/zh/services/europe-funded-phd/">歐洲受薪博士</a></li>
<li><strong>澳洲：</strong> 學生簽證有關鍵技術風險審查 PIC 4003B；適用 8208 條件的持有人如改讀新的關鍵技術研究，須先獲批准。RTP 國際生可競爭學費減免、津貼及其他補助，各校遴選。<a href="https://www.homeaffairs.gov.au/about-us/our-portfolios/national-security/technology-and-data-security/critical-technology">內政部官方說明</a> · <a href="https://www.education.gov.au/research-block-grants/research-training-program/research-training-program-frequently-asked-questions-students">RTP 官方說明</a></li>
</ul>
<h3>研究團隊參考</h3>
<ul>
<li><strong>英國利茲大學 COMET：</strong> InSAR 用於地震與火山形變研究。<a href="https://cometarchive.leeds.ac.uk/earth-observation/insar/">研究組官方頁</a></li>
<li><strong>荷蘭代爾夫特理工大學 TU Delft：</strong> 衛星雷達干涉與地表形變監測。<a href="https://www.tudelft.nl/en/ceg/about-faculty/departments/geoscience-remote-sensing/research/remote-sensing/synthetic-aperture-radar-interferometry">研究組官方頁</a></li>
<li><strong>澳洲科廷大學 Curtin：</strong> 大地測量及地表沉降等研究。<a href="https://geodesy.curtin.edu.au/research/insar/">研究組官方頁</a></li>
</ul>
<p>以上為已核對研究方向的團隊示例，非目前已確認開放或保證全獎的職缺。聯絡研究組時須確認具體博士名額、國際生資格、資助是否覆蓋全額學費及生活費、研究安全要求和申請截止日。</p>
<p><strong>申請準備：</strong> 學歷及成績單、研究履歷、論文及本人貢獻、實際研究題目、研究用途、資助與合作機構、預計入學期。向院校和主管機關完整如實披露資料；不要為取得簽證而隱瞞或改寫研究經歷。</p>
<p><small>官方資料核對：2026-12-20。以上為公開資料整理，不是法律意見或個人簽證核定；申請時以主管機關與院校書面要求為準。</small> <a href="#consultation">博士申請諮詢</a></p>
</div></section>
<script>(()=>{function reveal(){const h=document.getElementById(location.hash.slice(1));if(!h)return;const r=h.closest('.cd');if(r){const card=h.matches('.cd-card')?h:[...r.querySelectorAll('.cd-card')].find(x=>x.dataset.sec===h.dataset.sec);if(card){const tab=[...r.querySelectorAll('.cd-tab')].find(b=>b.dataset.tab===card.dataset.tab);const q=r.querySelector('.cd-search');if(q)q.value='';if(tab)tab.click();}}requestAnimationFrame(()=>h.scrollIntoView());}window.addEventListener('hashchange',reveal);document.addEventListener('click',e=>{const l=e.target.closest('a');if(l&&l.getAttribute('href')?.startsWith('#')&&l.hash===location.hash)requestAnimationFrame(reveal)});if(location.hash)reveal();})();</script>
<section class="phd-contact" id="consultation"><h2>申博諮詢</h2><p>請提供學歷與專業、研究方向、目標國家、入學時間及資助需要。未確定的項目可留空。</p>${btn}<p class="phd-contact-meta">海外督導 OTC｜海圖規劃・留學諮詢<br>WhatsApp +44 7947 991572 · <a href="${email}">office@overseasuk.com</a></p></section>
<section class="phd-references" id="sources"><div><h2>官方資料</h2><p>申請要求以院校公布為準。OTC 不保證錄取或獎學金。</p><ul><li><a href="https://www.ox.ac.uk/admissions/graduate/application-guide/starting-your-application/research-project-and-supervisor">Oxford｜研究項目與導師</a></li><li><a href="https://www.ox.ac.uk/admissions/graduate/application-guide/supporting-documents/research-proposal">Oxford｜研究計劃要求</a></li><li><a href="https://euraxess.ec.europa.eu/jobs">EURAXESS｜研究職位與資助</a></li></ul><p><a href="/zh/application-service-standards/">申請服務準則</a> · <a href="/zh/services/">所有服務</a></p></div><figure class="phd-cover"><img src="${cover}" width="1200" height="600" alt="博士申請：研究方向、導師與資助、研究計劃及面試" loading="lazy"><figcaption>海外督導 OTC · 博士申請</figcaption></figure></section>
</div>`});};

const GRAYBAR='<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
const {apcss,rulecss}=require('./card-page-styles.cjs');
const AP=/<div class="cd-top">(?:(?!<\/div>)[\s\S])*<\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g;
module.exports=()=>__page().replace(AP,(m,t,mid,top,en)=>`<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`).replace('</head>',GRAYBAR+apcss+rulecss+'<style>.cd .cd-sec{scroll-margin-top:92px}</style></head>');
