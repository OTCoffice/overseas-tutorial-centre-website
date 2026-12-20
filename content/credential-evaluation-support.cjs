const {pageShell}=require('../site');
const a=require('./credential-evaluation-support.json');

// Keep the French diploma guidance available when the legacy service renderer is run.
const frenchDiploma = `<section class="cd-sec-wrap" data-tab="fr" id="fr-sworn"><div class="cd-sec"><b>英國畢業證書英譯法</b><span>法國宣誓翻譯、英文免譯與詢價範例</span><em>3 項</em></div><div class="cd-grid">
<article class="cd-card" data-tab="fr" id="fr-anglais">
<div class="cd-top"><span class="cd-region">法國法院名冊</span></div>
<h3>英譯法宣誓翻譯</h3>
<div class="cd-chips"><span>英國畢業證書</span><span>英文筆譯</span></div>
<div class="cd-desc"><p>在法國使用，收件方指定宣誓翻譯時，可查法院名冊 H-02.02.01 Anglais，聯絡譯者確認英譯法。</p></div>
<template class="cd-more"><p class="cd-source">官方說明｜中文摘要</p><p>法國 Service Public 說明，認可譯者（traducteur agréé）是列入上訴法院或法國最高法院名冊的司法專家。查詢名冊免費，翻譯服務另收費。</p><p>在法國最高法院 2026 年國家名冊中，搜尋 H-02.02.01 或翻到書內第 202 頁。H-02 是筆譯（traduction écrite）。選擇 Anglais 後，向譯者確認能否承接英文畢業證書的法文宣誓翻譯、收費及交期。</p><p class="cd-source">核對日期　2026-12-20 · 中文整理</p><ul><li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/R45936" target="_blank" rel="noopener">法國政府認可譯者查詢</a></li><li><a href="https://www.courdecassation.fr/mes-demarches/trouver-un-expert-agree-ou-un-traducteur-agree" target="_blank" rel="noopener">法國最高法院名冊及各上訴法院入口</a></li><li><a href="https://www.courdecassation.fr/files/upload/experts/Annuaire_experts_2026.pdf#page=202" target="_blank" rel="noopener">2026 年國家名冊 · 英文筆譯</a></li></ul></template>
<div class="cd-btns"><a class="cd-p" href="https://www.service-public.gouv.fr/particuliers/vosdroits/R45936" rel="noopener" target="_blank">官方說明</a></div>
</article>
<article class="cd-card" data-tab="fr" id="fr-enic">
<div class="cd-top"><span class="cd-region">ENIC-NARIC France</span></div>
<h3>英文證書免譯情況</h3>
<div class="cd-chips"><span>學歷比對</span><span>英文文件</span></div>
<div class="cd-desc"><p>申請法國 ENIC-NARIC 學歷比對，英文文件可免翻譯。直接交學校、僱主或其他機關，須另查收件要求。</p></div>
<template class="cd-more"><p class="cd-source">官方說明｜中文摘要</p><p>法國教育國際中心的學歷比對指引列出英文等可免翻譯的文件語言。英國院校簽發的英文畢業證書符合這項語言條件，仍須按個案準備證書、成績單或修業年期證明等資料。</p><p>例子：同一份英文證書交 ENIC-NARIC 辦理 attestation de comparabilité，可依該程序的免譯條款提交。若大學另要求法文宣誓譯本，先請招生處書面確認能否接受英文正本。</p><p class="cd-source">核對日期　2026-12-20 · 中文整理</p><ul><li><a href="https://www.france-education-international.fr/en/document/plaquette-centre-enic-naric-france#page=3" target="_blank" rel="noopener">France Éducation international · 學歷認證指南第 3 頁</a></li></ul></template>
<div class="cd-btns"><a class="cd-p" href="https://www.france-education-international.fr/en/document/plaquette-centre-enic-naric-france#page=3" rel="noopener" target="_blank">官方說明</a></div>
</article>
<article class="cd-card" data-tab="fr" id="fr-devis">
<div class="cd-top"><span class="cd-region">收件機構與譯者</span></div>
<h3>收件要求與詢價</h3>
<div class="cd-chips"><span>法文範例</span><span>紙本或電子檔</span></div>
<div class="cd-desc"><p>先問證書和成績單是否都要翻譯，以及可否交電子檔。法國以外的用途，先查當地承認的譯者資格。</p></div>
<template class="cd-more"><p class="cd-source">官方說明｜中文摘要</p><p>在法國境外委託譯者並將文件交給法國機關時，可查當地法國領事館的譯者名單及譯者簽名認證程序。若交往其他國家，直接向收件機構確認接受哪一地的認可資格。</p><p><strong>給收件方的法文範例</strong></p><p lang="fr">Acceptez-vous mon diplôme britannique en anglais ou faut-il une traduction assermentée en français ? Le relevé de notes doit-il aussi être traduit ?</p><p><strong>給譯者的法文詢價範例</strong></p><p lang="fr">Bonjour, pourriez-vous me préciser le tarif et le délai pour une traduction assermentée de mon diplôme britannique de l’anglais vers le français ? Proposez-vous une version numérique et un exemplaire papier ? Merci.</p><p>詢價先說明頁數、用途和期限，確認資格後再透過私人渠道交件。宣誓譯本由收件機構認可的合資格譯者簽發。</p><p class="cd-source">核對日期　2026-12-20 · 中文整理，詢問範例由 OTC 撰寫</p><ul><li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F12956" target="_blank" rel="noopener">法國政府 · 在法國或境外尋找認可譯者</a></li></ul></template>
<div class="cd-btns"><a class="cd-p" href="https://www.service-public.gouv.fr/particuliers/vosdroits/F12956" rel="noopener" target="_blank">官方說明</a></div>
</article>
</div></section>`;
const credentialPageStyles = `<style id="ce-translation">
#fr-sworn{scroll-margin-top:100px}#fr-sworn .cd-card{min-width:0;overflow-wrap:anywhere}#fr-sworn .cd-desc{font:400 12px/1.65 "Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif;height:6.6em}
#fr-sworn .cd-desc p,.services-hero .ce-actions a{font:inherit}
html body #directory .cd-search{height:30px!important;min-height:30px!important;min-width:0!important;width:220px!important;max-width:100%!important;padding:4px 8px!important;font-size:12px!important;box-sizing:border-box}html body #directory .cd-search:focus{font-size:16px!important}html body #directory .cd-search::placeholder{font-size:12px!important}
html:root body:is(body,#otc-compact-layout) .services-hero :is(.eyebrow,h2,.hero-sub,.ce-actions,.ce-actions a),html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts :is(a,.hf-value,.hf-count,.hf-note){font:400 12px/1.65 "Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif!important}
html:root body:is(body,#otc-compact-layout) .services-hero h1{font:700 22px/1.35 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important}
.ce-actions{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}.ce-actions a{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;background:#fff;color:#1b263d!important;text-decoration:none;padding:0 4px;border:1px solid #fff;border-radius:3px;width:max-content;min-width:0;height:26px;white-space:nowrap}.ce-actions a:first-child{background:#dbb462;border-color:#dbb462}.ce-actions a:focus-visible,#hero-facts a:focus-visible{outline:2px solid #dcb969;outline-offset:2px}
@media(max-width:700px){
html:root body:is(body,#otc-compact-layout) .services-hero .ce-actions a{min-height:0!important;height:22px!important;padding:0 4px!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{display:flex!important;flex-wrap:wrap!important;gap:4px!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{display:inline-flex!important;flex:0 0 auto!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;box-sizing:border-box;min-height:0!important;height:22px!important;width:max-content!important;padding:0 4px 0 7px!important;border:1px solid #ffffff66!important;white-space:nowrap!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a::before{top:5px!important;left:2px!important;width:2px!important;height:11px!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts .hf-note{display:none!important}
#fr-sworn .cd-sec span{display:none}}
</style>
<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
.cd .cd-btns:empty{display:none}
</style>
<style>#fr-sworn .cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:12px}#fr-sworn .cd-card{display:flex;flex-direction:column;padding:12px;border:1px solid #d8d6cc;border-radius:8px}#fr-sworn .cd-chips span{font-size:12px;margin-right:6px}#fr-sworn .cd-sec span,#fr-sworn .cd-sec em{margin-left:8px;font-size:12px}</style>`;

