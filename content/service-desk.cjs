const {pageShell}=require('../site');
const {categoryDirectory,overviewDirectory}=require('./hub-cards.cjs');
const {learningRows,careerRows,careers,jobs}=require('./career-navigation.cjs');
// Country links belong to a school type. Keep them in the detail dialog,
// so filtering the service index counts only the two school directories.
function schoolDirectory(label, root, summary, destinations, budget) {
  const countries = Object.entries(destinations).map(([country, slug]) =>
    `<a href="${root}${slug}/">${country}</a>`).join('');
  const more = `<p>按國家選校</p><nav class="school-destinations" aria-label="${label}選校地區">${countries}</nav>`;
  const keywords = [...Object.keys(destinations), '新西蘭', '紐國中學', '紐西蘭中學', budget].join(' ');
  return [label, root, summary, { more, keywords, action: '查看' + label.slice(0,2) + '目錄 →' }];
}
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
      schoolDirectory('公校聯盟', '/zh/public-school-alliance/', '查各國公立中小學的招生對象、入學要求、學費和申請方式。', {
        英國:'uk', 美國:'usa', 加拿大:'canada', 澳洲:'australia',
        紐西蘭:'new-zealand', 新加坡:'singapore', 德國:'germany', 芬蘭:'finland'
      }, '平價公校'),
      schoolDirectory('私校聯盟', '/zh/private-school-alliance/', '按入學年級和課程找私校，比較走讀與寄宿費用、獎助學金。', {
        英國:'united-kingdom', 美國:'united-states', 加拿大:'canada', 澳洲:'australia',
        紐西蘭:'new-zealand', 新加坡:'singapore', 馬來西亞:'malaysia', 泰國:'thailand',
        越南:'vietnam'
      }, '平價私校'),
    ]],
    ["university-admissions","本科轉學",[
      ["高文升學","/zh/services/hong-kong-higher-diploma-degree/","香港高級文憑升學位：資助學額、THEi、SHAPE 合辦、英國插班。"],
      ["美國本科","/zh/services/us-undergraduate-application/","SAT 分數夠不夠、2027 交分政策、前三十名校中間 50%、提前輪與文書。"],
      ["韓國本科","/zh/services/korea-undergraduate-application/","TOPIK、免語言學部與預錄取，選校與申請材料。"],
      ["英國申請","/zh/services/uk-university-application/","英國本科、碩士申請：除 G5 外免代辦費，26 所大學學費、均分與雅思一覽。"],
      ["英國插班","/zh/services/uk-top-up/","讀英國本科大二或最後一年：3+1／2+2、專科、HND 升英國學士，按商科、會計、計算機比較。"],
      ["工程升本","/zh/services/uk-engineering-top-up/","工科專科生一年讀完英國本科：電機、機械、土木、機電，逐校比學費和入學要求。"],
      ["澳洲升本","/zh/services/australia-top-up/","內地本科轉澳洲、大專插讀學士：學分減免、前 100 院校學費與兩年預算。"],
      ["愛蘭升本","/zh/services/ireland-top-up/","愛爾蘭專升本：七級加讀一年拿八級榮譽學士，公立理大學費每年 €12,500 起，畢業可留 12 個月找工；免代辦費。"],
      ["泰國語校","/zh/services/thailand-language-school/","曼谷英語語校與學生簽證：語校 90 天一續、最長一年；讀大學學位可一年一延。"],
      ["西語語校","/zh/services/spain-language-school/","西班牙語校長期學生簽證：台北送件、每週約 20 小時面授、語言課只能延期一次。"],
      ["英語求職","/zh/services/japan-english-jobs/","只會英語去日本工作：崗位、簽證與路線。"],
      ["日本語校","/zh/services/japan-language-school/","日本語言學校：認可語校、入學時期、N5 門檻、各校學費，語校後升大學或專門學校。"],
      ["日本專門","/zh/services/japan-senmon/","日本專門學校：日語 N2 或語校一年，影視、動畫遊戲、時尚、料理、IT、酒店 27 所東京大阪學校學費。"],
      ["專科出國","/zh/services/diploma-to-degree-abroad/","15 萬預算比較馬來西亞、韓國專升本及專升碩，另列英國 Top-up 和澳洲學分減免。"],
      ["高中升本","/zh/services/high-school-to-degree/","高中畢業拿大專或本科：成考、自考、國家開放大學，OTHM 銜接英國 Top-up。"],
      ["韓國插班","/zh/services/korea-transfer-application/","可插年級、學士編入、學分轉換、TOPIK 與語學堂銜接，比較插班與讀碩。"],
      ["大學申請","/zh/services/university-application-advisory/","選校、材料規劃、申請進度與院校溝通。"],
      ["UCL本科","/zh/services/ucl-undergraduate/","UCL 51 個本科專業的發錄取比例、分數線、雅思與學費對照。"],
      ["面試輔導","/zh/services/interview-coaching/","大學入學、獸醫學院、台灣研究所面試。"],
      ["入學面試","/zh/services/university-interview-coaching/","Kira 限時錄影、書面補充申請、經歷整理及模擬回饋。"],
      ["獸醫考面","/zh/services/vet-school-interview/","獸醫學前考與面試：英、愛、澳、紐、港 25 所。"],
      ["選課推薦","/zh/services/course-selection/","大學選課、莫納什經濟必修與專修。"],
      ["活動規劃","/zh/services/activity-planning/","心理認知與各專業科研、實習安排。"],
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
      ["插班大二","/zh/services/hk-ad-year-two/","香港副學士直入英國大學二年級：院校名單、GPA、英文要求。"],
      ["DSE升學","/zh/services/hk-dse-pathways/","文憑試計分、3322 門檻、溫書分配，英國澳洲收文憑試分數。"],
      ["BTEC升港","/zh/services/btec-hong-kong-universities/","BTEC 三級文憑、HND 在香港各大學的接受度與入讀年級。"],
      ["英國教師","/zh/services/uk-primary-teacher/","小學教育證書學費、合格教師資格、起薪與工作簽證。"],
      ["轉讀港校","/zh/services/hong-kong-university-transfer/","香港 17 所院校轉校：誰可以報、入讀年級、成績、截止日及學費。"],
      ["音樂碩士","/zh/services/music-masters-hk-sg/","香港及新加坡音樂碩士：學費、截止日、試奏與英文要求。"],
      ["日本本科","/zh/services/japan-undergraduate-application/","EJU、校內考、國立學費與 JASSO 獎學金。"],
      ["英授目錄","/zh/services/japan-sgu-planning/","日本本科與碩博英語授課學位資料。"],
      ["日本SGU","/zh/services/japan-sgu/","本科與修士申請、英文文書、研究計畫與面試準備。"]
    ]],
    ["graduate-admissions","碩博申請",[
      ["碩士延期","/zh/services/uk-masters-deferral/","英國授課型碩士錄取後延期入學：各校政策、押金、申請期限及獎學金。"],
      ["波蘭碩士","/zh/services/poland-masters/","波蘭公立英授商科與金融碩士：2026/27 學費、2027/28 申請及畢業出路。"],
      ["意大利碩士","/zh/services/italy-masters/","意大利公立英授兩年商科碩士：學費、2027/28 招生、助學金與畢業求職。"],
      ["英港碩士","/zh/services/uk-hk-masters-compare/","按傳媒、商科、教育、電腦與犯罪學比較英國及香港授課碩士，兼顧學費、入學門檻及畢業去向。"],
      ["國關語言","/zh/services/ir-linguistics-masters/","政治學、國際關係、應用語言學碩士的成績線、雅思要求與截止日。"],
      ["博士申請","/zh/services/phd-application-coaching/","研究方向、導師與資助、研究計劃及面試。"],
      ["歐洲讀博","/zh/services/europe-phd/","歐洲 31 國 145 所大學博士：英國全獎、荷蘭北歐受僱、德國免學費、法意西獎學金，按國家分組。"],
      ["漢學博士","/zh/services/germany-sinology-phd/","研究秦漢簡牘、明清禁書，還是近代報刊？從你讀過的材料找德國漢學導師，查清指導意願、論文語言和資助來源。"],
      ["受薪博士","/zh/services/europe-funded-phd/","歐盟瑪麗居里博士網絡，及 ISTA、EMBL、EPFL、荷蘭、挪威等 13 個全英語受薪博士。"],
      ["日本IT","/zh/services/japan-it/","計算機專業去日本：東大京大修士、英語項目、院試、新卒就活與工作簽證。"],
      ["日本讀研","/zh/services/japan-graduate-application/","修士與研究生路線、研究科與導師、研究計畫及出願準備。"],
      ["獅城升學","獅城升學","UEC 獨中生升讀新加坡理工學院與大學：日期、要求、學費津貼。"],
      ["陶瓷考學","陶瓷考學","日本美大陶瓷大學院：考科、作品、日語、出願日期與學費，作品集老師怎麼選。"],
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
      ["東亞研究","/zh/services/east-asia-postgraduate/","東亞研究及中日韓研究碩士、博士項目：英國、北美、歐洲、亞太 121 個。"],
      ["史學博士","/zh/services/history-phd-schools/","全球與帝國史、思想史博士院校集錦：英國、北美、歐洲、亞太 48 個項目。"],
      ["藝史轉史","/zh/services/oxford-art-history-phd/","牛津藝術史碩士轉歷史博士：碩士兩條路、博士門檻、補歷史底與時間線。"],
      ["跨科碩士","/zh/services/cross-discipline-masters/","文科、藝術、傳媒本科跨專業讀碩士：文泛商、文泛科與半跨路線比較。"],
      ["醫生轉行","/zh/services/doctor-career-change/","醫學背景轉行讀碩士：公共衛生、健康數據、轉碼、管理，英國香港院校。"],
      ["香港設計碩士","/zh/services/hong-kong-design-masters/","理大、城大、港大、中大等七所大學的設計、時裝、建築、媒體碩士：學費、截止日與作品集。"],
      ["藝術碩士","/zh/services/art-masters-uk-hk/","27 國及地區 94 項藝術設計碩士：英國、歐洲、美洲、亞洲、澳紐的學費、作品集與語言要求。"],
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
      ["科大分流","/zh/services/hkust-business-major/","香港科技大學商學院選主修：11 科最低要求、排序方法、名額與收分參考。"],
      ["澳洲物療","/zh/services/australia-physiotherapy/","澳洲物理治療本科、碩士、臨床博士與研究博士全名錄。"],
      ["英國物療","/zh/services/uk-physiotherapy/","英國物理治療課程全名錄。"],
      ["各地物療","/zh/services/world-physiotherapy/","港加愛紐新物理治療課程全名錄。"],
      ["美國物療","/zh/services/us-physiotherapy/","美國物理治療課程全名錄。"],
      ["康復留學","/zh/services/rehabilitation-study/","康復治療學申請香港、英國、澳洲碩士：能不能註冊治療師，學費、雅思、先修課與截止日。"],
      ["備審指導","/zh/services/taiwan-portfolio-guidance/","備審資料一對一指導：學習歷程自述、多元表現綜整心得、課程學習成果、研究所推甄讀書計畫。只指導修改，不代寫。"],
      ["特殊選才","/zh/services/taiwan-special-admission/","台灣大學特殊選才：新住民子女、經濟弱勢資格，優先錄取規定，備審寫法與放棄期限。"],
      ["台灣商管","/zh/services/taiwan-business-gsat/","學測個人申請：輔大等 8 校 33 個商管系，去年級分與今年倍率。"],
      ["組織心理","/zh/services/uk-organisational-psychology/","倫敦國王學院組織精神與心理，和曼徹斯特、伯貝克等同類課程比較。"],
      ["讀醫回港","/zh/services/medicine-return-hong-kong/","台灣、澳門醫科回港認不認，執業試條件，港大中大科大四年制。"],
      ["轉讀牙醫","/zh/services/medicine-to-dentistry/","義大利臨床轉牙醫：高年級名額，以及英德澳加執照承認。"],
      ["美國軍校","/zh/services/us-military-college/","色岱爾、北喬治亞大學：公費甄選、自費申請、英文、體能與費用。"],
      ["上紐昆杜","/zh/services/nyu-shanghai-duke-kunshan/","上海紐約、昆山杜克：按護照分三條申請路線與截止日。"],
      ["本科直博","/zh/services/direct-phd/","本科畢業直接申博士：美國、香港、日本沖繩、英加德澳的條件。"],
      ["化工考研","/zh/services/chemistry-kaoyan/","材料與化工專碩：廈大與國科大名額、分數線、科目和雙非選校。"],
      ["插班比較","/zh/services/sogang-konkuk-media/","西江媒體娛樂與建國文化內容：畢業學分、論文、課程和抵免。"],
      ["傳播碩士","/zh/services/taiwan-communication-masters/","台灣傳播碩士外國學生申請：9 所學費、台灣獎學金與 TOCFL 門檻。"],
      ["英國藥學","/zh/services/uk-pharmacy-mpharm/","英國藥學碩士：14 所藥學院學費、GCSE、雅思、個人陳述與多站面試。"],
      ["特教留學","/zh/services/special-education-masters/","特殊教育碩士：英港澳美新 16 個課程，學費、雅思與跨專業申請。"],
      ["社工升學","/zh/subject-planning/social-work/","按國家查閱社工升學、院校課程、專業資格、薪資及居留。"],
      ["法國商貿","/zh/services/france-international-trade-masters/","五所公立大學 M1 入學背景、英法語要求、實習與學分加權 GPA 試算。"],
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
      ["中介退費","/zh/services/agency-refund/","留學中介收了錢服務不對：留證據、算退款、投訴、小額訴訟，再接著申請。"],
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
      ["溫哥華遊學","/zh/services/vancouver-study-tour/","溫哥華短期遊學費用：兩週、四週學費加寄宿家庭總價，十一月淡季參考。"],
      ["銀髮留學","/zh/services/senior-study/","50 歲以上海外遊學：英國、馬爾他、西班牙、法國、日本課程，簽證年齡與保險提醒；語校免代辦費。"],
      ["語校聯盟","/zh/language-school-alliance/","17 國語校、課程與費用、政府簽證入口及免費代辦。"],
      ["寒暑校","/zh/summer-school-alliance/","按國家比較暑校、遊學及假期短期項目。"],
      ["簡報競賽","/zh/services/presentation-engineering-contests/","大學生寒假：英文演講會、全國英語簡報比賽、土木抗震盃與一月工程冬校。"],
      ["研學評估","/zh/services/study-tour-programme-review/","名校參訪、寒暑校及第三方研學的課程、主辦、費用與退款資料比較。"],
      ["藝術駐村","/zh/services/art-study-residency/","14國藝術短課、自費及徵選駐村；按國家查看資格、費用與申請安排。"],
      ["美國訪學","/zh/services/us-visiting-student/","沒有交換名額也可自費赴美讀一學期至一年：15 校學費、均分與申碩選課。"],
      ["歐洲交換","/zh/services/europe-exchange-support/","交換選校、選課、學分、均分與升碩銜接。"],
      ["韓國交換","/zh/services/korea-exchange-support/","韓國交換選校、課程語言、學分與行前準備。"],
      ["日本交換","/zh/services/japan-exchange-support/","學校沒有交換名額，自費去早稻田、上智、法政、明治讀半年到一年。"],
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
      ["希臘黃金簽證","/zh/services/greece-golden-visa/","雅典與其他地區門檻、家屬、短租限制、轉讓稅與遞件流程。"],
      ["越南簽證","/zh/services/vietnam-visa/","需求確認、文件檢查、申請協調與進度跟進。"],
      ["澳洲伴侶","/zh/services/australia-partner-visa/","配偶、事實伴侶、未婚伴侶簽證。"],
      ["澳洲旅簽","/zh/services/australia-visitor-visa/","600 訪客簽證：在職收入、資金、行程與回國約束材料整理。"],
      ["英國陪讀","/zh/immigration-alliance/uk/#parent-of-child-student","查家長陪讀簽證的申請條件，對照孩子的年齡和兒童學生簽證。"],
      ["美國E2","/zh/services/us-e2-investor/","台灣等條約國護照投資美國餐廳可不可行？對照北加新店、南加現店兩個項目和子女入學。"],
      ["美國陪讀","/zh/services/us-k12-accompany/","家長赴美讀書或工作，孩子怎麼入學？比較家長與孩子的簽證身分和公私校選擇。"],
      ["澳洲陪讀","/zh/services/australia-family-study/","了解學生監護人簽證（590）、孩子入學和家長在澳洲的安排。"],
      ["英國申根","/zh/services/uk-schengen-visa/","在英國辦法國等申根簽證：材料清單、機票訂位、€90 簽證費。"],
      ["學簽資金","/zh/services/australia-student-visa-funds/","學生簽證 500：資金金額、親屬出資、存款流水與證明材料。"],
      ["日本COE","/zh/services/japan-coe/","留學 COE 代理申請錯過校內期限，如何補交、確認送件批次及聯絡學校。附日文信和電話範例。"],
      ["韓國永居","/zh/services/korea-permanent-residence/","留學、碩士、積分和地區居留到永居，附收入與韓語門檻。"],
      ["在職申根","/zh/services/schengen-employed/","上班族申請申根旅遊簽：在職證明、流水、集體戶口和選國。"],
      ["寶寶護照","/zh/services/taiwan-baby-passport/","海外出生寶寶辦台灣護照：資格、文件、驗證、送件。"],
      ["申根簽證","/zh/services/schengen-visa/","按身份和目的查材料。"],
      ["學生申根","/zh/services/schengen-student/","在讀大學生申根要交什麼：學生證、學校證明、父母資助材料、親屬公證認證。"],
      ["兒童申根","/zh/services/schengen-minor/","未滿 18 歲申根要交什麼：學校准假信、親屬公證、父母同意書。"],
      ["自僱申根","/zh/services/schengen-self/","公司老闆、個體戶、自由職業者申根要交什麼：營業執照、職業證明、流水。"],
      ["退休申根","/zh/services/schengen-retired/","退休人員申根要交什麼：退休證明、退休金流水、保險。"],
      ["探親申根","/zh/services/schengen-visit/","去申根國探親訪友要交什麼：邀請函、邀請人身份、親屬關係公證、費用擔保。"],
      ["商務申根","/zh/services/schengen-business/","商務申根要交什麼：邀請函、在職證明、營業執照、費用承擔證明。"],
      ["捷克長簽","/zh/services/czech-long-term-visa/","內政部網攻後長期簽證延誤：最新進展、審理天數與應對。"],
      ["無業申根","/zh/services/schengen-unemployed/","待業、單身申請申根旅遊簽：流水、解釋信、選國和拒簽處理。"],
      ["韓國結婚簽","/zh/services/korea-marriage-visa/","語學堂轉 F-6：語言證明、住滿一年免除、期限快到怎麼辦。"],
      ["歐洲季節工","/zh/services/europe-seasonal-work/","芬蘭冬季、克羅地亞夏季：酒店度假村招工入口、許可、工資和住宿。"],
      ["日本酒店","/zh/services/japan-hotel-work/","酒店前台走技人國還是特定技能，日語要求、找工和防坑。"],
      ["社統考試","/zh/services/korea-kiip/","韓國社會統合課程三種評價的題型、合格線、教材和備考。"],
      ["澳洲打工","/zh/services/australia-work/","打工度假、學生簽、畢業工簽、僱主擔保、技術移民的門檻和英文要求。"],
      ["407簽證","/zh/services/australia-407-training/","在校生、在職者、考註冊、想做護工和擔保機構分開看 407 條件、流程、官費與收費陷阱。"],
      ["482進度","/zh/services/australia-482-progress/","482 現在審到幾月、五組優先次序、補件與過橋簽證。"],
      ["韓國多簽","/zh/services/korea-multiple-visa/","五年簽到期後，畢業生和去過韓國的人怎樣再辦，附十年多次條件和官方收費。"],
      ["韓國團簽","/zh/services/korea-group-visa/","中國團體遊客免簽與 C-3-2 簽證、武漢領區指定旅行社查詢、畢業待業及大專在讀的詢問範例。"],
      ["義大利簽證","/zh/services/italy-visa/","台灣申請人實習、學生 D 簽：邀請函、住宿證明、保險與預約時段。"],
      ["日本簽證","/zh/services/japan-visa/","在日更新、變更、家屬、經管、永住歸化；申請取次行政書士與 2026 新規費。"],
      ["轉技人國","/zh/services/japan-gijinkoku-change/","日本留學轉技人國：審查天數、特例期間、文件與手數料。"],
      ["北歐簽證","/zh/services/nordic-work-visa/","瑞典、丹麥、挪威、芬蘭、冰島：在學打工時數、畢業求職期限、工作薪資門檻及永居年期。"],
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
      ["護理三級","/zh/services/australia-cert3-care/","CHC33021 183 所院校學費、入學要求、學生簽證和畢業出路。"],
      ["澳洲醫護擔保移民","/zh/services/australia-healthcare-sponsorship/","澳洲護士、護理員及專職醫療 482 擔保、ACILA、考牌評估、186 永居與 Medicare。"],
      ["澳洲碩博","/zh/services/australia-research-masters/","研究型與授課型比較、485 工簽、打分與墨大生物科技要求。"],
      ["青年百億","/zh/services/taiwan-youth-pathfinder/","舊金山高中生見習的資格、面談時程與準備。"],
      ["美國文博","/zh/services/us-humanities-phd/","美國文科博士全獎與畢業留美。"],
      ["澳洲博後","/zh/services/australia-postdoc/","自帶簽證是什麼意思、482 和 408 擔保、485、轉永居與審批時間。"],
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
  ["learning","課程教學","學術輔導、語言考試與資格課程。",learningRows],
  ["careers","求職與實習","按國家查找工作、實習機會、求職輔導與職業資格。",careerRows],
  ["living","海外生活","住宿、家校聯絡、旅行及房產管理。",[
    ["family-support","住宿監護",[
      ["埃及地陪","/zh/services/egypt-guide/","埃及行程、門票、落地簽與安全提醒；中文導遊介紹。"],
      ["海外問診","/zh/services/overseas-medical-help/","在國外生病找誰看：英國就醫步驟、九國電話、中英病情用語；預約、翻譯、理賠和緩考協助。"],
      ["寄宿家庭","/zh/services/homestay/","歐洲、澳紐、北美與亞洲；地區服務、合作進度及住宿詢問。"],
      ["英愛寄宿","/zh/services/uk-ireland-homestay/","2027城市與餐食參考價、未成年住宿及供應商詢價。"],
      ["緊急協調","/services/station-dispatch-emergency-coordination/","住宿、接送、文件與跨時區聯絡，向家長更新進度。"],
      ["英國租房","/zh/services/uk-rental-support/","留學生房源比較、租約資料、退租溝通與押金證據整理。"],
      ["法國租房","/zh/services/france-rental-support/","學校宿舍與市區公寓比較、里爾租金、押金、免費擔保及看房避雷。"],
      ["德國押金","/zh/services/germany-rental-deposit/","德國退租押金、催款、租客協會與法院支付令；跨境追討的管轄與限制。"],
      ["漢陽宿舍","/zh/services/hanyang-dormitory/","漢陽首爾校區宿舍：申請日期、選法、代搶風險與校外備案。"],
      ["韓國租房","/zh/services/korea-rental/","租約丟了怎麼補、轉租要房東同意、押金留證。"],
      ["香港監護","/zh/services/hong-kong-minor-guardianship-homestay/","校方要求、住宿比較、照顧責任與家校聯絡。"],
      ["學術監護","/services/academic-guardianship-family-office/","學業進度、學校溝通、家長報告與升學規劃。"],
      ["英國報稅協助","/zh/services/uk-tax-support/","收入文件、中英翻譯與會計師溝通；正式服務按工作量報價。"],
      ["房產管理","/zh/cross-border-property-management/","收樓、租務、維修、當地供應商與業主報告。"]
    ]],
    ["travel","旅行親子",[
      ["旅遊規劃","/zh/services/travel-planning/","歐洲看雪、海島、親子、蜜月等 164 項；行程規劃、機票住宿代訂，挑好立即代辦。"],
      ["旅行服務","/zh/services/travel-services/","家長探校、送學、畢業典禮與英國自由行；行程規劃和單項代辦評估報價。"],
      ["韓國練習生","/zh/services/korea-kpop-trainee/","台灣藝校選科、韓國藝高大學、甄選、合約與防詐。"],
      ["澳門碩博","/zh/services/macau-masters/","各學科碩士、博士專業總表，逐校排名、學費與截止。"],
      ["首爾親子","/zh/services/seoul-family-kpop-experience/","舞蹈、妝髮與拍攝比較；兒童年齡、家長陪同及預訂協助。"]
    ]]
  ]],
  ["publishing","翻譯出版","文件驗證、出版製作及跨境商務支援。",[
    ["language-documents","翻譯文件",[
      ["中英翻譯","/zh/services/language-context-studio/","中英翻譯、雙語編修與重要文件表達。"],
      ["政務代辦","/zh/services/government-paperwork/","全球文件代辦 93 項：英國、港澳、台灣、大陸、美加、澳紐、新加坡、愛爾蘭、歐洲的良民證、出生證、海牙認證、換駕照，評估報價，官方規費另付。"],
      ["福利申領","/zh/services/benefits-claims/","43個國家與地區的家庭、照顧、殘障、住房、退休及補助；官方渠道、文件與進度協助，評估報價。"],
      ["考務代辦","/zh/services/exam-registration/","雅思去日本、泰國、澳門等地考，托福、日韓語、美國學測協助報名；先核對學校收不收，每場 £10，官方考費另付。"],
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
module.exports=function(category){
if (['learning','careers','careers/jobs'].includes(category)) return require('./career-hubs.cjs')(category);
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
 byId('learning'),
 ['living','生活・監護','住宿、監護與生活支援。',byId('living')[3]]
];
const extras=[['publishing','翻譯・出版','翻譯、文件與出版製作。',byId('publishing')[3].filter(r=>r[0]!=='business')],['publishing','商務・支援','採購、商務對接與AI應用。',byId('publishing')[3].filter(r=>r[0]==='business')],['partners','機構・合作','院校合作、活動與機構支援。',byId('partners')[3]]];
const moreGroups=[{group:byId('careers'),ids:['careers'],href:careers,extra:[{label:'海外求職',href:jobs},{label:'國際項目',href:'/zh/services/international-application-support/'}]},...extras.map((g,i)=>({group:g,ids:[['professional','business','partners'][i]],href:categoryPath(g[0])}))];
const title=selected?.[1] ?? '服務總台';
const body=css+`<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
<div><div class="eyebrow">${selected?'OTC 服務':'OTC · 海外督導'}</div><h1>${title}</h1>${selected?`<p class="hero-sub">${selected[2]}</p>`:'<h2>八大類服務｜一站直達</h2>'}${selected?'<a class="btn btn-secondary" href="/zh/services/">返回服務總覽</a>':'<p class="hero-sub">留學、簽證、課程、生活、求職、翻譯、商務及機構合作。按類別查看各項服務。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a></div>'}</div>
${selected?`<nav class="service-hero-panel" aria-label="服務分類">${groups.map(([id,label])=>`<a href="${selected?categoryPath(id):'#'+id}"><strong>${label}</strong></a>`).join('')}</nav>`:''}
${!selected?'<aside class="service-hero-panel hf-compact" aria-label="服務分類"></aside>':''}
</div></div></section>
<main class="band desk-index">${selected?categoryDirectory(selected,link):overviewDirectory(overviewGroups,moreGroups,categoryPath)}</main>`;
let html=pageShell({title:title+'｜海外督導 OTC',path:selected?categoryPath(category):'/zh/services/',lang:'zh-Hant',locale:'zh',current:'services',bodyClass:selected?'service-desk-page':'service-desk-page desk-overview',description:selected?.[2] ?? '留學規劃、簽證居留、課程教學、生活監護；求職實習與專業合作。',image:selected?'':'/assets/social/service-desk-us-style-20261122.png?v=20261122-gold-red',imageWidth:1200,imageHeight:440,imageAlt:'服務總台｜海外督導・雙語世界',body}).replace(/[ \t]+$/gm,'');
if (!selected) {
  html = require('./hero-facts.cjs').heroFacts(html,require('./hero-facts.json')['/zh/services']);
  html = html.replace('>立即諮詢</a></div>', '>立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/" title="返回上級：中文首頁">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>')
    .replace('</head>','<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><link rel="stylesheet" href="/assets/career-hubs.css?v=20261220"></head>');
}
return html;
};
module.exports.categories=groups.map(([id])=>id);
