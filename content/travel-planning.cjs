const {pageShell}=require('../site'),frame=require('./academic-subpage.cjs'),a=require('./travel-planning.json');
const {renderStudyNote,style:noteStyle}=require('./study-topic-note.cjs');
module.exports=()=>{
 const items=require('./travel-planning-items.cjs');
 const prompt='你好，我想諮詢旅遊規劃。\n旅行月份與天數：\n出發地與人數：\n預算與幣別：\n去過的國家：\n旅行興趣：\n自駕或步行需要：';
 const wa='https://wa.me/447947991572?text='+encodeURIComponent(prompt),mail='mailto:office@overseasuk.com?subject='+encodeURIComponent('旅遊規劃諮詢')+'&body='+encodeURIComponent(prompt),cover=a.shareImageZh+'?'+a.socialImageVersion;
 const body=`<nav class="trade-breadcrumb" aria-label="麵包屑"><a href="/zh/services/">服務導覽台</a> / <a href="/zh/services/travel-services/">旅行服務</a> / 旅遊規劃</nav>
<section id="travel-types"><h2>旅行目錄</h2><p>${items.cards.length} 個項目，點開分類挑一項，按「立即代辦」把日期和預算發給我們。</p><!--trip-directory--></section>
<section id="snow-budget"><h2>歐洲看雪預算</h2><p>以兩人新台幣 20 萬、10 天為例。機票先扣掉，剩下的才是當地能花的錢。</p><div class="trip-pair"><div>
<table class="stay-figures"><thead><tr><th>支出</th><th>兩人合計</th></tr></thead><tbody>
<tr><th>台北來回布拉格機票</th><td>約 62,000–70,000</td></tr>
<tr><th>當地 10 天可用</th><td>約 130,000–138,000</td></tr>
</tbody><tfoot><tr><th>平均每天兩人</th><td>約 13,000</td></tr></tfoot></table>
<p>每天的錢要包住宿、吃飯、交通、門票和滑雪。瑞士、挪威容易超過；波蘭、斯洛伐克、保加利亞比較好控制。</p></div>
<div><h3>怎麼排</h3>
<p><b>波蘭</b>　克拉科夫看古城，再坐火車約兩個半小時到札科帕內看雪山。</p>
<p><b>斯洛伐克</b>　從波普拉德坐小火車進高塔特拉，可以和波蘭排同一趟。</p>
<p><b>保加利亞</b>　索菲亞到班斯科約 2.5–3 小時，滑雪加溫泉飯店。</p>
<p>想踩到雪就住山區，古城不一定天天有積雪。</p></div></div>
<p class="trip-refs">2026 年 12 月 26 日核對，票價是當天查到 1 月出發的經濟艙最低價，隨時會變 · <a href="https://www.starlux-airlines.com/flights/zh-tw/flights-from-taipei-to-czech-republic">星宇航空票價</a> · <a href="https://visit.zakopane.pl/guides/weather-and-climate">札科帕內天氣</a> · <a href="https://regiontatry.sk/en/tourist-information/transport-in-the-region/">塔特拉交通</a></p></section>
<!--tanzania-safari-note-->
<section id="penang" class="trip-example">
<h2>檳城短住一個月｜29 天 28 晚</h2>
<p>想在同一個地方過日子，可以從喬治市的 Chowrasta Market 早市往外找房。早上買水果、喝咖啡，下午搭標有 Free CAT 的免費市區巴士。看房時，把早餐店、洗衣店和公車站都標在地圖上，看看雨天要走多遠。</p>
<div class="trip-pair"><div>
<h3>一人從桃園出發</h3>
<p>以 8 月 1 日到、29 日走為例，金額均為新台幣。以下是假設的支出上限，實際票價和空房要按年份及日期重查。</p>
<table class="stay-figures"><thead><tr><th>支出</th><th>較低房費</th><th>較高房費</th></tr></thead><tbody>
<tr><th>來回機票含行李</th><td>18,000</td><td>18,000</td></tr>
<tr><th>住宿 28 晚</th><td>33,600</td><td>42,000</td></tr>
<tr><th>餐飲交通每天 700</th><td>20,300</td><td>20,300</td></tr>
<tr><th>保險、網路及備用金</th><td>8,000</td><td>8,000</td></tr>
</tbody><tfoot><tr><th>合計（NT$）</th><td>79,900</td><td>88,300</td></tr></tfoot></table>
<p>每晚含稅房價從 1,200 元加到 1,500 元，四週就差 8,400 元。房價請用整筆含稅總額除以 28，再和每晚上限比較。</p></div>
<div><h3>先看天數，再問房價</h3>
<p>持台灣護照赴馬來西亞觀光，每次免簽最多 30 天。入境日和離境日都算在內，8 月 1 日到 31 日共 31 天。請備妥回程或續程機票，出發前再核對入境及數位入境卡規定。</p>
<p>若想自己煮飯，可另比靠近機場的 Century Bay。業者列一房套房每晚 150 令吉起，照起價連住 28 晚是 4,200 令吉。這間離老城較遠，別把它的起價當成早市附近的 8 月房價。問清楚稅費、押金、清潔與取消條件，再估來回車錢。</p>
<p class="trip-refs">2026 年 12 月 21 日核對 · <a href="https://mypenang.gov.my/uploads/downloads/PTF-ENG2026-1-.pdf#page=2">檳城旅遊局地圖</a> · <a href="https://www.promotemalaysia.com.tw/about_visa.aspx">馬來西亞觀光局入境須知</a> · <a href="https://www.centurybayprivateresidence.com/century-bay-private-residence">公寓房價</a></p></div></div>
</section>
<section id="fiji" class="trip-example">
<h2>斐濟遊學心得｜Free Bird 的放學路</h2>
<p><a href="https://godiy-studyaboard.blogspot.com/2019/05/free-bird-institute.html">多比客刊登的王同學遊學記</a>（2019 年 5 月 28 日）寫到，同機抵達的六個人裡，只有自己去了勞托卡校區。剛到時有舊生陪著辦電話卡，平日下課走到市區搭公車，晚飯才和寄宿家庭聊當天的事。</p>
<p>這篇是當年的個人經驗。Free Bird 官網分列南迪（Nadi）和勞托卡（Lautoka）兩個校區。要比現在的日常，先對好校區、月份和住宿方式，再問學長姐三件事。</p>
<ol><li>從寄宿家庭的家門口走到教室，連等車要多久？</li><li>放學後留在學校多聊一小時，還趕得上公車和晚餐嗎？</li><li>挑一個沒出海玩的上課日，車錢、午餐、網路和零用錢一共花了多少斐濟元？</li></ol>
<p class="trip-refs">2026 年 12 月 21 日核對 · <a href="https://www.fbi.ac.fj/support/">Free Bird 校區資料</a> · <a href="https://www.fbi.ac.fj/curriculum/">校方課程與分級</a>。分班、接送及住宿條件以當期校方書面安排為準。</p>
</section>
<section><h2>服務內容</h2><p>想出發卻還沒決定目的地，或已有城市名單但不確定怎樣串起來，可以先從月份、天數、預算與興趣比較。OTC 協助整理自由行路線、每日安排、交通及住宿區域，適合個人、伴侶、朋友與家庭旅行。無障礙行程提供設施資料與聯絡協助，個人照顧或醫療支援由合資格供應商承接。</p><div class="trade-columns"><div><h3>目的地與路線</h3><p>比較城市、自然景觀與海島旅行，考慮去過的地方、轉乘時間、步行程度及換住宿次數。以一至兩個主要區域為起點，避免每天趕路。</p><h3>每日行程</h3><p>安排住宿基地、景點與活動順序，保留交通、用餐及休息時間；需要預約的項目列明官方連結，另備雨天或班次變動時的替代安排。</p></div><div><h3>交通與住宿</h3><p>比較航班、火車、巴士或渡輪，整理住宿區域、抵達與離開方式。實際班次、房價及退改條件在預訂前重新確認。</p><h3>預算與行前資料</h3><p>分列長途交通、當地交通、住宿、活動、餐飲與備用金。整理行李、步行及當地服務需要；簽證與入境資料按旅客護照及行程另查。</p></div></div></section>
<section><h2>規劃資料</h2><div class="trade-columns"><div><h3>旅行安排</h3><ul><li>旅行月份、可用天數與出發城市</li><li>人數、總預算或每人預算及幣別</li><li>已去過及希望前往的國家</li><li>城市、藝文、美食、海島或自然興趣</li></ul></div><div><h3>旅行節奏</h3><ul><li>自由行、當地一日團或導遊需求</li><li>是否自駕及可接受的轉乘程度</li><li>住宿標準、換飯店次數與步行需要</li><li>已訂航班、住宿及不可更改的日期</li></ul></div></div><p>首次聯絡提供概況即可。查簽證時再確認護照類別；預訂所需的個人資料由旅客直接提供給指定供應商。</p></section>
<section><h2>流程</h2><ol class="trade-steps"><li><strong>需求確認</strong>了解日期、預算、同行者與旅行喜好，提供可比較的方向。</li><li><strong>委託安排</strong>確認規劃範圍、交付日期、修改次數、服務費及取消條件。</li><li><strong>路線草案</strong>整理停留城市、晚數、交通及住宿區域，附預算估算。</li><li><strong>行程完善</strong>按回饋調整每天的活動與節奏，列出預約、退改及行前查核項目。</li><li><strong>交付與預訂</strong>交付行程表、連結及費用清單；旅客自行預訂，或另確認預訂協助。</li></ol></section>
<section id="fees"><h2>費用</h2><div class="trade-table"><table><thead><tr><th>項目</th><th>安排</th></tr></thead><tbody><tr><th>首次諮詢</th><td>免費；了解需求及旅行方向。</td></tr><tr><th>正式行程規劃</th><td>按旅行天數、地區、資料深度與修改範圍書面確認；不預設統一價格。</td></tr><tr><th>預訂與當地服務</th><td>預訂協助、導遊、包車及當地活動另行確認範圍與費用。如有供應商轉介佣金，事先說明。</td></tr><tr><th>旅行開支</th><td>機票、住宿、交通、門票、餐飲、保險與簽證費另計，直接向相應承辦方支付。</td></tr></tbody></table></div><p>報價前列明服務內容及成果。估算不等於可保留的票價或房價，交通住宿與活動以預訂時的供應商條件為準。</p></section>
<section><h2>聯絡</h2><p>提供旅行月份、天數、人數、預算及已去過的地方，我們可協助比較目的地與安排下一步。住宿、交通及當地承辦服務見<a href="/zh/services/travel-services/">旅行服務總頁</a>。</p><div class="actions"><a class="btn btn-primary" href="${wa}">WhatsApp 諮詢</a><a class="btn" href="${mail}">電郵諮詢</a></div></section>
<section class="trade-reference"><h2>官方資料</h2><p><a href="https://www.visitczechia.com/">捷克旅遊局</a> · <a href="https://www.visitgreece.gr/">希臘旅遊局</a> · <a href="https://www.visitnorway.com/">挪威旅遊局</a> · <a href="https://business.visitnorway.com/en/travel-trade/norway-expert/northern-lights-and-midnight-sun/">挪威極光與午夜太陽季節</a></p><p>本服務提供行程設計與資訊整理，交通、住宿及旅遊產品由相應供應商承辦。資料查閱：2026 年 10 月 30 日；未開放的次年班次或活動會標示待確認。</p></section>`;
 const directory=require('./card-directory.cjs').renderCardDirectory({
    title:'旅行目錄', tabs:items.tabs, groups:items.groups, searchPlaceholder:'找國家、主題、服務', cards:items.cards
 }).replace('<main class="cd"', '<div class="cd"').replace('</main>', '</div>').replace('<div class="cd-head"><h2>旅行目錄</h2></div>', '');
 const css=`<style id="travel-style">.trade-page .consolidated-page p,.trade-page .consolidated-page li{font-size:14px}.trade-page .trade-table td,.trade-page .trade-table th{font-size:13px}@media(max-width:700px){.travel-types{grid-template-columns:1fr}}.trade-page .services-hero h1{font-size:2.25rem;line-height:1.35}.trade-page .services-hero h2{font-size:1.25rem}.trade-page .service-hero-panel a{min-height:105px}.trade-page .consolidated-page{max-width:1120px;margin:auto;padding:24px;font-size:1rem;line-height:1.85}.trade-page .consolidated-page section{padding:24px 0;border-bottom:1px solid #d8d6cc;scroll-margin-top:110px}.trade-page .consolidated-page h2{font-size:1.55rem;color:#19394d;border-top:3px solid #19394d;padding-top:12px}.trade-page h3{font-size:1.2rem;color:#19394d}.trade-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}.trade-breadcrumb,.trade-contact,.trade-reference figcaption{font-size:.875rem}.trade-table{overflow-x:auto}.trade-table table{width:100%;border-collapse:collapse;font-size:1rem;line-height:1.8;min-width:580px}.trade-table th,.trade-table td{text-align:left;vertical-align:top;padding:14px;border-bottom:1px solid #d8d6cc}.trade-table thead{background:#edf1f3;color:#19394d}.trade-table tbody th{min-width:130px;color:#19394d}.trade-table tr:nth-child(even){background:#f7f4ed}.trade-steps li{margin-bottom:12px}.trade-steps strong{display:block;color:#19394d}.trade-page details{padding:14px 0;border-bottom:1px solid #d8d6cc}.trade-page summary{cursor:pointer;font-size:1.05rem;font-weight:600;color:#19394d}.trade-page figure{max-width:520px;margin:24px 0}.trade-page figure img{width:100%;height:auto}.trade-page a:focus-visible{outline:3px solid #b7892c;outline-offset:3px}@media(max-width:700px){.trade-columns{grid-template-columns:1fr;gap:0}.trade-page .services-hero h1{font-size:1.8rem}.trade-page .consolidated-page{padding:20px 16px}.trade-page .service-hero-panel,.trade-page .service-review-strip{grid-template-columns:repeat(2,minmax(0,1fr))}.trade-table th,.trade-table td{padding:10px}.trade-page .actions{flex-wrap:wrap}}html body.otc-trip .cd .cd-btns a.cd-p,html body.otc-trip .cd .cd-btns a.cd-p:visited{background:#74333a!important;color:#fff!important;font-weight:700;text-decoration:none!important}html body.otc-trip .cd .cd-btns a.cd-p:hover{background:#5c272d!important}.otc-trip .cd .cd-chips span{font-size:11px}</style>`;
 let content=frame(a.name,body.replace(/<h2>(檳城短住[^<]+|斐濟遊學[^<]+)<\/h2>/g,'<h2-data>$1</h2-data>')).replaceAll('h2-data','h2').replace('<h2>教育服務與雙語學習</h2>','<h2>路線規劃 · 代訂協助 · 旅途支援</h2>').replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。','看雪、海島、親子、蜜月都能排；挑好項目，按「立即代辦」就行。').replaceAll('href="https://wa.me/447947991572"',`href="${wa}"`)
   .replace('<p>海外督導 OTC｜海圖規劃・留學諮詢</p>','')
   .replace('<a class="btn btn-secondary" href="/zh/site-directory/">','<a class="btn btn-secondary btn-back" href="/zh/services/travel-services/" title="返回上級：旅行服務">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">')
   .replace('<!--trip-directory-->',()=>directory).replace('<!--tanzania-safari-note-->',()=>renderStudyNote(a.prospectNote));
 const raw=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',bodyClass:'trade-page otc-trip',description:a.summaryZh,image:cover,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:content,shareAtBottom:true});
 const html=require('./hero-facts.cjs').heroFacts(raw,require('./hero-facts.json')['/zh/services/travel-planning']);
 return html.replace(/<span class="hf-count">（([^<]+)）<\/span>/g,'<span class="hf-count"> $1</span>').replace('<a class="page-parent-link" href="/zh/services/">返回上級頁面','<a class="page-parent-link" href="/zh/services/travel-services/">← 返回旅行服務')
   .replace('</head>', '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">'+css+noteStyle+'<link rel="stylesheet" href="/assets/travel-planning.css?v=20261221"></head>');
};
