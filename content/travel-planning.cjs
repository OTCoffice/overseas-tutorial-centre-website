const {pageShell}=require('../site'),frame=require('./academic-subpage.cjs'),a=require('./travel-planning.json');
module.exports=()=>{
 const prompt='你好，我想諮詢旅遊規劃。\n旅行月份與天數：\n出發地與人數：\n預算與幣別：\n去過的國家：\n旅行興趣：\n自駕或步行需要：';
 const wa='https://wa.me/447947991572?text='+encodeURIComponent(prompt),mail='mailto:office@overseasuk.com?subject='+encodeURIComponent('旅遊規劃諮詢')+'&body='+encodeURIComponent(prompt),cover=a.shareImageZh+'?'+a.socialImageVersion;
 const body=`<nav class="trade-breadcrumb" aria-label="麵包屑"><a href="/zh/services/">服務導覽台</a> / <a href="/zh/services/travel-services/">旅行服務</a> / 旅遊規劃</nav>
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
<section><h2>服務內容</h2><p>想出發卻還沒決定目的地，或已有城市名單但不確定怎樣串起來，可以先從月份、天數、預算與興趣比較。OTC 協助整理自由行路線、每日安排、交通及住宿區域，適合個人、伴侶、朋友與家庭旅行。</p><div class="trade-columns"><div><h3>目的地與路線</h3><p>比較城市、自然景觀與海島旅行，考慮去過的地方、轉乘時間、步行程度及換住宿次數。以一至兩個主要區域為起點，避免每天趕路。</p><h3>每日行程</h3><p>安排住宿基地、景點與活動順序，保留交通、用餐及休息時間；需要預約的項目列明官方連結，另備雨天或班次變動時的替代安排。</p></div><div><h3>交通與住宿</h3><p>比較航班、火車、巴士或渡輪，整理住宿區域、抵達與離開方式。實際班次、房價及退改條件在預訂前重新確認。</p><h3>預算與行前資料</h3><p>分列長途交通、當地交通、住宿、活動、餐飲與備用金。整理行李、步行及當地服務需要；簽證與入境資料按旅客護照及行程另查。</p></div></div></section>
<section id="travel-types"><h2>旅行類型</h2><p>可按單項活動、半日體驗或多日行程委託。承接範圍和當地安排須另行確認。</p><!--trip-directory--><p>無障礙行程提供設施資料與聯絡協助，需要個人照顧、復康或醫療支援，另由合資格供應商評估及承接。</p></section>
<section><h2>路線示例</h2><p>以下為規劃示例，天數含當地轉乘，不含出發地往返長途航程。並非固定團期或已核定報價；月份、航班與個人興趣會影響安排。</p><div class="trade-table"><table><thead><tr><th>方向</th><th>示例天數</th><th>安排</th></tr></thead><tbody><tr><th>捷克＋匈牙利</th><td>10–12 天</td><td>布拉格 4 晚、布達佩斯 4–5 晚，另留城市間交通及緩衝。適合古城、建築、咖啡館與城市散步；有更多時間才加第三站。</td></tr><tr><th>希臘</th><td>9–12 天</td><td>雅典 3 晚加一座海島 5–7 晚，按興趣比較克里特或基克拉澤斯群島。島間交通與季節性營業逐項查核，避免短時間跳多島。</td></tr><tr><th>挪威</th><td>10–14 天</td><td>以卑爾根與峽灣地區為夏季方向；若想追極光，改以北挪威為基地，重新安排月份、交通與活動，極光無法保證。</td></tr></tbody></table></div><p>以上路線及停留天數為 OTC 的行程建議。已去過多個西歐國家的旅客，可按古城、美食、海島或自然景觀選方向，毋須為增加國家數而頻繁搬行李。</p></section>
<section><h2>規劃資料</h2><div class="trade-columns"><div><h3>旅行安排</h3><ul><li>旅行月份、可用天數與出發城市</li><li>人數、總預算或每人預算及幣別</li><li>已去過及希望前往的國家</li><li>城市、藝文、美食、海島或自然興趣</li></ul></div><div><h3>旅行節奏</h3><ul><li>自由行、當地一日團或導遊需求</li><li>是否自駕及可接受的轉乘程度</li><li>住宿標準、換飯店次數與步行需要</li><li>已訂航班、住宿及不可更改的日期</li></ul></div></div><p>首次聯絡提供概況即可。查簽證時再確認護照類別；預訂所需的個人資料由旅客直接提供給指定供應商。</p></section>
<section><h2>流程</h2><ol class="trade-steps"><li><strong>需求確認</strong>了解日期、預算、同行者與旅行喜好，提供可比較的方向。</li><li><strong>委託安排</strong>確認規劃範圍、交付日期、修改次數、服務費及取消條件。</li><li><strong>路線草案</strong>整理停留城市、晚數、交通及住宿區域，附預算估算。</li><li><strong>行程完善</strong>按回饋調整每天的活動與節奏，列出預約、退改及行前查核項目。</li><li><strong>交付與預訂</strong>交付行程表、連結及費用清單；旅客自行預訂，或另確認預訂協助。</li></ol></section>
<section><h2>費用</h2><div class="trade-table"><table><thead><tr><th>項目</th><th>安排</th></tr></thead><tbody><tr><th>首次諮詢</th><td>免費；了解需求及旅行方向。</td></tr><tr><th>正式行程規劃</th><td>按旅行天數、地區、資料深度與修改範圍書面確認；不預設統一價格。</td></tr><tr><th>預訂與當地服務</th><td>預訂協助、導遊、包車及當地活動另行確認範圍與費用。如有供應商轉介佣金，事先說明。</td></tr><tr><th>旅行開支</th><td>機票、住宿、交通、門票、餐飲、保險與簽證費另計，直接向相應承辦方支付。</td></tr></tbody></table></div><p>報價前列明服務內容及成果。估算不等於可保留的票價或房價，交通住宿與活動以預訂時的供應商條件為準。</p></section>
<section><h2>聯絡</h2><p>提供旅行月份、天數、人數、預算及已去過的地方，我們可協助比較目的地與安排下一步。住宿、交通及當地承辦服務見<a href="/zh/services/travel-services/">旅行服務總頁</a>。</p><div class="actions"><a class="btn btn-primary" href="${wa}">WhatsApp 諮詢</a><a class="btn" href="${mail}">電郵諮詢</a></div></section>
<section class="trade-reference"><h2>官方資料</h2><p><a href="https://www.visitczechia.com/">捷克旅遊局</a> · <a href="https://www.visitgreece.gr/">希臘旅遊局</a> · <a href="https://www.visitnorway.com/">挪威旅遊局</a> · <a href="https://business.visitnorway.com/en/travel-trade/norway-expert/northern-lights-and-midnight-sun/">挪威極光與午夜太陽季節</a></p><p>本服務提供行程設計與資訊整理，交通、住宿及旅遊產品由相應供應商承辦。資料查閱：2026 年 10 月 30 日；未開放的次年班次或活動會標示待確認。</p></section>`;
 const directory=require('./card-directory.cjs').renderCardDirectory({
    title:'主題旅行', tabs:[{id:'arts',label:'藝文與遊學'},{id:'outdoors',label:'戶外與節慶'},{id:'family',label:'親友同行'}],
    searchPlaceholder:'找旅行主題',cards:[
      {"id":"kpop","title":"K-Pop 與流行文化","desc":"首爾舞蹈、妝髮、服裝與拍攝；日本動漫、角色主題與影視取景地。","tab":"arts","more":"<p>首爾舞蹈、妝髮、服裝與拍攝；日本動漫、角色主題與影視取景地。</p><p class=\"travel-check\">預訂前：兒童年齡、服裝尺碼、陪同、預約及肖像使用。</p><p><a href=\"/zh/services/seoul-family-kpop-experience/\">首爾親子 K-Pop 體驗 →</a></p>","region":"旅行類型"},
      {"id":"family","title":"親子與三代同行","desc":"兒童博物館、科學館、樂園、動物園與輕量城市體驗。","tab":"family","more":"<p>兒童博物館、科學館、樂園、動物園與輕量城市體驗。</p><p class=\"travel-check\">預訂前：身高年齡、推車、餐食、午休及長輩步行量。</p>","region":"旅行類型"},
      {"id":"europe-kids","title":"歐洲親子首選","desc":"小學生第一次去歐洲：丹麥樂高樂園、荷蘭童話樂園、瑞士火車纜車，治安較穩，也不會整天看教堂。","tab":"family","more":"<p><b>丹麥</b>　哥本哈根加比隆的樂高樂園，超過 45 項設施；冬天不是天天開，先查開放日。</p><p><b>荷蘭</b>　阿姆斯特丹的科學館、運河船，加一天艾芙特琳童話樂園；市區扒手要留意。</p><p><b>瑞士</b>　登山火車、纜車、湖船和戶外步道，走動多、比較不無聊，但花費最高。</p><p><b>天數</b>　第一次建議八到十天、最多兩國，每晚少換飯店，頭兩天不排遠路，留時間調時差。</p><p><b>入境</b>　台灣護照可免簽到申根區短期停留，護照上要有身分證字號；歐盟出入境系統會拍臉部照片，未滿 12 歲不用按指紋。</p><p><b>跟團先問</b>　每天拉車多久、住幾晚同一間飯店、有沒有自由時間、孩子身高夠不夠玩。</p><p class=\"travel-check\">核對：2026-12-24。樂園開放日和入境規定以官方公布為準。</p>","region":"旅行類型","primary":{"label":"官方說明","href":"https://legoland.dk/en/plan-visit/opening-hours"}},
      {"id":"learning","title":"遊學與文化短課","desc":"語言、藝術、音樂、烹飪及大學公開短課與參訪。 延伸閱讀：斐濟 Free Bird 遊學心得。","tab":"arts","more":"<p>語言、藝術、音樂、烹飪及大學公開短課與參訪。</p><p class=\"travel-check\">預訂前：課程年齡、語言、課時、監護與正式報名資格。</p><p><a href=\"/zh/summer-school-alliance/\">寒暑校聯盟</a> · <a href=\"/zh/services/study-tour-programme-review/\">研學項目評估</a></p><p>見本頁「斐濟遊學心得」一節，可對照 Free Bird 校區和通勤方式。</p>","region":"旅行類型"},
      {"id":"arts","title":"藝文與歷史","desc":"美術館、建築、劇院、音樂節、文學與歷史主題路線。","tab":"arts","more":"<p>美術館、建築、劇院、音樂節、文學與歷史主題路線。</p><p class=\"travel-check\">預訂前：開放日、演出場次、導覽語言及場館無障礙。</p>","region":"旅行類型"},
      {"id":"food","title":"美食與手作","desc":"市場導覽、烹飪、烘焙、陶藝、香氛及傳統工藝。","tab":"arts","more":"<p>市場導覽、烹飪、烘焙、陶藝、香氛及傳統工藝。</p><p class=\"travel-check\">預訂前：兒童參加、食物過敏、材料費及作品帶回方式。</p>","region":"旅行類型"},
      {"id":"nature","title":"自然與鄉村","desc":"湖區、海岸、花園、國家公園、農場與鄉村慢旅行。","tab":"outdoors","more":"<p>湖區、海岸、花園、國家公園、農場與鄉村慢旅行。</p><p class=\"travel-check\">預訂前：季節、路況、體力、末班交通及天氣備案。</p>","region":"旅行類型"},
      {"id":"seasonal","title":"季節與節慶","desc":"櫻花、紅葉、聖誕市集、雪地、極光及節慶活動。","tab":"outdoors","more":"<p>櫻花、紅葉、聖誕市集、雪地、極光及節慶活動。</p><p class=\"travel-check\">預訂前：實際活動日期與預約；花況、降雪及極光無法保證。</p>","region":"旅行類型"},
      {"id":"sports","title":"運動與觀賽","desc":"球賽、場館參觀、單車與適合程度的戶外入門體驗。","tab":"outdoors","more":"<p>球賽、場館參觀、單車與適合程度的戶外入門體驗。</p><p class=\"travel-check\">預訂前：官方票務、未成年人要求、裝備、教練資格與保險。</p>","region":"旅行類型"},
      {"id":"islands","title":"海島與休閒","desc":"海島停留、海灘、渡輪與放慢節奏的度假行程。","tab":"outdoors","more":"<p>海島停留、海灘、渡輪與放慢節奏的度假行程。</p><p class=\"travel-check\">預訂前：海況、船班、泳池與海灘設施、取消及季節營業。</p>","region":"旅行類型"},
      {"id":"school-visits","title":"探親與訪校","desc":"結合探親、大學開放日、校園參訪及周邊旅行。","tab":"family","more":"<p>結合探親、大學開放日、校園參訪及周邊旅行。</p><p class=\"travel-check\">預訂前：校方確認、訪客規則、日期與住宿；參訪不等於招生面試。</p>","region":"旅行類型"},
      {"id":"accessible","title":"長輩與無障礙","desc":"少轉乘、少換住宿、較短步行與輪椅友善路線比較。","tab":"family","more":"<p>少轉乘、少換住宿、較短步行與輪椅友善路線比較。</p><p class=\"travel-check\">預訂前：向供應商確認階梯、升降機、浴室、車輛及協助範圍。</p>","region":"旅行類型"},
      {"id":"groups","title":"朋友與小團體","desc":"生日、畢業、攝影及共同興趣的小團體行程。","tab":"family","more":"<p>生日、畢業、攝影及共同興趣的小團體行程。</p><p class=\"travel-check\">預訂前：每人成本、最低人數、分房、集合、取消及收款安排。</p>","region":"旅行類型"}
    ]
 }).replace('<main class="cd"', '<div class="cd"').replace('</main>', '</div>').replace('<div class="cd-head"><h2>主題旅行</h2></div>', '');
 const css=`<style id="travel-style">.trade-page .consolidated-page p,.trade-page .consolidated-page li{font-size:14px}.trade-page .trade-table td,.trade-page .trade-table th{font-size:13px}@media(max-width:700px){.travel-types{grid-template-columns:1fr}}.trade-page .services-hero h1{font-size:2.25rem;line-height:1.35}.trade-page .services-hero h2{font-size:1.25rem}.trade-page .service-hero-panel a{min-height:105px}.trade-page .consolidated-page{max-width:1120px;margin:auto;padding:24px;font-size:1rem;line-height:1.85}.trade-page .consolidated-page section{padding:24px 0;border-bottom:1px solid #d8d6cc;scroll-margin-top:110px}.trade-page .consolidated-page h2{font-size:1.55rem;color:#19394d;border-top:3px solid #19394d;padding-top:12px}.trade-page h3{font-size:1.2rem;color:#19394d}.trade-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}.trade-breadcrumb,.trade-contact,.trade-reference figcaption{font-size:.875rem}.trade-table{overflow-x:auto}.trade-table table{width:100%;border-collapse:collapse;font-size:1rem;line-height:1.8;min-width:580px}.trade-table th,.trade-table td{text-align:left;vertical-align:top;padding:14px;border-bottom:1px solid #d8d6cc}.trade-table thead{background:#edf1f3;color:#19394d}.trade-table tbody th{min-width:130px;color:#19394d}.trade-table tr:nth-child(even){background:#f7f4ed}.trade-steps li{margin-bottom:12px}.trade-steps strong{display:block;color:#19394d}.trade-page details{padding:14px 0;border-bottom:1px solid #d8d6cc}.trade-page summary{cursor:pointer;font-size:1.05rem;font-weight:600;color:#19394d}.trade-page figure{max-width:520px;margin:24px 0}.trade-page figure img{width:100%;height:auto}.trade-page a:focus-visible{outline:3px solid #b7892c;outline-offset:3px}@media(max-width:700px){.trade-columns{grid-template-columns:1fr;gap:0}.trade-page .services-hero h1{font-size:1.8rem}.trade-page .consolidated-page{padding:20px 16px}.trade-page .service-hero-panel,.trade-page .service-review-strip{grid-template-columns:repeat(2,minmax(0,1fr))}.trade-table th,.trade-table td{padding:10px}.trade-page .actions{flex-wrap:wrap}}</style>`;
 let content=frame(a.name,body.replace(/<h2>(檳城短住[^<]+|斐濟遊學[^<]+)<\/h2>/g,'<h2-data>$1</h2-data>')).replaceAll('h2-data','h2').replace('<h2>教育服務與雙語學習</h2>','<h2>定點短住 · 遊學 · 自由行</h2>').replace('按主題查閱服務、課程與出版資料，了解內容與聯絡方式。','從住哪一區、每天怎麼走，到整趟旅費，按自己的步調安排。').replaceAll('href="https://wa.me/447947991572"',`href="${wa}"`)
   .replace('<p>海外督導 OTC｜海圖規劃・留學諮詢</p>','')
   .replace('<a class="btn btn-secondary" href="/zh/site-directory/">','<a class="btn btn-secondary btn-back" href="/zh/services/travel-services/" title="返回上級：旅行服務">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">')
   .replace('<!--trip-directory-->',()=>directory);
 const raw=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',bodyClass:'trade-page otc-trip',description:a.summaryZh,image:cover,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:content,shareAtBottom:true});
 const html=require('./hero-facts.cjs').heroFacts(raw,require('./hero-facts.json')['/zh/services/travel-planning']);
 return html.replace(/<span class="hf-count">（([^<]+)）<\/span>/g,'<span class="hf-count"> $1</span>').replace('<a class="page-parent-link" href="/zh/services/">返回上級頁面','<a class="page-parent-link" href="/zh/services/travel-services/">← 返回旅行服務')
   .replace('</head>', '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">'+css+'<link rel="stylesheet" href="/assets/travel-planning.css?v=20261221"></head>');
};
