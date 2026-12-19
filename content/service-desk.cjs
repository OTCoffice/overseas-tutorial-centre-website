const {pageShell}=require('../site');
const {categoryDirectory,overviewDirectory}=require('./hub-cards.cjs');
const groups=[
  ["study","留學申請","長期留學（本科、碩士、博士、升本）與短期遊學（寒暑校、語言學校、研學）。",[
    ["study-planning","選校預算",[
      ["全球出國指南","/zh/global-guide/","互動地球、國家路線、官方入口、收藏與個人清單。"],
      ["留學規劃","/zh/study-planning/","按學歷、預算和入學時間安排選校及申請。"],
      ["留學國家","/zh/countries/","按國家查閱院校、學費及生活費。"],
      ["學科選擇","/zh/subject-planning/","商科、文理工科、醫學、法律、藝術與設計等專業。"],
      ["跨考法律","/zh/services/law-for-non-law-graduates/","非法本讀法律：國內法碩、港校 JD、英國轉換課、澳洲 JD 與法考條件。"],
      ["平價留學","/zh/services/affordable-study-abroad/","低學費課程、政府獎學金、研究資助與帶薪培訓。"],
      ["免費大學","/zh/services/free-tuition-universities/","國際生可申的免學費或全額資助大學：伯里亞、MIT 等八所全助名校、歐洲公立、政府獎學金。"],
      ["平價小國","/zh/services/affordable-small-country-masters/","留學案例：30 萬讀研，對比奧地利、西班牙、捷克公立碩士的學費、資金證明、打工與畢業留下。"],
      ["平價法碩","/zh/services/affordable-france-public-masters/","潤學案例：12–15 萬讀法國公立大學兩年制碩士，學費、簽證資金、住房補貼新規、求職居留到入籍條件。"],
      ["芬蘭留學","/zh/study-in-finland/","2027 本科與碩士申請、學費獎學金、語言學分及畢業居留條件。"],
      ["西班牙設計","/zh/services/spain-design-study/","室內設計：公立高等設計學院、室內高職、私立院校、專科學分認定與畢業居留。"],
      ["澳洲留學","/zh/services/australia-study/","16 所大學、預科文憑、DSE 入學、學生簽證與 485 畢業工簽。"],
      ["紐國留學","/zh/services/new-zealand-study/","中學、8 所大學、護理社工升學、語言短期項目與學生簽證。"],
      ["大馬留學","/zh/services/malaysia-study/","TAR UMT、UM、UTM、USM 課程比較、申請路徑與完整預算。"],
      ["公費留學","/zh/government-scholarships/","按目的地、學位與中國大陸、香港、台灣申請渠道查找。"],
      ["收費標準","/zh/application-fees/","同等服務參考價六折；免費代辦項目與第三方費用說明。"],
    ]],
    ["school-admissions","中小學",[
      ["私校聯盟","/zh/private-school-alliance/","學校、入學年齡、課程及住宿。"],
      ["紐國中學","/zh/services/new-zealand-schools/","62 所收國際生的公立、教會整合及私立中學目錄。"],
      ["公校聯盟","/zh/public-school-alliance/","八國公立教育；國際招生、選科、費用、收費諮詢與申請。"],
      ["平價私校","/zh/services/uk-affordable-private-school/","潤學案例：英國私校怎麼讀最省——避開倫敦、走讀住家或週寄宿、只讀高中兩年、問獎助學金。"],
      ["平價公校","/zh/services/uk-affordable-state-school/","潤學案例：家長拿工作或高潛人才簽證，孩子以受養人身份免學費讀英國公立學校。"],
      ["美國陪讀","/zh/services/us-k12-accompany/","帶孩子去美國讀中小學：家長讀書或工作、孩子家屬簽讀公校免學費；學生簽只限私校；逾期居留後果；回台銜接。"],
    ]],
    ["university-admissions","本科轉學",[
      ["高文升學","/zh/services/hong-kong-higher-diploma-degree/","香港高級文憑升學位：資助學額、THEi、SHAPE 合辦、英國插班。"],
      ["美國本科","/zh/services/us-undergraduate-application/","SAT 分數夠不夠、2027 交分政策、前三十名校中間 50%、提前輪與文書。"],
      ["韓國本科","/zh/services/korea-undergraduate-application/","TOPIK、免語言學部與預錄取，選校與申請材料。"],
      ["英國申請","/zh/services/uk-university-application/","英國本科、碩士申請：除 G5 外免代辦費，26 所大學學費、均分與雅思一覽。"],
      ["英國插班","/zh/services/uk-top-up/","讀英國本科大二或最後一年：3+1／2+2、專科、HND 升英國學士，按商科、會計、計算機比較。"],
      ["澳洲升本","/zh/services/australia-top-up/","內地本科轉澳洲、大專插讀學士：學分減免、前 100 院校學費與兩年預算。"],
      ["愛蘭升本","/zh/services/ireland-top-up/","愛爾蘭專升本：七級加讀一年拿八級榮譽學士，公立理大學費每年 €12,500 起，畢業可留 12 個月找工；免代辦費。"],
      ["泰國語校","/zh/services/thailand-language-school/","曼谷英語語校與學生簽證：語校 90 天一續、最長一年；讀大學學位可一年一延。"],
      ["西語語校","/zh/services/spain-language-school/","西班牙語校長期學生簽證：台北送件、每週約 20 小時面授、語言課只能延期一次。"],
      ["日本語校","/zh/services/japan-language-school/","日本語言學校：認可語校、入學時期、N5 門檻、各校學費，語校後升大學或專門學校。"],
      ["日本專門","/zh/services/japan-senmon/","日本專門學校：日語 N2 或語校一年，影視、動畫遊戲、時尚、料理、IT、酒店 27 所東京大阪學校學費。"],
      ["專科出國","/zh/services/diploma-to-degree-abroad/","專科在讀或畢業：英國 Top-up、韓國插班、澳洲學分減免，打工上限與畢業簽證。"],
      ["高中升本","/zh/services/high-school-to-degree/","高中畢業拿大專或本科：成考、自考、國家開放大學，OTHM 銜接英國 Top-up。"],
      ["韓國插班","/zh/services/korea-transfer-application/","可插年級、學士編入、學分轉換、TOPIK 與語學堂銜接，比較插班與讀碩。"],
      ["大學申請","/zh/services/university-application-advisory/","選校、材料規劃、申請進度與院校溝通。"],
      ["UCL本科","/zh/services/ucl-undergraduate/","UCL 51 個本科專業的發錄取比例、分數線、雅思與學費對照。"],
      ["入學面試","/zh/services/university-interview-coaching/","Kira 限時錄影、書面補充申請、經歷整理及模擬回饋。"],
      ["獸醫面試","/zh/services/vet-school-interview/","英國獸醫學院 MMI 題庫、全真模擬與書面回饋。"],
      ["申請流程","/zh/study-planning/#apply","查看申請材料、提交方式及錄取後安排。"],
      ["美國轉學","/zh/services/us-transfer/","境外轉入或境內轉校：60 學分門檻、申請系統、截止、文書與 I-20。"],
      ["國際轉學","/zh/services/international-transfer/","按國家及地區查閱轉學途徑、學分認定與官方入口。"],
      ["轉學書審","/zh/services/taiwan-transfer-exam-portfolio/","台灣寒轉、暑轉書審：自傳、轉學動機、讀書計畫與軍校生注意事項。"],
      ["澳洲轉校","/zh/services/australia-transfer-release-support/","學籍時間線、轉專業理由，原校釋放與新校入學跟進。"],
      ["轉專業","/zh/services/change-of-major/","校內轉科、先修課、學分抵免與修業安排；初步諮詢免費。"],
      ["學分抵免","/insights/credit-alliance/","學分抵免、轉學插班、課程對照、RPL 與修業預算。"],
      ["Asso升學","/zh/asso-hd-university-progression/","8 間資助大學及 6 間自資大學高年級、海外銜接與 2027 截止日期。"],
      ["HND銜接","/zh/services/btec-hnd-progression/","BTEC HND 升讀英國 top-up、港澳台及內地學位路線。"],
      ["MBA留學","/zh/services/mba-programmes/","英美歐亞 MBA 學費、學制、獎學金及畢業簽證比較。"],
      ["DSE升學","/zh/services/hk-dse-pathways/","文憑試計分、3322 門檻、溫書分配，英國澳洲收文憑試分數。"],
      ["BTEC升港","/zh/services/btec-hong-kong-universities/","BTEC 三級文憑、HND 在香港各大學的接受度與入讀年級。"],
      ["轉讀港校","/zh/services/hong-kong-university-transfer/","海外大學在讀轉港大、中大、科大：非本地生入讀年級、成績及學費。"],
      ["音樂碩士","/zh/services/music-masters-hk-sg/","香港及新加坡音樂碩士：學費、截止日、試奏與英文要求。"],
      ["日本本科","/zh/services/japan-undergraduate-application/","EJU、校內考、國立學費與 JASSO 獎學金。"],
      ["英授目錄","/zh/services/japan-sgu-planning/","日本本科與碩博英語授課學位資料。"],
      ["日本SGU","/zh/services/japan-sgu/","本科與修士申請、英文文書、研究計畫與面試準備。"]
    ]],
    ["graduate-admissions","碩博申請",[
      ["博士申請","/zh/services/phd-application-coaching/","研究方向、導師與資助、研究計劃及面試。"],
      ["歐洲讀博","/zh/services/europe-phd/","歐洲 31 國 145 所大學博士：英國全獎、荷蘭北歐受僱、德國免學費、法意西獎學金，按國家分組。"],
      ["德國漢學博士","/zh/services/germany-sinology-phd/","研究秦漢簡牘、明清禁書，還是近代報刊？從你讀過的材料找德國漢學導師，查清指導意願、論文語言和資助來源。"],
      ["受薪博士","/zh/services/europe-funded-phd/","歐洲 13 個全英語受薪博士：ISTA、EMBL、EPFL、荷蘭、挪威等，按國家分組。"],
      ["日本IT","/zh/services/japan-it/","計算機專業去日本：東大京大修士、英語項目、院試、新卒就活與工作簽證。"],
      ["日本讀研","/zh/services/japan-graduate-application/","修士與研究生路線、研究科與導師、研究計畫及出願準備。"],
      ["日本社會學","/zh/services/japan-ai-sociology/","想研究人為什麼向 AI 說心事？從日本四位教師的研究，比較問卷、媒體分析與心理實驗，再查修士考試和指導資格。"],
      ["美研申請","/zh/services/us-masters-application/","美國授課碩士：第二輪截止、雅思 7.0／7.5 門檻、12 所名校英語要求。"],
      ["美國合作","/zh/services/us-partner-schools/","美國簽約院校免代辦費：本特利大學本科及碩士學費、截止與語言要求，持續更新。"],
      ["港碩申請","/zh/services/hong-kong-taught-masters/","港大、中大、科大、理大、城大授課碩士截止輪次、面試通知與 IANG。"],
      ["愛爾蘭碩士","/zh/services/ireland-masters/","聖三一、都柏林大學等八校授課碩士：學費、中國學生均分、雅思與畢業留愛。"],
      ["韓國設計","/zh/services/korea-art-design-study/","弘益、國民、首爾大等 16 所設計藝術院校：TOPIK、作品集、本科插班碩士。"],
      ["韓國藝管","/zh/services/korea-arts-management/","文化藝術經營碩士：25 所大學逐校列明學費、韓語、上課時間，附慶熙中央對比。"],
      ["韓國聲樂","/zh/services/korea-vocal-music/","首爾大學、延世、梨花、韓藝綜等 13 所聲樂院校：實技曲目、韓語門檻與學費。"],
      ["音樂劇","/zh/services/korea-musical-theatre/","韓國音樂劇演員路線：韓藝綜、西京、首爾藝大、檀國等外國人招生、韓語門檻、實技與補習班簽證。"],
      ["韓國碩士","/zh/services/korea-masters-application/","選校、入學要求、學費與獎學金；合作院校免費代辦。"],
      ["中東碩士","/zh/services/middle-east-masters/","沙特、阿聯、卡塔爾、埃及、約旦、摩洛哥碩士：全額獎學金、阿語碩士、學費與要求。"],
      ["香港研博","/zh/services/hong-kong-research-degree-application/","MPhil、PhD、研究計劃、導師與 PGS 資助。"],
      ["傳播研所","/zh/services/taiwan-communication-graduate-exam/","台灣傳播研究所考科拆解、時事申論練習與資料審查準備。"],
      ["商管研所","/zh/services/taiwan-business-graduate-exam/","台灣 116 學年度商管跨考：7 校 10 組，查考科、書審、面試與補修。"],
      ["藝史院校","/zh/services/art-history-masters-schools/","藝術史與視覺文化碩士院校集錦：英國、北美、歐洲、港新台、澳紐 93 個項目。"],
      ["荷蘭音樂","/zh/services/netherlands-conservatories/","荷蘭音樂學院申請：阿姆斯特丹音樂學院、海牙皇家等 5 所，錄影預選、試音與學費。"],
      ["史博院校","/zh/services/history-phd-schools/","全球與帝國史、思想史博士院校集錦：英國、北美、歐洲、亞太 47 個項目。"],
      ["藝史轉史","/zh/services/oxford-art-history-phd/","牛津藝術史碩士轉歷史博士：碩士兩條路、博士門檻、補歷史底與時間線。"],
      ["跨科碩士","/zh/services/cross-discipline-masters/","文科、藝術、傳媒本科跨專業讀碩士：文泛商、文泛科與半跨路線比較。"],
      ["醫生轉行","/zh/services/doctor-career-change/","醫學背景轉行讀碩士：公共衛生、健康數據、轉碼、管理，英國香港院校。"],
      ["藝術碩士","/zh/services/art-masters-uk-hk/","英國 vs 港澳藝術碩士：皇家藝術學院、中央聖馬丁、斯萊德、港中大、澳大學費與要求。"],
      ["影視碩士","/zh/services/film-directing-masters/","編導、電影導演碩士：英美港韓日澳歐 27 個項目與國內讀研比較。"],
      ["航運碩士","/zh/services/hong-kong-maritime-logistics-masters/","海事航運本科讀港碩：理大航運物流（含獎學金班）、供應鏈與海商法選校。"]
    ]],
    ["subject-admissions","專業升學",[
      ["加美比較","/zh/services/canada-us-study-work-compare/","加拿大倒讀幼教、航修 vs 美國州大抽 H-1B：工簽、執照與移民比較。"],
      ["日本介護","/zh/services/japan-care-study/","介護學校、法人支援、修學貸款及畢業在留條件。"],
      ["隱藏錄取法則","/zh/services/uk-admissions-rules/","2027 英國醫療與跨行業升學：科目、EPQ、預科、轉專業與作品集條件。"],
      ["波蘭獸醫","/zh/subject-planning/poland-veterinary-sggw/","華沙生命科學大學5.5年課程、學費、申請與英歐註冊要求。"],
      ["護理升學","/zh/nursing/","護理升學、護士註冊、求職與移民；澳洲專頁及服務費用。"],
      ["護理院校","/zh/nursing/courses/","按 AQF 學歷級別及州份查閱澳洲護理課程。"],
      ["神學宗教","/zh/services/theology-religious-studies/","拉丁文入門、牛津網上神學課，英國、魯汶、港台與北美神學及宗教研究課程。"],
      ["台灣碩士","/zh/services/taiwan-masters/","外國生、港澳生、僑生到台灣讀碩士：北中南 16 所學費與申請時程。"],
      ["傳播碩士","/zh/services/taiwan-communication-masters/","台灣傳播碩士外國學生申請：9 所學費、台灣獎學金與 TOCFL 門檻。"],
      ["英國藥學","/zh/services/uk-pharmacy-mpharm/","英國藥學碩士：14 所藥學院學費、GCSE、雅思、個人陳述與多站面試。"],
      ["特教留學","/zh/services/special-education-masters/","特殊教育碩士：英港澳美新 16 個課程，學費、雅思與跨專業申請。"],
      ["社工升學","/zh/subject-planning/social-work/","按國家查閱社工升學、院校課程、專業資格、薪資及居留。"],
      ["法國高商","/zh/services/france-business-schools/","IÉSEG、NEOMA、emlyon、EDHEC、SKEMA；選校、GMAT 與申請規劃。"],
      ["香水院校","/zh/services/france-perfume-schools/","法國香水、香妝、奢侈品營銷課程 26 個：格拉斯、尼斯、巴黎、凡爾賽，附學費與入學要求。"],
      ["設計申請","/zh/services/design-application-coaching/","選校、作品集、語言與文件的申請計畫。"],
      ["科學插畫","/zh/services/scientific-illustration/","設計＋生物：醫學插畫、科學插畫本科直讀與美加英荷碩士學費、要求與作品集。"],
      ["動畫作品","/zh/services/animation-portfolio-support/","動畫升學初評、作品規劃、導師匹配與面談準備。"],
      ["德國雙元","/zh/services/germany-ausbildung/","職業培訓、德語、申請材料及中介合約查核。"],
      ["動物護理","/zh/services/germany-animal-care-ausbildung/","德國動物護理員雙元制：動物園、收容寄養、實驗臨床三方向，培訓位與簽證。"],
      ["哥廷雙元","/zh/services/germany-dual-goettingen/","哥廷根一帶 2027 年職業培訓與雙元本科名額、津貼及簽證要求。"]
    ]],
    ["application-documents","申請文書",[
      ["個人陳述","/zh/services/personal-statement-support/","素材整理、初稿回饋、結構與英文表達。"],
      ["跨申數據","/zh/services/europe-data-conversion/","社科本科轉數據：德國社會數據碩士與愛爾蘭轉換課程逐校對照。"],
      ["諮商研所","/zh/services/taiwan-counselling-graduate-exam/","台灣諮商心理研究所考試：北護生諮系考科、考古題與準備方法。"],
      ["全面申訴","/zh/services/admissions-appeal/","免語言、拒信、條件、押金、簽證覆核及掛科申訴：逐條對照官網原文。"],
      ["合辦免語","/zh/services/joint-programme-english-waiver/","中外合作、雙學位、海外校區畢業申英碩能否免雅思：17 所英國大學官網條文逐校對照。"],
      ["SOP修改","/zh/services/uk-sop-editing/","申請動機、經歷證據、課程契合度與文章架構。"],
      ["美碩定校","/zh/services/us-masters-school-selection/","美國商業分析、市場營銷碩士：衝刺、主申、保底梯度，語言門檻與時間節點。"],
      ["美碩推薦","/zh/services/us-masters-recommendation-letters/","美國文科碩士推薦信要求、選交項目、推薦人與網申提交。"],
      ["推薦信","/zh/services/recommendation-letters/","按推薦人口吻起草，一頁約四五百字；推薦人審閱同意後簽名或自行提交，港碩、英碩、美碩要求。"],
      ["學信報告","/zh/services/chsi-report-guide/","港碩、港本材料：學籍、學歷、學位與成績驗證辦理指南。"],
      ["學歷認證","/zh/services/credential-evaluation-document-coordination/","WES 等學歷評估文件、原校重送與收件跟進。"],
      ["課程描述","/zh/services/course-description/","中英雙語課綱、課程描述、各國要求、學分對照及逐科報價。"]
    ]],
    ["study-exchange","短期遊學",[
      ["語校聯盟","/zh/language-school-alliance/","17 國語校、課程與費用、政府簽證入口及免費代辦。"],
      ["寒暑校","/zh/summer-school-alliance/","按國家比較暑校、遊學及假期短期項目。"],
      ["簡報競賽","/zh/services/presentation-engineering-contests/","大學生寒假：英文演講會、全國英語簡報比賽、土木抗震盃與一月工程冬校。"],
      ["研學評估","/zh/services/study-tour-programme-review/","名校參訪、寒暑校及第三方研學的課程、主辦、費用與退款資料比較。"],
      ["藝術駐村","/zh/services/art-study-residency/","14國藝術短課、自費及徵選駐村；按國家查看資格、費用與申請安排。"],
      ["美國訪學","/zh/services/us-visiting-student/","沒有交換名額也可自費赴美讀一學期至一年：15 校學費、均分與申碩選課。"],
      ["歐洲交換","/zh/services/europe-exchange-support/","交換選校、選課、學分、均分與升碩銜接。"],
      ["韓國交換","/zh/services/korea-exchange-support/","韓國交換選校、課程語言、學分與行前準備。"],
      ["台灣交換","/zh/services/taiwan-exchange-support/","陸港澳學生赴台交換研修：11 校比較、入臺許可、學分與費用。"],
      ["美高交換","/zh/us-high-school-exchange-support/","交換項目、申請條件及文件準備。"],
      ["訪問學者","/zh/services/visiting-scholar-support/","項目與導師、研究計劃、訪問邀請及醫學觀摩申請支援。"]
    ]]
  ]],
  ["visa","簽證交流","簽證文件、工作與居留。",[
    ["visa-applications","簽證居留",[
      ["簽證申請","/zh/services/visa-application-support/","文件清單、準備時間表、進度與行前資料。"],
      ["移民聯盟","/zh/immigration-alliance/","各國工作與居留政策、歐洲36國專頁及外部資料索引。"],
      ["潤學合集","/zh/services/runxue/","職業培訓、技工移民、平價留學、語言助教、打工度假、人才簽證、學歷轉身：按背景找出國路線。"],
      ["美國簽證","/zh/services/us-visa-support/","DS-160 資料核對、文件整理、預約流程與面試準備。"],
      ["英國學簽","/zh/services/uk-student-visa/","CAS 核對、資金證明 28 天、TB 檢測、網申填表及遞簽陪跑。"],
      ["越南簽證","/zh/services/vietnam-visa/","需求確認、文件檢查、申請協調與進度跟進。"],
      ["澳洲旅簽","/zh/services/australia-visitor-visa/","600 訪客簽證：在職收入、資金、行程與回國約束材料整理。"],
      ["澳洲陪讀","/zh/services/australia-family-study/","澳洲低齡留學、590陪讀、父母工簽及全家移居路線。"],
      ["英國申根","/zh/services/uk-schengen-visa/","在英國辦法國等申根簽證：材料清單、機票訂位、€90 簽證費。"],
      ["學簽資金","/zh/services/australia-student-visa-funds/","學生簽證 500：資金金額、親屬出資、存款流水與證明材料。"],
      ["日本留學 COE 代理申請逾期","/zh/services/japan-coe/","留學 COE 代理申請錯過校內期限，如何補交、確認送件批次及聯絡學校。附日文信和電話範例。"],
      ["日本簽證","/zh/services/japan-visa/","在日更新、變更、家屬、經管、永住歸化；申請取次行政書士與 2026 新規費。"],
      ["轉技人國","/zh/services/japan-gijinkoku-change/","日本留學轉技人國：審查天數、特例期間、文件與手數料。"],
      ["求職簽證","/zh/services/graduate-job-search-visas/","英國 HPI、荷蘭求職年與日本 J-Find：學歷資格、期限及申請準備。"],
      ["獅城工簽","/zh/services/singapore-work-pass-support/","EP、S Pass、雇主條件、薪資門檻及申請流程。"],
      ["第二護照","/zh/services/caribbean-citizenship/","安提瓜和巴布達、多米尼克、格林納達官方方案與申請協調。"]
    ]],
    ["work-exchange","短期工作",[
      ["打工度假","/zh/work-travel-alliance/","按地區查閱各國打工度假、青年流動、暑期工作交流及行前服務。"],
      ["季節工","/zh/services/uk-seasonal-worker/","六家獲批營運商、招募地區、官方申請及聯絡方式。"],
      ["紅白紅卡","/zh/services/austria-red-white-red-card/","奧地利打分制工作居留：緊缺職業、薪資門檻、家屬團聚與 5 年永居。"],
      ["中文碩士","/zh/services/chinese-major-masters/","漢語言文學留學上集・本專業與漢學研究。"],
      ["跨科碩士","/zh/services/chinese-major-conversion/","漢語言文學留學下集・跨專業申請。"],
      ["中文出路","/zh/services/chinese-major-abroad/","中文系出國：海外教中文崗位、國際中文教師證書、語言翻譯碩士與第二外語選擇。"],
      ["澳洲醫護擔保移民","/zh/services/australia-healthcare-sponsorship/","澳洲護士、護理員及專職醫療 482 擔保、ACILA、考牌評估、186 永居與 Medicare。"],
      ["澳洲幼教","/zh/services/australia-early-childhood/","幼教老師及托育員：ACECQA 評估、482／186 擔保、維州 190、加薪與入行獎勵。"],
      ["香港專線","/zh/services/australia-hong-kong-stream/","港人澳洲 189／191 香港專線永居、485／482 五年簽及核對註冊移民代理。"],
      ["澳紐教師","/zh/services/australia-nz-teaching/","澳洲、新西蘭中學教師碩士、LANTITE、AITSL 英語及新西蘭直接永居。"],
      ["紐國工簽","/zh/services/new-zealand-aewv/","紐西蘭認證雇主工作簽證：技能等級、英語要求、可做工作、居留年限與家屬。"],
      ["美國SWT","/zh/us-swt-work-travel-support/","資格、主辦機構、職位、成本、簽證面談與行前準備。"],
      ["營地工作","/zh/services/us-camp-work/","美國營地帶隊與後勤、機構、費用及申請準備。"],
      ["比利時打工度假","/zh/services/belgium-working-holiday/","比利時打工度假：台灣 200 名額、打工進修各 6 個月、三區找工渠道。"],
      ["互惠生","/zh/services/au-pair-support/","選國、申請材料、家庭面試與行前準備；按國家核對機構與費用。"],
      ["打工換宿","/zh/services/work-exchange-support/","換宿與雪季短工、履歷聯絡信、食宿條件及行前準備。"]
    ]]
  ]],
  ["learning","課程求職","課程輔導、職業資格、實習及海外求職。",[
    ["tuition","學術輔導",[
      ["AI率輔導","/zh/services/ai-writing-integrity/","Turnitin AI 偵測、Grammarly 使用界線、保留寫作證據及真人改稿輔導。"],
      ["掛科申訴","/zh/services/academic-appeal-support/","校規與期限、申訴材料、事實陳述及學籍通知支援。"],
      ["高三英語家教備課","/zh/services/gaokao-english/","用一段課文教學生找主語和謂語。附高三英語家教 60 分鐘教案、錯題分析、短文練習和答案。"],
      ["學科輔導","/zh/academic-tutoring/","A-Level、IB、AP、BTEC、預科及大學課程雙語輔導；寫作、商科、研究方法，先評估後報價。"],
      ["課程教學","/zh/teaching/","按課程體系與學習需要查閱教學服務。"],
      ["攝影選科","/zh/services/a-level-photography-uk-degrees/","保留 A-level 攝影：五大洲名校與藝術院校的藝術、設計、傳媒、影視本科要求與選科組合。"],
      ["AL評估","/zh/services/a-level-predicted-grade-assessment/","預估成績材料、學習證據與自修考生支援。"],
      ["商業英語","/zh/services/business-english-study-support/","每週學習計劃、商業寫作與簡報練習。"],
      ["德語課程","/zh/services/german-course/","AI 語音分級練習，中文講解與德語對話。"],
      ["內地考研","/zh/services/mainland-kaoyan/","擇校選專業、跨考資格、初試準備、複試材料與調劑。"],
      ["雅思課程","/zh/services/ielts-coaching/","程度評估、聽說讀寫練習、寫作批改及口語模擬；先報價，後上課。"],
      ["多益課程","/zh/services/toeic-coaching/","多益聽力閱讀衝分：免費摸底、每日定時陪練、錯題複盤；先摸底，後報價。"],
      ["TOPIK報考","/zh/services/topik-registration/","香港考評局 TOPIK 機考報名、2027 日程、備考方法；可協助報名或代報名。"],
      ["法語輔導","/zh/services/french-tutoring/","DELF、DALF、TCF、TEF 備考，文法、口說、寫作一對一；先評估，後報價。"],
      ["GMAT課程","/zh/services/gmat-coaching/","分科診斷、CR 推理、Data Insights 題型及模考複盤；先報價，後上課。"],
      ["PTE課程","/zh/services/pte-coaching/","計分模考、口語寫作訓練、澳洲簽證分數及悉尼考場；網上一對一，先報價。"],
      ["SSCI督導","/zh/services/ssci-academic-supervision/","研究選題、期刊選擇、論文修改與投稿返修。"]
    ]],
    ["qualifications","職業資格",[
      ["OTHM課程","/zh/othm-qualifications/","資格課程、中心資料與升學資訊。"],
      ["ECFVG","/zh/vocational-training/ecfvg/","BCSE、CPE 備考規劃與北美獸醫實習申請。"],
      ["PAVE","/zh/vocational-training/pave/","QSE 備考、ECE 臨床輪轉及申請準備。"],
      ["測量資格","/zh/vocational-training/hk-surveyor/","HKIS 組別、RICS 路線與認可土地測量師；學位認證核對。"],
      ["資歷認可","/zh/services/qualification-recognition/","出國工作要不要認可、職業資格與工作證明準備、評估遞交及補資歷規劃。"]
    ]],
    ["internships","實習培訓",[
      ["實習申請","/zh/services/internship-coaching/","實習方向、申請面試、在崗復盤與成果整理。"],
      ["港碩實習","/zh/services/hong-kong-internship/","非本地生兼職豁免、課程實習、暑期工、不卡粵語崗位與畢業留港。"],
      ["新傳實習","/zh/services/media-remote-internship/","新聞與傳播類遠程實踐；項目費 £150，任務及時數報名前確認。"],
      ["農業實習","/zh/services/europe-agriculture-internship/","丹麥、德國接收渠道、農場案例、薪酬食宿與申請支援。"],
      ["政府交流","/zh/services/uk-government-authorised-exchange/","UKVI 31 項認可計劃：實習、研究、專業培訓、擔保機構與申請步驟。"],
      ["藝文實習","/zh/services/museum-gallery-internship/","博物館、美術館、畫廊、拍賣行實習和義工導賞：香港為主，附待遇、資格與截止日。"],
      ["日本實習","/zh/services/japan-internship/","台灣大學生暑期赴日實習：特定活動、打工度假、2027 年 7–8 月項目與截止日。"],
      ["日本打工","/zh/services/japan-working-holiday/","日本打工度假：台灣 18–30 歲、每年一萬名額、一生兩次；兩人同行可找度假村、雪場、溫泉旅館工作。"],
      ["獅城實習","/zh/services/singapore-internship-support/","TEP 資格、履歷面試、雇主條件與行前預算。"],
      ["美國ITP","/zh/services/usa-itp-support/","J-1 Intern、Trainee 資格、培訓安排、申請準備與費用。"]
    ]],
    ["careers","海外求職",[
      ["國際項目","/zh/services/international-application-support/","CV、PS、資格認證資料、填表及申請跟進；人民幣 ¥2,800 起。"],
      ["求職輔導","/zh/services/english-cv-interview-support/","英文CV、面試準備，及留學轉職、英國工簽、澳洲482等出海路徑；先報價，後付款。"],
      ["台中轉職","/zh/services/taichung-career-change/","澳洲工地經驗回台怎麼用？比較台中駐廠、監造、組裝等六個職缺的條件、出勤與通勤。"],
      ["研究助理","/zh/services/research-assistant-interview/","本科生研究助理面試：找機會、套磁郵件、讀論文準備、常見問題與反問老師。"],
      ["日本暑研","/zh/services/japan-summer-research/","40 個暑期研究項目：東大、京大、慶應、遺傳所、理研、沖繩及歐洲同類，逐項列截止日、資助與報名費。"],
      ["韓國研究實習","/zh/services/korea-lab-internship/","韓國理工實驗室實習：教授叫先實習怎樣回，8 個官方項目的津貼與日期、研究簽證、英文回信範例。"],
      ["英國管培","/zh/services/uk-graduate-schemes/","英國畢業生計劃：招人標準、網申測評、評估中心與工簽擔保。"],
      ["澳洲求職","/zh/australia-job-search-coaching/","求職方向、履歷、面試與入職準備。"],
      ["日本就業","/zh/services/japan-employment-preparation/","特定技能方向、日語、考試、預算與面試。"],
      ["美國OPT","/zh/services/us-opt-job-search-support/","OPT、STEM OPT、申請表與雇主英文溝通。"],
      ["美國CPT","/zh/services/us-cpt-internship/","F-1 課程實習：資格、流程、暑假全職、對 OPT 的影響與 2026 收緊。"],
      ["設計求職","/zh/services/london-design-jobs/","倫敦設計求職網站、展會人脈、求職做法與畢業工簽、技術工簽要點。"],
      ["法國留學","/zh/france-study-work-settlement-support/","法國留學、學徒制、申請資格、薪資與求職準備。"]
    ]]
  ]],
  ["living","海外生活","住宿、家校聯絡、旅行及房產管理。",[
    ["family-support","住宿監護",[
      ["寄宿家庭","/zh/services/homestay/","歐洲、澳紐、北美與亞洲；地區服務、合作進度及住宿詢問。"],
      ["英愛寄宿","/zh/services/uk-ireland-homestay/","2027城市與餐食參考價、未成年住宿及供應商詢價。"],
      ["緊急協調","/services/station-dispatch-emergency-coordination/","住宿、接送、文件與跨時區聯絡，向家長更新進度。"],
      ["英國租房","/zh/services/uk-rental-support/","留學生房源比較、租約資料、退租溝通與押金證據整理。"],
      ["香港監護","/zh/services/hong-kong-minor-guardianship-homestay/","校方要求、住宿比較、照顧責任與家校聯絡。"],
      ["學術監護","/services/academic-guardianship-family-office/","學業進度、學校溝通、家長報告與升學規劃。"],
      ["英國報稅協助","/zh/services/uk-tax-support/","收入文件、中英翻譯與會計師溝通；正式服務按工作量報價。"],
      ["房產管理","/zh/cross-border-property-management/","收樓、租務、維修、當地供應商與業主報告。"]
    ]],
    ["travel","旅行親子",[
      ["旅遊規劃","/zh/services/travel-planning/","親子、K-Pop、藝文、美食、自然等十二類旅行；每日行程與交通住宿規劃。"],
      ["旅行服務","/zh/services/travel-services/","英國自由行、藝文慢旅行、交通住宿比較與預訂協助。"],
      ["首爾親子","/zh/services/seoul-family-kpop-experience/","舞蹈、妝髮與拍攝比較；兒童年齡、家長陪同及預訂協助。"]
    ]]
  ]],
  ["publishing","翻譯出版","文件驗證、出版製作及跨境商務支援。",[
    ["language-documents","翻譯文件",[
      ["中英翻譯","/zh/services/language-context-studio/","中英翻譯、雙語編修與重要文件表達。"],
      ["文件驗證","mailto:office@overseasuk.com?subject=海外文件驗證與代辦諮詢","出生、單身、婚姻及學歷證明；公證、海牙認證（Apostille）、領事驗證與翻譯安排，協調當地授權送件及寄送。按文件簽發地、使用地與期限確認流程及報價；政府、翻譯、當地代辦及快遞費另列。"],
      ["商務保密","/zh/services/language-context-studio/#business-confidentiality","電郵草擬、詢價與對外聯絡；確認後發送，只披露必要資訊。"],
      ["合規文件","/services/compliance-file-audit-copy/","文件索引、證據包與審核副本整理。"]
    ]],
    ["editorial","出版研究",[
      ["出版編輯","/services/publishing-editorial-production/","編輯、雙語排版、ISBN 與數字出版準備。"],
      ["政策簡報","/services/research-policy-briefing/","案頭研究、政策資料、市場筆記與雙語簡報。"],
      ["作品網站","/zh/services/portfolio-website-support/","作品分類、中英專案介紹、網站製作與更新交接；OTC 免費代辦。"]
    ]],
    ["business","跨境商務",[
      ["國際採購","/zh/services/international-sourcing/","供應商搜尋、報價比較、採購跟進與海外客戶開發；按項目報價。"],
      ["日本開拓","/zh/services/japan-market-entry/","醫療器械准入分類、醫療展會、經銷商與醫院名錄整理及開發對接；按項目報價。"],
      ["日本公司","/zh/services/japan-company-support/","本店遷址、設立與變更登記、經營管理簽證新規；對接合作司法書士、行政書士。"],
      ["生意轉讓","/zh/services/business-transfer/","店舖、企業與資產轉讓；資料整理、買家搜尋、看店及交接協調。"],
      ["AI自動化","/zh/services/ai-workflow-automation/","文件辨識與知識庫、數據報表、影像識別及 AI Agent；需求整理、技術對接與交付協調。"],
      ["AI小舖","/zh/services/ai-tool-shop/","ChatGPT、Claude 方案選擇、訂閱操作協助、實用教學與個別輔導。"]
    ]]
  ]],
  ["partners","機構合作","院校合作、教育活動及機構支援。",[
    ["education-partnerships","教育活動",[
      ["機構合作","/zh/education-partners/","院校合作、項目對接與服務範圍洽談。"],
      ["教育展","/services/education-fairs-institutional-delegations/","活動規劃、參展協調、宣傳與會後跟進。"],
      ["學術會議","/services/academic-conferences-roundtables/","主題、講者、會議材料、成果與會後出版。"]
    ]],
    ["institutional-support","機構培訓",[
      ["政府資助","/zh/services/grant-funding/","企業創新、科研及人才培訓資助官方入口與需求初評。"],
      ["市場進入","/services/institutional-market-entry/","市場定位、合作方梳理與服務資料準備。"],
      ["機構認證","/services/education-institution-accreditation-support/","認證準備、政策文件、師資資源與質量保障資料。"],
      ["高管培訓","/services/executive-education-training/","定制工作坊、雙語培訓與學習材料。"],
      ["測評工具","/services/digital-learning-assessment-tools/","學習應用、題庫、分級工具與雙語練習系統。"]
    ]]
  ]]
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
function link(url){return url.startsWith('/services/')?'https://translate.google.com/translate?sl=auto&tl=zh-TW&u='+encodeURIComponent('https://overseasuk.com'+url):url;}
const renderRows=rows=>`<div class="desk-rows">${rows.map(([name,url,detail])=>`<a class="desk-row" href="${esc(link(url))}"><strong>${name}${url.startsWith('/services/')?'<small>中文自動翻譯</small>':''}</strong><span>${detail}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>`;
module.exports=function(category){
const selected = groups.find(([id]) => id === category);
const categoryPath = id => `/zh/services/categories/${id}/`;
const css=`<style>

.desk-overview .desk-section{border-top:0}.desk-overview .desk-jump{border-bottom:0}.desk-overview .services-hero .desk-hero-buttons{padding:0;margin:10px 0 0;gap:7px}.desk-overview .services-hero .desk-hero-buttons a{font-size:12px!important;line-height:1.3!important;padding:4px 9px!important;min-height:24px!important;border:3px solid transparent;border-radius:3px;background:#ffdc4a;color:#17374b;font-weight:700}.desk-overview .services-hero .desk-hero-buttons a:nth-child(even){background:#fff}.desk-overview .services-hero .desk-hero-buttons a:hover{filter:brightness(.95)}.desk-overview .desk-hero-buttons{display:flex;flex-wrap:wrap;gap:5px;padding-top:8px;padding-bottom:0}.desk-overview .desk-hero-buttons a{display:inline-flex;align-items:center;min-height:24px;box-sizing:border-box;padding:3px 8px;border:1px solid #c9b985;border-radius:3px;background:#fffaf0;color:#17374b;font-size:12px;line-height:1.35;text-decoration:none}.desk-overview .desk-hero-buttons a:hover{background:#f1e5c5}.desk-overview .desk-hero-buttons a:focus-visible{outline:2px solid #b7892c;outline-offset:2px}

.service-desk-page .service-hero-layout{align-items:start}.service-desk-page .service-hero-panel{align-self:start}.service-desk-page .service-hero-panel a{min-height:84px}
.desk-index{padding-top:12px;padding-bottom:28px}.desk-jump{display:flex;flex-wrap:wrap;gap:8px 22px;padding:12px 0 18px;border-bottom:1px solid #c8b89a}.desk-jump a{font-size:14px;font-weight:700;color:#19394d}
.desk-section{--accent:#b7892c;--soft:#fff7e6;margin:22px 0 0;scroll-margin-top:130px;border-top:3px solid var(--accent)}.desk-section:nth-of-type(4n+2){--accent:#3e5f90;--soft:#eef2fa}.desk-section:nth-of-type(4n+3){--accent:#3f7f78;--soft:#edf7f3}.desk-section:nth-of-type(4n+4){--accent:#b24c34;--soft:#fff3ed}
.desk-section-head{display:flex;align-items:baseline;gap:16px;padding:13px 16px;background:var(--soft)}.desk-section-head h2{font-size:21px;margin:0;color:#132f43}.desk-section-head b{color:var(--accent);font-size:12px;margin-right:12px}.desk-section-head p{font-size:13px;margin:0;color:#5d625f}.desk-rows{display:grid;grid-template-columns:1fr}.desk-row{display:grid;grid-template-columns:minmax(9em,28%) minmax(0,1fr) 14px;gap:10px;align-content:start;padding:10px 4px;border-bottom:1px solid #ded7cc;color:#19394d}.desk-row strong{font-size:15px;line-height:1.5}.desk-row span{font-size:13px;line-height:1.6;color:#56616a}.desk-row small{display:block;color:#8a6c32;font-size:10px;font-weight:400}.desk-row i{font-style:normal;color:var(--accent)}.desk-row:hover{background:var(--soft)}
.desk-note{border-top:1px solid #c8b89a;margin-top:24px;padding-top:16px;font-size:13px;color:#56616a}.desk-note p{margin:6px 0}.service-desk-page .service-review-strip{padding-bottom:6px}
@media(max-width:700px){.service-desk-page .service-hero-panel,.service-desk-page .service-review-strip{grid-template-columns:repeat(2,minmax(0,1fr))}.service-desk-page .service-hero-panel a{min-height:70px}.desk-section-head{display:block}.desk-section-head p{margin-top:6px}.desk-jump{gap:10px 18px}}
.desk-study-group{padding:10px 0 4px}.desk-study-group h3{margin:4px 0;font-size:16px;color:#19394d}
.service-desk-page .service-hero-panel a{min-height:52px}
.desk-jump{padding:10px 16px;gap:8px 18px}.desk-jump a{scroll-margin-top:130px;text-decoration:underline;text-underline-offset:3px}
.desk-study-group{padding:14px 16px 4px;scroll-margin-top:130px}.desk-study-group h3{padding-bottom:6px;border-bottom:1px solid #ded7cc}

@media(max-width:600px){.desk-section-head,.desk-jump,.desk-study-group{padding-inline:10px}.desk-row{grid-template-columns:minmax(0,1fr) 14px;gap:3px 8px}.desk-row span{grid-column:1;grid-row:2}.desk-row i{grid-column:2;grid-row:1}}

.desk-overview .services-hero h1{font-size:30px!important;line-height:1.25!important;margin:7px 0!important}
.desk-overview .desk-primary-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px}.desk-overview .desk-overview-card{padding:12px 14px;background:#eef2f5;scroll-margin-top:100px}.desk-overview .desk-overview-card:nth-child(2){background:#f4eee3}.desk-overview .desk-overview-card:nth-child(3){background:#eaf2ee}.desk-overview .desk-overview-card:nth-child(4){background:#f1edf4}.desk-overview .desk-index h2{font-size:17px!important;margin:0 0 5px!important;border:0!important;padding:0!important;color:#17374b}.desk-overview .desk-index h3{font-size:15px!important;margin:0 0 5px;color:#17374b}.desk-overview .desk-index p{font-size:12px!important;line-height:1.6;margin:4px 0 8px}.desk-overview .desk-index nav{display:flex;flex-wrap:wrap;gap:5px 16px}.desk-overview .desk-index nav a{font-size:12px;line-height:1.6;text-decoration:underline;text-underline-offset:3px}.desk-overview .desk-career,.desk-overview .desk-extra{margin-top:18px;padding:0;border:0;scroll-margin-top:100px}.desk-overview .desk-career{padding:12px 14px;background:#f3f0e7}.desk-overview .desk-extra-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:10px}.desk-overview .desk-extra-grid section{border:0;padding:0;margin:0}@media(max-width:650px){.desk-overview .desk-primary-grid,.desk-overview .desk-extra-grid{grid-template-columns:1fr}.desk-overview .services-hero h1{font-size:27px!important}}
</style>`;
const byId=id=>groups.find(g=>g[0]===id);
const overviewGroups=[
 ['study','留學・規劃','選國、選校、申請與轉學。',byId('study')[3]],
 ['visa','簽證・居留','簽證、移民與居留申請。',byId('visa')[3]],
 ['learning','課程・教學','語言、學科、考試與資格課程。',byId('learning')[3].filter(r=>['tuition','qualifications'].includes(r[0]))],
 ['living','生活・監護','住宿、監護與生活支援。',byId('living')[3]]
];
const overviewLinks=(id,rows)=>rows.map(([key,heading])=>`<a href="${categoryPath(id)}#${key}">${heading}</a>`).join('');
const overviewCard=([id,label,desc,rows])=>`<section class="desk-overview-card" id="${id}"><h2><a href="${categoryPath(id)}">${label}</a></h2><p>${desc}</p><nav aria-label="${label}">${overviewLinks(id,rows)}</nav></section>`;
const careerRows=byId('learning')[3].filter(r=>['internships','careers'].includes(r[0]));
const extras=[['publishing','翻譯・出版','翻譯、文件與出版製作。',byId('publishing')[3].filter(r=>r[0]!=='business')],['publishing','商務・支援','採購、商務對接與AI應用。',byId('publishing')[3].filter(r=>r[0]==='business')],['partners','機構・合作','院校合作、活動與機構支援。',byId('partners')[3]]];
const overview=`<div class="desk-primary-grid">${overviewGroups.map(overviewCard).join('')}</div><section class="desk-career" id="careers"><h2>求職・實習</h2><p>履歷、面試與實習申請。</p><nav aria-label="求職・實習">${overviewLinks('learning',careerRows)}<a href="/zh/services/international-application-support/">海外工作與國際項目專業陪跑</a></nav></section><section class="desk-extra" id="professional"><h2>專業・合作</h2><div class="desk-extra-grid">${extras.map(([id,label,desc,rows])=>`<section><h3>${label}</h3><p>${desc}</p><nav aria-label="${label}">${overviewLinks(id,rows)}</nav></section>`).join('')}</div></section>`;
const moreGroups=[{group:['careers','求職・實習','履歷、面試與實習申請。',careerRows],ids:['careers'],href:categoryPath('learning'),extra:[{label:'國際項目',href:'/zh/services/international-application-support/'},{label:'政府交流',href:'/zh/services/uk-government-authorised-exchange/'}]},...extras.map((g,i)=>({group:g,ids:[['professional','business','partners'][i]],href:categoryPath(g[0])}))];
const overviewButtons=[...overviewGroups.map(([id,label])=>[id,label]),['careers','求職・實習'],['professional','專業・合作']];
const title=selected?.[1] ?? '服務總台';
const body=css+`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
<div><div class="eyebrow">${selected?'OTC 服務':'OTC · 海外督導'}</div><h1>${title}</h1>${selected?`<p class="hero-sub">${selected[2]}</p>`:'<h2>八大類服務｜一站直達</h2>'}${selected?'<a class="btn btn-secondary" href="/zh/services/">返回服務總覽</a>':'<p class="hero-sub">留學、簽證、課程、生活、求職、翻譯、商務及機構合作；點右側類別跳到對應卡片，或直接查看全部服務。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a></div>'}</div>
${selected?`<nav class="service-hero-panel" aria-label="服務分類">${groups.map(([id,label])=>`<a href="${selected?categoryPath(id):'#'+id}"><strong>${label}</strong></a>`).join('')}</nav>`:''}
${!selected?'<aside class="service-hero-panel hf-compact" aria-label="服務分類"></aside>':''}
</div></div></section>
<main class="band desk-index">${selected?categoryDirectory(selected,link):overviewDirectory(overviewGroups,moreGroups,categoryPath)}</main>`;
return pageShell({title:title+'｜海外督導 OTC',path:selected?categoryPath(category):'/zh/services/',lang:'zh-Hant',locale:'zh',current:'services',bodyClass:selected?'service-desk-page':'service-desk-page desk-overview',description:selected?.[2] ?? '留學規劃、簽證居留、課程教學、生活監護；求職實習與專業合作。',image:selected?'':'/assets/social/service-desk-us-style-20261122.png?v=20261122-gold-red',imageWidth:1200,imageHeight:440,imageAlt:'服務總台｜海外督導・雙語世界',body}).replace(/[ \t]+$/gm,'').replace('>English</a>',selected?'>English</a>':'>English</a>');
};
module.exports.categories=groups.map(([id])=>id);

