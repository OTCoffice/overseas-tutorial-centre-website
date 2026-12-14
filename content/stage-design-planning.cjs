const { pageShell } = require('../site');
const page = require('./stage-design-planning.json');
const { schools } = page;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const external = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const source = key => schools.find(s => s.key === key).url;
const options = key => [...new Set(schools.map(s=>s[key]))].map(v => `<option>${esc(v)}</option>`).join('');
const consult = 'https://wa.me/447947991572?text=' + encodeURIComponent('想諮詢舞台設計與劇場製作課程。');
const master = schools.filter(s=>s.degree==='碩士').length;
const pdf = name => 'https://admissionex.tnua.edu.tw/wp-content/uploads/2026/10/116_master1_'+name+'.pdf';
const highlight = (id,label,value) => `<a href="#${id}"><span class="hf-label">${label}</span><span class="hf-value">${value}</span></a>`;
function card(s){
 const extra = s.related ? (s.related.url[0]==='#' ? `<a href="${esc(s.related.url)}">${esc(s.related.label)}</a>` : external(s.related.url,s.related.label)) : '';
 return `<article class="cd-card" id="school-${s.key}" data-region="${s.region}" data-degree="${s.degree}" data-roles="${s.roles}">
  <div class="cd-top"><span>${esc(s.city)}</span><button type="button" class="pick" aria-label="比較 ${esc(s.school)}" aria-pressed="false">＋ 比較</button></div>
  <div><h3>${esc(s.school)}</h3><p class="college">${esc(s.english)}</p></div>
  <p class="programme">${esc(s.course)}</p>
  <div class="cd-top"><span class="cd-badge">${esc(s.roles)}</span><span>${esc(s.format)}</span></div>
  <p class="intro">${esc(s.focus)}</p>
  <div class="cd-btns">${external(s.url,'官方說明')}<button class="cdx-btn" aria-haspopup="dialog" aria-label="${esc(s.school)} 詳情">詳情</button></div>
  <template><p class="college">${esc(s.english)} · ${esc(s.city)}</p><p><strong>${esc(s.course)}</strong><br>${esc(s.format)} ｜ ${esc(s.roles)}</p>
  <h3>校方資料 · 中文摘要</h3><p>${esc(s.summary)}</p><h3>選課提醒</h3><p>${esc(s.tip)}</p>
  <div class="links">${external(s.url,'校方原文')}${extra}</div><small>資料來源　${esc(s.school)} · ${page.checked} 核對</small></template>
 </article>`;
}