module.exports=()=>{
  const intro='你好，我想了解學歷認證／WES 補件協調。\n評估機構：\n被拒或未收到的文件：\n原學校及國家／地區：\n最早截止日：\n目前收到的通知：';
  const wa='https://wa.me/447947991572?text='+encodeURIComponent(intro);
  const email='mailto:office@overseasuk.com?subject='+encodeURIComponent('學歷認證與補件協調｜初步評估')+'&body='+encodeURIComponent(intro);
  const cover=a.shareImageZh+'?'+a.socialImageVersion;
  return pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:cover,imageWidth:1200,imageHeight:600,shareAtBottom:true,imageAlt:a.titleZh,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">CREDENTIAL EVALUATION · DOCUMENT DESK</div><h1>學歷認證與補件協調</h1><h2>WES 文件驗證 · 院校重送 · 截止日應急</h2><p class="hero-sub">文件被拒，不一定代表學歷被否定。先找出是文件內容、寄送方式、寄件權限還是驗證渠道出現問題，再按書面要求處理。</p><div class="ce-actions"><a href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a><a href="/zh/services/">返回上級</a><a href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"><a href="#diagnosis"><strong>拒件診斷</strong><span>通知、要求與時間線</span></a><a href="#process"><strong>三線協調</strong><span>評估機構、原校、收件院校</span></a><a href="#pricing"><strong>公開報價</strong><span>診斷與完整協調</span></a><a href="#agreement"><strong>委託協議</strong><span>權限、責任與資料邊界</span></a><a href="#fr-sworn"><strong class="hf-value">法文翻譯<span class="hf-count">（3 項）</span></strong><span class="hf-note">宣誓譯者與英文免譯</span><span class="hf-more">查看 →</span></a></aside></div></div></section>

<section class="band compact-band service-review-body"><div class="section-head compact-head service-review-head"><span>OTC 文件協調台</span><strong>不是替客戶「追一封電郵」</strong><p>每宗案件建立文件清單、證據時間線、責任人、截止日及書面回覆紀錄。</p></div><div class="service-herald-grid"><main class="service-herald-main" style="min-width:0"><figure class="zh-herald-share-cover" style="margin:0 0 24px"><img src="${cover}" width="1200" height="600" alt="${a.titleZh}" style="display:block;width:100%;height:auto" fetchpriority="high"></figure>
<section id="who"><h2 class="zh-herald-section-head" data-num="01">適合哪些情況</h2><p>WES 或同類第三方學歷評估顯示文件未收到、被拒、無法驗證或要求補件；原校表示已寄出，但評估機構仍不接受；申請院校截止日將至，需要同步查詢可否先審、後補或短期延期；或申請人需要把多所原校、多個評估項目及多所收件院校整理成可執行的跟進表。</p><p>本服務不會重新評定學歷，不替代發證院校、WES 或收件院校的審查，也不代替受監管的法律或移民意見。</p></section>
<section id="diagnosis"><h2 class="zh-herald-section-head" data-num="02">先判斷退件屬於哪一類</h2><p><strong>傳送渠道：</strong>文件沒有經該筆學歷 Required Documents 指定的平台、認可電郵或密封寄送方式發出。<br><strong>寄件權限：</strong>寄件人未能被核實為教務處、註冊組、考試或學術紀錄承辦人。<br><strong>文件狀態：</strong>PDF 不能驗證、設有密碼／期限、缺頁、資料不一致或翻譯不符合要求。<br><strong>案件匹配：</strong>WES reference number、姓名、學歷或收件人資料未能正確對應。<br><strong>等待處理：</strong>文件已到達，但尚未完成收件、索引或驗證。</p><p>官方要求會因就讀國家、院校及學歷而不同；必須以客戶帳戶內該筆學歷的 Required Documents 和最新書面通知為準。</p></section>
<section id="documents"><h2 class="zh-herald-section-head" data-num="03">開始前一次提供的資料</h2><p>① WES reference number 或其他案件編號（初步評估可遮住中間數字）；② evaluation 類型；③ 拒件／補件通知完整截圖；④ Required Documents 頁面；⑤ 被拒的院校、學歷和文件；⑥ 原校寄件部門、方式、日期及證明；⑦ 目標院校、課程、Applicant ID 和截止日；⑧ 可聯絡的原校教務／註冊部門。</p><p>初次諮詢不需要護照、身份證、住址、銀行資料或帳戶密碼。需要查看帳戶時，客戶本人登入並透過共享畫面確認；OTC 不要求客戶交出 WES 或院校帳戶密碼。</p></section>
<section id="process"><h2 class="zh-herald-section-head" data-num="04">八步協調流程</h2><p>① 確認目的、機構、文件及最早截止日。<br>② 核對官方 Required Documents 和拒件通知。<br>③ 建立文件、寄送與回覆時間線。<br>④ 形成「已確認／待確認／立即行動／風險」診斷表。<br>⑤ 向評估機構提交具體問題，確認可接受的重送方式。<br>⑥ 向原校教務或註冊部門提供重送清單與郵件草稿。<br>⑦ 向目標院校查詢先審、後補或延期安排。<br>⑧ 保存回覆、更新進度表，直至約定服務期完結。</p><p>客戶授權 OTC 對外聯絡前，會先確認收件人、必要資料和郵件內容。涉及客戶本人聲明、帳戶提交或個人承諾時，優先由客戶本人發出並抄送 OTC。</p></section>
<section id="pricing"><h2 class="zh-herald-section-head" data-num="05">服務報價</h2><p><strong>免費範圍確認：</strong>判斷是否屬本服務、資料是否足以開始，以及是否需要立即尋求其他專業人士。</p><p><strong>基礎診斷 £80–£120：</strong>核對現有文件、拒件原因、官方要求及截止日，交付一份書面處理方案。資料齊全後，通常以一個工作日完成首版為目標；實際時間在接受委託前確認。</p><p><strong>完整協調 £280–£450：</strong>包括一個評估機構、一所原就讀院校、最多三所收件院校及十四日進度管理；包括郵件草稿、提交／寄送核對、回覆整理及進度表。</p><p><strong>額外收件院校每所 £30–£50：</strong>按問題複雜程度及所需跟進輪次書面確認。超出上述機構數量、服務期、翻譯或緊急工作，另行報價。</p><p><strong>第三方費用另計：</strong>WES、院校、翻譯、公證、認證、快遞、文件申請及其他第三方費用，須由客戶事先確認並直接或按書面約定支付。</p></section>
<section id="deliverables"><h2 class="zh-herald-section-head" data-num="06">客戶會收到甚麼</h2><p>案件診斷表；文件與寄送清單；評估機構查詢草稿；原校重送說明；收件院校截止日期應急聯絡表；回覆及證據時間線；十四日內的進度更新紀錄（完整協調方案）。</p><p>所有對外文字都區分已知事實、客戶陳述、待確認事項與請求，不把「已寄出」寫成「已被接受」，也不把等待審核寫成認證成功。</p></section>
<section id="agreement"><h2 class="zh-herald-section-head" data-num="07">標準委託協議摘要</h2><p><strong>委託雙方：</strong>客戶與 Overseas Tutorial Centre Ltd（OTC）。個案確認書列明服務、費用、開始日、服務期及聯絡人。</p><p><strong>服務權限：</strong>OTC 只在客戶書面授權的範圍內整理資料、擬稿、聯絡和跟進；不索取帳戶密碼，不冒充客戶，不代表第三方作決定。</p><p><strong>客戶責任：</strong>客戶須提供真實、完整、可核實的資料，及時核對草稿並完成本人必須提交的步驟。因遲交、錯誤、隱瞞或第三方延誤產生的後果，不由 OTC 承擔。</p><p><strong>資料與保密：</strong>只收集完成服務所需資料；按客戶授權向評估機構、發證院校、收件院校及必要供應商披露。客戶應先遮除與本案無關的身份、住址、財務和第三方資料。</p><p><strong>費用與開始：</strong>正式工作在服務範圍、價格及付款安排書面確認後開始。已完成的診斷、草稿、聯絡或跟進工作不因第三方拒絕、逾期或不回覆而自動退款；尚未開始的可取消工作按個案確認書處理。</p><p><strong>結果與時限：</strong>WES、原校及收件院校保留審核與決定權。OTC 不保證文件獲接受、認證結果、院校延期、錄取或固定完成日期。</p><p><strong>暫停與終止：</strong>資料不真實、客戶要求作出誤導陳述、欠款、無法取得必要授權或繼續工作可能違反第三方規則時，OTC 可暫停或終止服務並說明已完成工作。</p><p><strong>確認方式：</strong>客戶以簽署確認書、確認電郵或其他可保存的書面方式接受個案範圍、費用及本摘要後，委託成立。個案確認書如與本摘要不同，以雙方最新書面確認為準。</p></section>
<section id="boundaries"><h2 class="zh-herald-section-head" data-num="08">重要服務邊界</h2><p>OTC 提供教育行政、文件整理與溝通協調，不是 WES、院校或政府機構。涉及法律、移民、受監管職業資格或正式申訴權利時，會建議客戶尋求相應司法管轄區的合資格專業人士。</p><p>本頁報價是標準範圍；收到資料後才會發出個案確認書。任何服務開始前，客戶都會看到實際工作、交付、費用、第三方支出及取消安排。</p></section>
<div class="cd">${frenchDiploma}</div><script src="/assets/cd-detail.js?v=20261130b" defer></script>
<section id="sources"><h2 class="zh-herald-section-head" data-num="09">官方資料</h2><p><a href="https://www.wes.org/resource-library/blog/credential-advice/send-electronic-academic-records/" target="_blank" rel="noopener">WES：電子學術文件傳送方式</a><br><a href="https://www.wes.org/resource-library/blog/credential-advice/understanding-required-documents-for-credential-evaluation/" target="_blank" rel="noopener">WES：Required Documents 說明</a><br><a href="https://apps.wes.org/required-documents" target="_blank" rel="noopener">WES Required Documents 查詢</a><br><a href="https://www.wes.org/contact-us/" target="_blank" rel="noopener">WES 聯絡入口</a></p><p>資料核對：2026年9月27日。實際要求以客戶帳戶、評估機構及院校當期書面通知為準。</p></section>
</main><aside class="service-guide-side service-herald-side" id="start"><div class="service-guide-card is-urgent"><span>先做範圍確認</span><strong>五項資料即可開始</strong><p>評估機構、被拒文件、原校與國家／地區、最早截止日、目前收到的通知。</p><a href="${wa}">WhatsApp +44 7947 991572</a><a href="${email}">office@overseasuk.com</a></div><div class="service-guide-card"><span>文件安全</span><strong>不用交出密碼</strong><p>帳戶由客戶本人登入；初次資料先遮除完整案件編號、證件號、住址及財務資料。</p><a href="#documents">查看資料清單</a></div><div class="service-guide-card"><span>公開價格</span><strong>診斷 £80–£120</strong><p>完整協調 £280–£450；額外收件院校每所 £30–£50。第三方費用另計。</p><a href="#pricing">查看完整報價</a></div><div class="service-guide-note"><b>不保證第三方結果</b><p>評估機構、發證院校及收件院校保留審核與決定權。</p></div><div class="service-side-links"><span>相關入口</span><a href="/zh/application-service-standards/">申請服務準則</a><a href="#agreement">標準委託協議摘要</a><a href="/zh/services/">全部服務</a></div><div class="service-guide-note"><b>微信</b><p>overseasus</p></div></aside></div><a class="zh-hero-service-button" href="/zh/services/">返回服務導覽台 →</a></section>`}).replace('</head>',credentialPageStyles+'</head>').replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
