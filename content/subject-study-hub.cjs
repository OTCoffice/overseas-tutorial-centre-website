const {renderStudyNote,style:noteStyle}=require('./study-topic-note.cjs');
const theatreNote={
  "id": "uk-acting-playwriting",
  "heading": "英國戲劇表演本科、碩士及喜劇寫作",
  "paragraphs": [
    "如果目標是上台演戲，先看 Acting／Performance；想從演員走向自創劇場，碩士可看 Theatre Making／Theatre Lab；想做喜劇寫手，則比較 Playwriting、Scriptwriting 和 Comedy Writing，三者的作品、試鏡要求和工作方向不完全相同。",
    "<strong>以倫敦 RADA 目前公布的課程為例：</strong>BA (Hons) Acting 3 年全日制（國際生每年 £29,033），第一輪提交古典及當代獨白影片，後續試鏡及工作坊。MA Theatre Lab 1 年全日制（國際生 £30,250），適合已有表演訓練、想創作劇場作品的人；MA Playwriting 1 年 1 個月全日制（國際生 £30,250），重點是劇本創作及工作坊。以上為校方公布費用，申請不同年份請重查學費和截止時間。別把表演科系、舞台設計和編劇混當一種申請。",
    "想同時寫喜劇，先試寫 3–5 分鐘獨角短劇、兩人喜劇場景及完整劇本大綱，再根據申請課程的具體要求整理作品；表演則準備獨白、試鏡和表演經歷。RADA 的 Acting 本科平均每週至少 35 小時面授，並可能有晚上和週六排練，不能把兼職收入當成學費來源。",
    "<strong>在英國兼職也要看居留身份。</strong>Student route 一般不准自僱、經商或從事演藝工作（見 ST 26.5 及其有限例外）；是否可受僱寫劇本，取決於實際工作性質、合約和本人居留條件。未確認前不要接自由職業或演出合約，可先問校方國際學生團隊或合資格移民顧問。"
  ],
  "sources": [
    [
      "RADA｜BA Acting",
      "https://www.rada.ac.uk/courses/ba-hons-acting/"
    ],
    [
      "RADA｜MA Theatre Lab",
      "https://www.rada.ac.uk/courses/ma-theatre-lab/"
    ],
    [
      "RADA｜MA Playwriting",
      "https://www.rada.ac.uk/courses/ma-playwriting/"
    ],
    [
      "英國政府｜Appendix Student",
      "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-student"
    ],
    [
      "英國政府｜尋找合資格移民顧問",
      "https://www.gov.uk/find-an-immigration-adviser"
    ]
  ],
  "verified": "2026-12-27"
};
const { addGuide } = require('./study-work-guide.cjs');
const {pageShell}=require('../site');
const route='/zh/subject-planning/';
const subjects=[
 ['humanities','人文與語言','文學、語言學、歷史、哲學','閱讀理解、論述寫作與語言能力。'],
 ['social','社會科學與教育','社會學、心理學、政治、教育','研究方法、資料分析與議題寫作。'],
 ['social-work','社工','社會工作本科、轉專業碩士與就業','按國家查課程、專業資格、薪資與居留規劃。'],
 ['business','商科與經濟','經濟、金融、會計、管理','數學基礎、案例分析與學術表達。'],
 ['science','理科','數學、物理、化學、生物','核對先修科目，整理實驗與研究經歷。'],
 ['engineering','工科','機械、電機、土木、化學工程','數學與物理基礎、工程項目及實作經歷。'],
 ['computing','電腦與資訊','電腦科學、數據科學、人工智能','數學、程式設計與個人項目。'],
 ['medicine','醫學與健康','醫學、獸醫、牙科、護理、公共衛生','按課程核對先修科目、入學測試、面試及專業認可。'],
 ['law','法學','法學升學、資格、實習與求職','比較 LLB、JD、LLM 與研究型學位，連結選課、實習作品及職涯準備。'],
 ['music','音樂','器樂、聲樂、作曲、音樂教育與科技','本科交換、轉學與碩士；學歷、語言、試音及作品準備。'],
 ['art','藝術與設計','純藝術、視覺傳達、產品、動畫、建築、舞台設計','作品集、創作過程與面試準備。'],
 ['film','影視','電影製作、導演、編劇、影視研究','短片作品、劇本梗概、語言與面試準備。']
];
function render(){
 const {renderCardDirectory}=require('./card-directory.cjs');
 const st=require('./card-page-styles.cjs');
 const h=require('./subject-hub-cards.json');
 const dir=renderCardDirectory({title:'學科規劃',subtitle:'按五大類找學科專頁：每張卡對應一個學科或院校目錄，點「查看專頁」看院校、學費與申請要求。',searchPlaceholder:'搜尋 學科、獸醫、影視',groupTitle:'按類瀏覽',groups:h.groups,tabs:h.tabs.map(x=>({id:x,label:x})),tipLabel:'先說清楚',tip:'A-Level、IB、AP、BTEC 等中學課程放在「課程體系」；這裡只放大學學科。',cards:h.cards}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
 const keep='<span id="foundation"></span><span id="disciplines"></span>';
 return addGuide(pageShell({image:'/assets/social/subject-planning-share-20261219.png?v=20261219-us-style',imageWidth:1200,imageHeight:600,imageAlt:'學科規劃｜文科生選科與就業',title:'學科規劃｜人文社科、商科法學、理工電腦、醫學健康、藝術音樂｜海外督導 OTC',current:'zh',lang:'zh-Hant',locale:'zh',path:route,description:'商科想轉新聞傳播或小語種，可試做校園採訪和外語跟讀。另比較金融與軟體開發的就業前景、法學與社工等專業資格，按學科查課程。',body:st.css+st.graybar+`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 留學服務</div><h1>學科規劃</h1><h2>人文社科・商科法學・理工電腦・醫學健康・藝術音樂</h2><p class="hero-sub">先定學科大類，再看專頁裡的院校、學費和入學要求。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/study-planning/" title="返回上級：留學規劃">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p><a href="/zh/teaching/">課程體系：A-Level／IB／AP／BTEC →</a></p></div><aside class="service-hero-panel" aria-label="學科大類"></aside></div></div></section>
<main class="subject-study-main"><details class="swg swg-language" id="business-media-languages">
<summary><span>讀商科想轉新聞傳播或小語種，先試哪份作業？</span></summary>
<div class="swg-content"><p class="swg-intro">看到公式就頭痛，也許你會喜歡追問一個數字從哪裡來。給自己一週，各試一份作業。做完後，看看哪一份你還想再改。</p>
<dl><div class="swg-row"><dt>新聞傳播｜採訪和查證</dt><dd><p>同學說「食堂又漲價了」。找同一窗口、同一份餐點的新舊價目表，問兩位同學點了甚麼，再向窗口核實份量有沒有變。寫成 300 字消息。假如只有一道菜調價，標題該怎麼改？</p><p>中國社會科學院大學新聞學本科 2024 年版把新聞採訪、新聞寫作列為必修。高等數學和傳播統計學屬選修，但第四學期仍必修數據新聞與可視化。比較課表時，記得看「課程性質」和「開課學期」兩欄。</p><div class="swg-links"><a href="https://media.ucass.edu.cn/info/1024/2011.htm" target="_blank" rel="noopener noreferrer">中國社會科學院大學新聞學培養方案 ↗</a></div></dd></div>
<div class="swg-row"><dt>小語種｜聽辨和表達</dt><dd><p>挑一門喜歡的語言，找一段有逐字稿的入門對話。每天跟讀 10 分鐘，錄下來和原音比較。第七天關掉字幕，把對話中的地點、時間換掉，試著自己說一次。</p><p>以清華大學日語專業為例，除了聽力、會話和翻譯，還有精讀、寫作、日本文學等課程。若主要想用外語看作品或旅行，也可以先選修一學期，體驗每週的練習量。</p><div class="swg-links"><a href="https://www.dfll.tsinghua.edu.cn/info/1020/1003.htm" target="_blank" rel="noopener noreferrer">清華大學日語專業課程 ↗</a><a href="https://www.icourse163.org/course/SHISU-1461814172" target="_blank" rel="noopener noreferrer">上海外國語大學《日語語音》課程大綱 ↗</a></div></dd></div>
<div class="swg-row"><dt>決定前｜問接收院系</dt><dd><p>查本校今年的轉專業通知，記下截止日。把成績單和目標年級的課表放在一起，問清楚能抵哪些學分、要從哪一級開始補課。假如一門必修每年只開一次，錯過後會不會耽誤下一門課？也可以先去校報試採訪或旁聽一節課，再選主修或輔修。</p><div class="swg-links"><a href="/zh/services/change-of-major/#requirements">校內轉專業及學分抵免 →</a></div></dd></div></dl>
<p class="swg-note">課程資料核對於 2026 年 12 月 21 日。各校課表及轉入規定不同。以上練習由 OTC 設計，供學生自行試做。</p></div></details>
<script>(()=>{const panel=document.getElementById('business-media-languages');function reveal(){if(location.hash==='#'+panel.id){panel.open=true;panel.scrollIntoView({block:'start'})}}reveal();window.addEventListener('hashchange',reveal)})();</script>
<details class="swg swg-finance" id="finance-computing">
<summary><span>金融和電腦科學，哪個更適合到海外工作？</span></summary>
<div class="swg-content"><p class="swg-intro">以美國為例，勞工統計局預測 2025 至 2035 年兩種職業的就業人數都會增加，軟體開發的增幅較大。這是美國十年間的預測，無法推算全球未來二十年的需求，也無法估計留學生畢業後獲聘的機會。</p>
<dl><div class="swg-row"><dt>金融及投資分析師｜約增 7%</dt><dd><p>分析師要讀財務報表、比較企業表現，還要把判斷寫成報告。找一家上市公司近兩年的年報，試著用半頁解釋毛利率為甚麼變了，並標出支持你判斷的數字。</p><div class="swg-links"><a href="https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm" target="_blank" rel="noopener noreferrer">美國勞工統計局 · 金融及投資分析師（13-2051） ↗</a></div></dd></div>
<div class="swg-row"><dt>軟體開發人員｜約增 10%</dt><dd><p>開發人員要了解使用者的需求、設計程式並測試功能。用同一份年報的數字，試寫一個輸入營收和毛利就能算出毛利率的小工具。營收為零或漏填時，你會怎樣提示使用者？</p><div class="swg-links"><a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm" target="_blank" rel="noopener noreferrer">美國勞工統計局 · 軟體開發人員（15-1252） ↗</a></div></dd></div>
<div class="swg-row"><dt>選課和實習</dt><dd><p>喜歡追查業績變動的原因，可比較會計、公司金融和統計課。喜歡改程式、找錯誤，可看資料結構和軟體工程。兩邊都有興趣，可試用 Python 整理財報，再用圖表說明結果。</p><p>選定想工作的城市後，各找三則接受應屆畢業生的職缺，記下語言、技術、實習經驗和工作許可要求，再與大學課表及實習安排逐項比較。</p></dd></div></dl>
<p class="swg-note">資料核對於 2026 年 12 月 20 日。兩項百分比均為美國勞工統計局列出的全期就業人數變動，分別採用單一職業數據。年報練習為選科示例。</p>
<a class="swg-jump" href="#sec-biz">商科法學 ↓</a>　<a class="swg-jump" href="#sec-stem">理工電腦 ↓</a></div></details>
<script>(()=>{const block=document.getElementById('finance-computing');function reveal(){if(location.hash==='#'+block.id){block.open=true;block.scrollIntoView({block:'start'})}}reveal();window.addEventListener('hashchange',reveal)})();</script>
${noteStyle}${renderStudyNote(theatreNote)}
${keep}${dir}
<section class="band compact-band zh-planning-route" id="application"><div class="section-head compact-head"><div class="eyebrow">Preparation</div><h2>申請準備</h2></div><div class="zh-planning-board"><a href="/zh/countries/"><span>Destination</span><strong>國家與院校</strong><p>按目的地查閱院校、課程及入學資料。</p><em>國別留學規劃 →</em></a><a href="/zh/services/personal-statement-support/"><span>Application</span><strong>申請材料</strong><p>整理學習經歷、個人陳述與申請文件。</p><em>文書服務 →</em></a><a href="/zh/services/phd-application-coaching/"><span>Research</span><strong>博士研究</strong><p>研究題目、導師、資助與研究計劃。</p><em>博士申請 →</em></a></div></section><section class="band compact-band zh-planning-route" id="curating-career" aria-labelledby="curating-career-heading"><div class="section-head compact-head"><div class="eyebrow">Career Planning</div><h2 id="curating-career-heading">職業規劃｜英國藝術策展</h2></div><p>希望從事美術館、畫廊、展覽策劃、館藏研究或公共藝術項目，可比較以下研究生課程的策展實務、藝術史、館藏資源與實習安排。學位類別不盡相同。</p><ul class="curating-course-list"><li><strong>UAL · Chelsea College of Arts</strong>　<a href="https://www.arts.ac.uk/subjects/curation-and-culture/postgraduate/ma-curating-and-collections-chelsea" target="_blank" rel="noopener noreferrer">MA Curating and Collections</a><span> — 館藏、檔案、展覽與公眾活動</span></li><li><strong>Royal College of Art</strong>　<a href="https://www.rca.ac.uk/study/programme-finder/curating-contemporary-art-ma/" target="_blank" rel="noopener noreferrer">MA Curating Contemporary Art</a><span> — 當代藝術策展及跨領域合作</span></li><li><strong>Goldsmiths, University of London</strong>　<a href="https://www.gold.ac.uk/pg/mfa-curating/" target="_blank" rel="noopener noreferrer">MFA Curating</a><span> — 策展實踐與合作項目；學位為 MFA，非 MA</span></li><li><strong>University of Essex</strong>　<a href="https://www.essex.ac.uk/courses/pg00591/1/ma-curating" target="_blank" rel="noopener noreferrer">MA Curating</a><span> — 展覽史、博物館及展覽實務</span></li><li><strong>University of Edinburgh</strong>　<a href="https://www.eca.ed.ac.uk/programme/modern-and-contemporary-art-history-curating-and-criticism-msc" target="_blank" rel="noopener noreferrer">MSc Modern and Contemporary Art: History, Curating and Criticism</a><span> — 藝術史、策展批評與文化機構</span></li></ul><p>申請前請由校方官網核對當期入學要求、學費、作品／實務經驗要求及是否開放申請。資料核對：2026 年 11 月 20 日。</p><p><b>完整比較：</b><a href="/zh/subject-planning/curating-arts-management/">策展藝管｜英美歐亞 26 個策展、藝管與藝術市場碩士 →</a></p><p><a href="/zh/study-planning/#official-school-search">可直申高校與官方選校庫</a> · <a href="/zh/services/art-portfolio-coaching/">藝術與設計申請</a></p></section></main><style>.curating-course-list{padding-left:22px;line-height:1.75;margin:12px 0}.curating-course-list li{margin:8px 0;font-size:14px}.curating-course-list strong{color:#19394d}.curating-course-list a{font-weight:650;text-decoration:underline;text-underline-offset:3px}#curating-career{scroll-margin-top:95px}@media(max-width:650px){.curating-course-list{padding-left:20px}.curating-course-list li{margin:12px 0}}</style>
<style>.subject-jump{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px}.subject-jump a{border:1px solid #c7bcae;padding:8px 12px;color:#173e59;background:#fffaf0;font-size:14px}.subject-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.subject-grid article{padding:22px;min-width:0;border:1px solid #d7cbbc;border-top:4px solid #b88a2d;background:#fff7e6;scroll-margin-top:24px;display:flex;flex-direction:column}.subject-grid article:nth-child(4n+2){background:#eef3fb;border-top-color:#426397}.subject-grid article:nth-child(4n+3){background:#edf7f4;border-top-color:#39877e}.subject-grid article:nth-child(4n){background:#fff0ea;border-top-color:#b74732}.subject-grid h3{margin:0;color:#142e45;font-size:23px}.subject-grid p{font-size:14px;line-height:1.7;color:#4c596b;margin:10px 0}.subject-grid .subject-fields{font-weight:700;color:#173e59}.subject-grid a{margin-top:auto;padding-top:12px;font-size:13px;color:#173e59;text-decoration:underline;text-underline-offset:3px}.subject-study-main section{scroll-margin-top:24px}.subject-study-main .compact-band{padding-top:30px;padding-bottom:30px}@media(max-width:700px){.subject-grid{grid-template-columns:1fr}}</style>`}),route);}
module.exports={route,subjects,render,theatreNote};

