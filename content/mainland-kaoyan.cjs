const {pageShell}=require('../site');
const a=require('./mainland-kaoyan.json');
const rule='https://yz.chsi.com.cn/kyzx/jybzc/202609/20260924/2293971511.html';
const notice='https://yz.chsi.com.cn/kyzx/other/202609/20260927/2293973606.html';
const muc='https://xinchuan.muc.edu.cn/info/1029/27871.htm';
const groups=[
 ['choice','擇校選專','報考資格與跨考',[
 ['院校比較','先找兩三所開設目標專業的學校，逐一對照學院、專業代碼、研究方向和初試科目。','在研招網按招生單位、學科或專業名稱查詢。比較招生人數時，留意目錄有沒有把推免名額計算在內。學費、學制和住宿另查學校章程。','https://yz.chsi.com.cn/zsml/'],
 ['學歷要求','應屆本科生要確認取證期限。專科畢業生一般要滿兩年，並符合學校另訂的學業要求。','2027 年管理規定第十五條按入學前的年限計算。以同等學力身分進入複試，一般須筆試加試至少兩門本科主幹課。個別專業另有報考條件。',rule],
 ['跨考限制','轉專業前先看招生目錄備註，再查學院的複試辦法。兩處都要查，尤其留意本科專業限制和加試。','按第五十三條，招生單位可自行決定跨學科考生是否加試。拿不準時，把本科專業、畢業年份和報考代碼發給招生辦，請對方書面確認。',rule]]],
 ['exam','初試準備','網報與分科備考',[
 ['報名確認','選好招生單位、專業和報考點，留意報考點的網上確認期限。報名後仍要查看材料審核結果。','2027 級統考正式網報期為 2026 年 10 月 15 至 24 日，現已結束。網上確認按各省安排，資料不符合要求時須在指定時間內補交。',notice],
 ['分科計劃','按科目代碼核對外語、數學及專業課。用一套院校公開的歷年真題限時試做，記下各科失分和用時。','全國統一命題與招生單位自命題科目的範圍可能不同。按當年目錄列出考試科目，再查院系公布的大綱或參考書。複習時分開記錄概念不熟、答題不完整和時間不足。','https://yz.chsi.com.cn/zsml/'],
 ['考前安排','2027 級初試為 2026 年 12 月 19 至 20 日。考前核對准考證上的考點、場次和攜帶要求。','考前十天左右登入研招網下載並打印准考證。考試時間採北京時間，參加初試和複試時均需備妥有效身分證件和准考證。','https://yz.chsi.com.cn/yzwb/']]],
 ['review','複試輔導','材料與面試',[
 ['複試分數線','把政治、外語、業務課和總分分開對照，再查目標學院的複試名單及各項考核比重。','分數要求須看當年專業、地區與考生類別。往年分數用來比較，不能推算今年一定入圍。還要查院系複試辦法中的合格標準及總成績計算方式。',rule],
 ['面試練習','用一個課題或實習例子練習回答。交代你負責哪部分、採用甚麼方法，以及哪個結果令你改變看法。','中央民族大學新聞與傳播學院 2026 年的新聞傳播學、新聞與傳播複試，專業筆試佔 30%，綜合面試佔 70%，另須準備一分鐘外文主題演講。',muc],
 ['作品集','先查院系是否指定作品、格式和本人署名次序，再挑選短片、採訪或研究報告。比賽證書與作品分開整理。','同一學院 2026 年的戲劇與影視專業要求考生講解一部獨創或本人為前三位主創之一的作品。這項要求列在戲劇與影視專業之下。',muc]]],
 ['transfer','調劑申請','名額與志願',[
 ['調劑資格','按第一志願專業、初試科目及分數篩選接收單位。即使專業名稱相近，也要逐項核對。','管理規定第五十九條要求招生單位公布接收範圍、申請條件和遴選規則。先下載院系公告，圈出第一志願專業範圍、科目和分數限制。',rule],
 ['志願時間','留意每所學校的開放和鎖定時段，填報前記下志願可修改時間，避免錯過其他院校。','依 2027 年管理規定第六十一條，每次開放調劑系統至少 12 小時，調劑志願鎖定最長 36 小時。具體時段由招生單位公布。',rule],
 ['通知確認','在研招網查看複試通知及待錄取通知，逐一確認回覆期限。預先登記意向之後仍要正式填報。','招生單位須經全國碩士生招生複試調劑服務系統受理調劑。2027 級開放時間請查當年度公告，勿沿用上屆日期。','https://yz.chsi.com.cn/yztj/']]]];