module.exports = () => {
 const body = `<section class="page-hero services-hero" data-hero-refined="true" data-hero-size="compact" aria-label="舞台設計"><div class="band"><div class="service-hero-layout">
 <div><div class="eyebrow">海外督導 OTC · 學科規劃</div><h1>舞台設計</h1><h2>舞美創作、劇場技術與製作管理</h2><p class="hero-sub">從想做的幕後工作，找到合適的課程和作品集方向。</p>
 <div class="actions"><a class="btn btn-primary" href="${consult}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/subject-planning/"><span class="hero-back-full">← 返回上級</span><span class="hero-back-compact">返回上級</span></a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
 <aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="快速導覽">${highlight('topic-1','全球院校',schools.length+' 所')}${highlight('masters','碩士',''+master+' 所')}${highlight('tnua','北藝大','3 年')}${highlight('topic-2','作品集','3 例')}</aside>
 </div></div></section>
 <div class="cd">
 <section id="topic-0" class="guide-section"><div class="line"><h2>同一場換景，三種工作</h2><span>選擇方向可查看對應院校</span></div>
 <div class="roles">
 <a href="#topic-1" data-field="設計"><strong>舞台設計　<span>觀眾看見甚麼？</span></strong>餐廳瞬間變成車站。用模型試出景牆的角度、透視和材質，讓最後一排也看懂場景的變化。</a>
 <a href="#topic-1" data-field="技術"><strong>技術設計　<span>景怎麼進場？</span></strong>景牆過不了景門。比較分片方案，畫出接縫與組裝次序，和工場試裝，再量換景時間。</a>
 <a href="#topic-1" data-field="管理"><strong>舞台與製作管理　<span>誰在何時做？</span></strong>演員只有 20 秒退場。舞監安排提示與動線，製作經理協調工時、預算和排練資源。</a>
 </div></section>

 <section id="tnua" class="feature"><div class="line"><h2>北藝大｜劇場設計學系碩士班</h2><span>台灣 · 國立臺北藝術大學</span><a href="#topic-1">比較全球院校 ↓</a></div>
 <div class="feature-grid"><div><h3>從工場協調轉做技術設計</h3>
 <p>若想親自設計佈景構造、道具與機關，對應的是<strong>技術設計主修（334）</strong>。若想決定空間造型、色彩和視覺敘事，可看舞台設計（331）。碩士班沒有獨立的舞台監督主修。</p>
 <p>技術設計修業 <strong>3 年、49 學分</strong>，含實習、畢業製作、創作報告與學位考試。系上明列<strong>無法帶職進修或保留雙重學籍</strong>，在職者宜先評估離崗時間和三年預算。</p></div>
 <div><h3>116 學年度一般考試 · 2027 入學</h3>
 <p>舞台、服裝、燈光及技術設計共 12 名，分主修錄取。書面作品審查 30%，面試 70%，<strong>面試未達 80 分不錄取</strong>。</p>
 <p>一般考試網路報名至 <strong>2026 年 12 月 16 日 17:00</strong>（台灣時間）。學位取得地和報考身分分開審查。持海外學歷或涉及外國、僑、港澳、陸生身分，請先向招生組確認適用管道及期限再繳費。</p></div></div>
 <details><summary>報名、境外學歷文件與到校面試日程</summary>
 <ol><li>2026 年 12 月 7 日 09:00 至 16 日 17:00 網路報名。最後一天跨行匯款、郵局臨櫃至 15:00，ATM 轉帳至 23:30。</li>
 <li>以境外學歷報考者，依共同規定於報名時寄送境外學歷切結書，並依招生規定於 12 月 21 日 23:30 前上傳所需證明。海外寄件及文件認定請先向招生組核實。</li>
 <li>2027 年 1 月 6 日 10:00 至 13 日 16:00 上傳審查資料。將系統連結交給兩位推薦人，確認兩封推薦函均已上傳。</li>
 <li>2 月 17 日 15:00 公告試場與時間，3 月 5 日到北藝大面試。以上均為台灣時間。系辦電話 +886 2 2896 1000 分機 3715。</li></ol></details>
 <details><summary>作品集件數、共同創作授權與檔案規格</summary>
 <p>大學歷年成績單須清晰並蓋教務處章，未合規書面作品審查扣 10 分。境外大學如採電子驗證，先問系辦接受何種證明。將成績單、學習及工作經歷、學習目標與展望、作品著作權切結書及個人作品集合為一份 PDF，合計至多 40 頁、20 MB。系上不接受補件。</p>
 <p>劇場設計、非劇場設計作品各至多 3 件。劇場作品依組別附完整設計圖、彩圖或彩色模型照等，寫明創作時間、地點，有正式演出須附劇照。團體創作另附共同著作權人授權同意書。動態影像按規定另交 YouTube 連結，建議在 5 分鐘內。</p></details>
 <div class="sources">${external(source('tnua'),'碩士課程')}${external('https://design.tnua.edu.tw/about','主修分工')}${external('https://admissionex.tnua.edu.tw/2026/10/20/116master101/','招生公告')}${external(pdf('2_09'),'系所簡章')}${external(pdf('1_02'),'報考資格')}${external(pdf('1_01'),'日程表')}${external(pdf('3'),'面試日期')}<a href="#topic-2">看作品集示例 ↓</a></div>
 </section>
 <section id="topic-1" class="cd-sec" aria-label="全球院校">
 <div class="line" id="masters"><h2>全球院校</h2><span>六大洲 · ${schools.length} 所精選院校</span><a href="#topic-3">申請與費用 ↓</a></div>
 <p class="catalog-note">按培訓方向選校，兼收綜合大學、藝術學院與專業戲劇學校。每校選一門代表課程或方向，順序與排名無關。各校語言、招生資格與期限依入學年度確認。</p>
 <form class="filter" hidden role="search">
 <input type="search" id="query" class="cd-search" aria-label="搜尋院校、國家或課程" placeholder="搜尋校名、國家、課程或專長">
 <select id="region" aria-label="地區"><option value="">所有地區</option>${options('region')}</select>
 <select id="degree" aria-label="學制"><option value="">所有學制</option>${options('degree')}</select>
 <select id="field" aria-label="工作方向"><option value="">所有方向</option><option value="設計">舞台與視覺設計</option><option value="技術">劇場技術</option><option value="管理">舞台與製作管理</option></select>
 <button type="reset" class="clear">清除篩選</button><output aria-live="polite" id="total"></output></form>
 <div class="comparison" hidden><span id="selected" aria-live="polite"></span><button type="button" id="shortlist">只看已選</button><button type="button" id="unpick">清空比較</button></div>
 <p class="empty" hidden>沒有符合條件的院校。請減少一項篩選，或試試「燈光」「工場」「技術指導」。</p>
 <div class="cd-grid">${schools.map(card).join('\n')}</div>
 </section>
 <section class="cd-sec" id="topic-2"><div class="line"><h2>作品集與面試</h2><span>三個練習範例 · 依各校要求取捨</span></div>
 <div class="examples">
 <div><h3>01　舞台設計｜觀眾席視線</h3><p>選同一場戲，畫一張平面圖，從中間座位與側座各拍一張模型照。遮住演員的門框往後移了多少？並列修改前後兩張圖，說明你保留了哪個視覺效果。</p></div>
 <div><h3>02　技術設計｜景牆進不了景門</h3><p>標出景門淨寬、轉角及景片尺寸，對照兩種分片方式。附上自己的修訂圖、工場試裝照片與換景紀錄。面試可談接縫位置如何影響畫面、工時與換景速度。</p></div>
 <div><h3>03　製作管理｜排練臨時改期</h3><p>用兩版排程表標出衝突。列出受影響的工種、可挪動的工序及新增成本，再附一份當天的排練報告，解釋誰確認了變更、你如何通知團隊。</p></div></div>
 <p class="note">已有劇院經驗，可先跟完一次從模型交接、工場拆圖到進場試裝的流程。請分開標註自己設計、共同決定和負責協調的部分。取得授權後才使用劇院圖紙或照片。無法公開時，可用自擬題目重做練習並註明來源。</p>
 <details><summary>高中生與理科生如何準備第一件作品？</summary><p>可用紙板搭一個按比例縮小的舞台，從兩個角度打光，拍攝陰影與人物位置的變化，記下試驗方法與修改理由。物理、數學與製圖能力有幫助，仍要確認高中學歷能否直入、語言與專業考試要求。電力及吊掛操作須由合資格人員指導。</p><p>${external('https://www.bruford.ac.uk/study/auditions-and-interviews/production-arts-interviews-portfolio-guidance/','Rose Bruford 面試與作品指引')}</p></details>
 <details><summary>在職者如何向校友了解工場實習？</summary><p>可以挑一齣畢業製作來問。從設計師交模型到工場開工，學生親自完成哪些圖？第一次試裝出現問題，誰修改、誰審圖？進劇場後，換景測試與演出期間各要在場幾天？這些答案能幫你判斷課程會補足哪些經驗。</p></details>
 </section>
 <section class="cd-sec" id="topic-3"><div class="line"><h2>申請與費用</h2></div>
 <p>先確認想做的工作、學歷、語言、入學年份和預算。再逐校對照工場設施、製作職責、作品規格及面試方式，最後安排成績單、推薦信、作品授權和送件時間。</p>
 <p>海外督導 OTC 提供免費初步選校諮詢。英國可受理的課程及澳洲各院校申請免中介費，英國受理範圍事先確認。適用代理安排的佣金由校方支付。其他地區另核服務範圍。作品集評閱、輔導、語言或專項課程另行商議及報價。</p>
 <p>校方申請費、學費、簽證、住宿、模型材料、軟體和面試交通等費用另計。各校是否減免申請費以校方書面確認為準。列入目錄不代表與 OTC 有代理合作，錄取、獎學金與就業由相關單位決定。</p>
 <details><summary>自辦申請、獎學金與畢業出路</summary><p>可從各卡的「官方說明」進入院校，核實當年課程及招生頁。另查獎學金是否需提前申請、是否涵蓋材料費和生活費。想做演唱會或巡演，可比較現場控制、音響、巡演技術和實習職務。藝人統籌可再看活動管理及音樂產業課程。</p></details>
 </section>
 <section class="cd-sec" id="topic-4"><div class="line"><h2>相關服務</h2></div>
 <div class="sources"><a href="/zh/subject-planning/#art">學科規劃｜藝術與設計</a><a href="/zh/services/art-portfolio-coaching/">設計申請｜藝術總監</a><a href="/zh/subject-planning/music/">音樂留學規劃</a></div>
 <p class="stamp">資料核對　${page.checked}　·　各校課程及招生簡章如有變動，請以校方最新公告為準。</p></section>
 <dialog aria-labelledby="detail-title"><form method="dialog"><button autofocus>關閉</button></form><h2 id="detail-title"></h2><div id="detail-content"></div></dialog>
 </div><script src="/assets/stage-design.js?v=20261213" defer></script>`;
 return pageShell({
   title: page.titleZh, lang:'zh-Hant', locale:'zh', path:page.path, description:page.summaryZh,
   image:page.shareImageZh+'?v='+page.socialImageVersion, imageWidth:page.socialImageWidth,
   imageHeight:page.socialImageHeight, imageAlt:'舞台設計｜全球院校、北藝大技術設計與作品集',
   bodyClass:'stage-guide', body
 }).replace(/<link rel="stylesheet" href="[^"]*styles\.css\?[^"]*">/,'<link rel="stylesheet" href="/assets/stage-design.css?v=20261213">')
   .replace('<body class="stage-guide">','<body class="stage-guide" id="otc-compact-layout">');
};
// Support the targeted service renderer and the existing subject-planning entry point.
Object.assign(module.exports, {route:page.path, render:module.exports});