const support={
 choice:'OTC 可協助製作院校對照表，並列近年複試分數線、統考名額和考試科目，標出跨考限制。',
 exam:'帶上最近一次限時練習的答卷和各科用時，與導師按失分原因編排每週複習任務和下次測驗。',
 review:'按目標院系的評分辦法修改簡歷，選一段項目經歷做模擬面試，練習回答考官的追問。',
 transfer:'提供第一志願、科目代碼及成績，逐校核對調劑條件，整理志願開放、解鎖與回覆時間。'
};
const card=([name,desc,more,url])=>`<article><h3>${name}</h3><p>${desc}</p><div class="cd-btns"><a href="${url}" target="_blank" rel="noopener">官方說明 ↗</a><button class="cdx-btn" type="button" aria-expanded="false">詳情</button></div><div hidden>${more}</div></article>`;
module.exports=()=>{
 const body=`<main id="ky"><section class="page-hero services-hero"><div class="ky-in"><div>海外督導 OTC · 升學輔導<h1>內地考研</h1><p>全國碩士研究生招生考試</p><div class="actions"><a href="#ask" class="btn-primary">立即諮詢</a><a class="btn-back" href="/zh/services/">← 返回上級</a><a href="/zh/site-directory/">全站目錄</a></div></div>
 <nav aria-label="考研分類">${groups.map(([id,label,note])=>`<a href="#${id}"><span>${label}</span>${note}</a>`).join('')}</nav></div></section>
 <div class="ky-inner"><div class="ky-tools"><label>查找項目 <input type="search" placeholder="跨考、作品集、調劑…" aria-label="查找項目"></label><output aria-live="polite">12 項</output><a href="https://yz.chsi.com.cn/kyzx/jybzc/202609/20260924/2293971512.html">2027 級統考日程 ↗</a></div>
 ${groups.map(([id,label,note,cards])=>`<section id="${id}" class="ky-group"><h2>${label}</h2><p class="ky-help">${support[id]}</p><div class="ky-grid">${cards.map(card).join('')}</div></section>`).join('')}
 <aside id="case"><h2>跨考實例</h2><h3>廣播電視編導跨考新聞與傳播，沒有比賽證書怎麼辦？</h3>
 <p>先看報考專業的複試細則。以<a href="${muc}">中央民族大學 2026 年方案</a>為例，新聞與傳播列明要準備個人簡歷和外文演講稿，沒有把比賽獲獎列作這項考核的條件。同一學院要求講解代表作的是戲劇與影視專業。</p>
 <p>做過校園採訪的同學，可以選一段訪問，說明為何選這位受訪者、怎樣核實說法，以及剪輯時刪掉了哪段材料。團隊作品列明自己的職責。是否提交影片，按報考當年的院系通知辦理。</p></aside>
 <section id="ask"><h2>考研諮詢</h2><p>請提供報考年份、學歷、本科或專科專業、目標院校及專業代碼。未定校可先提供意向城市、學科和每週可用的備考時間。已出分的考生請附各科成績。</p>
 <p>需要比較院校、制定分科計劃、修改複試簡歷或練習面試，可單項詢價。委託前先確認服務內容、輔導形式、師資時段及費用，付款前請簽回<a href="/zh/confidentiality/">資料保密承諾</a>。</p>
 <a class="ky-contact" href="mailto:office@overseasuk.com?subject=內地考研諮詢">電郵諮詢</a> <a class="ky-contact" href="https://wa.me/447947991572?text=內地考研諮詢">WhatsApp</a> <small>資料核對日期　2026 年 12 月 13 日</small></section></div></main>
 <script>(()=>{const root=document.querySelector('#ky'),input=root.querySelector('input');
 root.querySelectorAll('button').forEach(b=>b.onclick=()=>{const el=b.parentElement.nextElementSibling;el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden));b.textContent=el.hidden?'詳情':'收起'});
 const filter=()=>{let n=0;const q=input.value.trim().replaceAll('分数线','分數線').replaceAll('简历','簡歷').replaceAll('跨专业','跨考').replaceAll('调剂','調劑').replaceAll('复试','複試').replaceAll('初试','初試').replaceAll('报名','報名').replaceAll('择校','擇校').replaceAll('面试','面試').replaceAll('专科','專科').replaceAll('新闻','新聞');
 root.querySelectorAll('.ky-group').forEach(g=>{let count=0;g.querySelectorAll('article').forEach(c=>{c.hidden=!(g.querySelector('h2').textContent+g.querySelector('.ky-help').textContent+c.textContent).includes(q);if(!c.hidden)count++});g.hidden=!count;n+=count});root.querySelector('output').textContent=n?n+' 項':'沒有相符項目，請換個關鍵詞'};
 input.oninput=filter;root.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{input.value='';filter()})})();</script>`;
 return pageShell({title:a.titleZh,description:a.summaryZh,current:'services',lang:'zh-Hant',locale:'zh',bodyClass:'ky-page',path:a.path,image:a.shareImageZh,imageWidth:1200,imageHeight:600,imageAlt:a.name,body}).replace('</head>','<style>'+require('fs').readFileSync(__dirname+'/mainland-kaoyan.css','utf8')+'</style></head>');
};
