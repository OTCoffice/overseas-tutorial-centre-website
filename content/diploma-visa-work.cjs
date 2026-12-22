// 專科出國頁「簽證與打工」：每個國家或地區一張卡，按洲分組。
// page＝站內專頁（第一個用作卡片按鈕，其餘列在詳情）；aliases＝舊卡錨點。
const checked='2026-12-22';
const groups=[
 ['uk-ie','英國及愛爾蘭'],['north-america','北美'],['oceania','澳洲及紐西蘭'],['asia','亞洲'],
 ['west-europe','西歐及南歐'],['nordic','北歐'],['central-europe','中東歐']
];
const c=(id,group,name,en,stay,work,after,diploma,details,official,pages,aliases=[])=>({id,group,name,en,stay,work,after,diploma,details,official,pages,aliases});
const S='/zh/services/',N='/zh/countries/',A='/zh/immigration-alliance/';
const IRCC='https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/';
const EU='https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/';
const countries=[
c('uk','uk-ie','英國','United Kingdom','2027 起 18 個月','學期中每週最多 20 小時，正式假期可全職','畢業簽 2026 年底前申請為 2 年，2027 年起為 18 個月','一年制 Top-up 取得合資格學士可申請，課程須全程在英修讀',[
 ['在學打工','由具合規紀錄的高等教育機構擔保、全日制就讀學位或以上課程，學期內通常每週最多工作 20 小時，正式假期可全職。兼讀制學生不得打工，也不可自僱、經商。'],
 ['畢業簽期限','學士和碩士畢業生在 2026 年 12 月 31 日或之前遞交，獲批後可留 2 年；2027 年 1 月 1 日起遞交為 18 個月。博士仍為 3 年。無須僱主擔保。'],
 ['在英修讀','課程不超過 12 個月，一般須全程持學生簽證在英修讀；超過 12 個月，通常至少在英修讀 12 個月。'],
 ['申請時間','校方通知英國內政部你已完成課程後，在學生簽證到期前於英國境內申請，無須等到畢業典禮。']],
 [['GOV.UK 畢業簽證','https://www.gov.uk/graduate-visa'],['GOV.UK 學生簽證工作條件','https://www.gov.uk/student-visa/what-you-can-and-cannot-do'],['移民規則 Appendix Graduate','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-graduate']],
 [[S+'uk-student-visa/','英國學簽'],[S+'uk-top-up/','英國插班'],[A+'uk/','英國移民政策']],['rule-uk-graduate','rule-uk-work']),
c('ie','uk-ie','愛爾蘭','Ireland','求職 12 個月','學期中每週最多 20 小時，指定假期每週 40 小時','八級榮譽學士可申請 12 個月求職居留（Stamp 1G）','專升本須讀到八級榮譽學士，七級普通學位不在此列',[
 ['在學打工','持學生居留（Stamp 2）的全日制學生，學期中每週可工作 20 小時；6 月至 9 月及 12 月 15 日至 1 月 15 日，每週可工作 40 小時。'],
 ['畢業求職','取得國家資歷框架八級學位者可申請 12 個月「第三級畢業生計劃」，九級可延至 24 個月。學生及畢業生居留合計上限為 8 年。']],
 [['愛爾蘭移民局畢業生計劃','https://www.irishimmigration.ie/faqs/third-level-graduate-programme/'],['愛爾蘭移民局學生常見問題','https://www.irishimmigration.ie/coming-to-study-in-ireland/frequently-asked-questions-for-students/']],
 [[S+'ireland-top-up/','愛爾蘭升本'],[A+'ireland/','愛爾蘭移民政策']]),
c('us','north-america','美國','United States','OPT 12 個月','校內工作學期中每週最多 20 小時，假期可全職','專業實習 OPT 一般 12 個月，合資格 STEM 專業可再延 24 個月','校外工作須另獲 CPT 或 OPT 授權，不能自行打工',[
 ['在學打工','F-1 學生學期中可在校內每週工作最多 20 小時，假期可全職。校外工作須經 CPT 或 OPT 等授權。'],
 ['課程實習','CPT 一般須全日制修滿一學年，工作要與課程直接相關。全職 CPT 累計滿 12 個月，會失去同一學歷層次的 OPT。'],
 ['畢業實習','OPT 可於畢業前 90 天至畢業後 60 天內申請，每個學歷層次一般最多 12 個月。STEM 資格按 I-20 上的專業代碼核對。之後長期工作，通常須由僱主申請 H-1B 等簽證。']],
 [['美國國土安全部 實習授權','https://studyinthestates.dhs.gov/students/train/learn-about-practical-training-options'],['STEM 專業代碼','https://studyinthestates.dhs.gov/stem-opt-hub/additional-resources/eligible-cip-codes-for-the-stem-opt-extension']],
 [[S+'us-opt-job-search-support/','美國OPT'],[S+'us-cpt-internship/','美國CPT'],[S+'us-community-college/','美國社區大學'],[S+'us-transfer/','美國轉學'],[A+'usa/','美國移民政策']]),
c('ca','north-america','加拿大','Canada','工簽最長 3 年','學期中校外每週最多 24 小時，指定假期不限時數','畢業工簽 PGWP 按課程長度批出，兩年或以上課程最長 3 年','院校和課程都要合資格；讀學院課程常有專業領域限制',[
 ['在學打工','已開始合資格課程的學生，學期中校外工作每週最多 24 小時，多份工作合計；校方安排的指定假期不限時數。只讀語言課或先修課通常不符合。'],
 ['畢業工簽','八個月至不足兩年的課程，工簽最長通常不超過課程長度；兩年或以上最長 3 年，並受護照有效期影響。'],
 ['語言及專業','學士畢業生須達英語 CLB 7 或法語 NCLC 7，沒有專業領域限制。學院及其他非大學課程一般為 CLB 5，2024 年 11 月 1 日起遞交學簽者通常還要符合指定專業領域。']],
 [['加拿大移民局 畢業工簽資格',IRCC+'after-graduation/eligibility.html'],['加拿大移民局 校外工作',IRCC+'work-off-campus.html']],
 [[S+'canada-study-to-pr/','加拿大留學轉移民'],[N+'canada/work/','在讀工作'],[N+'canada/pgwp/','畢業工簽'],[A+'canada/','加拿大移民政策']]),
c('au','oceania','澳洲','Australia','485 簽 2 年','上課及考試期間每兩週最多 48 小時，正式假期通常不限','畢業簽 485 學士一般 2 年，申請時須 35 歲或以下','減免學分後，仍須在澳修讀滿 92 週課程及 16 個曆月',[
 ['在學打工','一般須等課程開始才可工作。考試期間仍有工時限制；假期如另修計入主課程學分的科目，亦可能受限。以 VEVO 上的個人條件為準。'],
 ['畢業簽 485','學習量按 CRICOS 註冊課程長度計算，須達 2 學年（92 週），並用至少 16 個曆月在澳完成，兩項均須符合。部分護照持有人適用其他年齡及期限規定。'],
 ['專科學分減免','海外已修學分不能直接計入澳洲學習要求。若只剩一年在澳修讀，單靠這一年通常無法達標。接受減免前，請校方列明剩餘課程週數。'],
 ['學生簽證費用','2026 年 7 月 1 日起一般申請費為 A$2,500。單人 12 個月生活費證明為 A$29,710，另加旅費、最多首 12 個月未付學費及 OSHC 保險。']],
 [['Study Australia 畢業簽證 485','https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/temporary-graduate-visa-subclass-485'],['Study Australia 學生簽證','https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500'],['澳洲內政部 485 學習要求','https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/meeting-the-temporary-graduate-visa-subclass-485-study-requirement'],['Study Australia 申請費調整','https://www.studyaustralia.gov.au/en/tools-and-resources/news/student-visa-application-charge-increase'],['生活費標準 LIN 19/198','https://www.legislation.gov.au/F2019L01366/latest/details']],
 [[S+'australia-top-up/','澳洲升本'],[S+'australia-student-visa-funds/','學簽資金'],[S+'australia-study/','澳洲留學'],[A+'australia/','澳洲移民政策']],['rule-au-work','rule-au-485','rule-au-cost']),
c('nz','oceania','紐西蘭','New Zealand','工簽最長 3 年','學期中每週最多 25 小時，正式假期可全職','學士在紐全日制讀滿 30 週可申請畢業工簽，最長 3 年','學分減免會縮短在紐讀書時間，可能影響工簽長度',[
 ['在學打工','2025 年 11 月 3 日起，合資格學生學期中每週可工作 25 小時。舊簽證列明 20 小時者，須另申請更改條件。'],
 ['畢業工簽','學士課程須在紐西蘭全日制修讀至少 30 週，並在學生簽證到期後 3 個月內申請。工簽期限按在紐修讀該學歷的時間計算。'],
 ['2026 年新增','已有學士學位、並在紐全日制讀完整個七級 Graduate Diploma 者，2026 年 11 月起亦可申請。在紐讀滿 24 週五至七級合資格課程、但未達上述資格者，另有 6 個月短期畢業工簽。']],
 [['紐西蘭移民局 畢業工簽','https://www.immigration.govt.nz/visas/post-study-work-visa/'],['紐西蘭移民局 學生簽證說明','https://www.immigration.govt.nz/about-us/news-centre/student-visas/'],['短期畢業工簽','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/']],
 [[S+'new-zealand-study/','紐國留學'],[S+'new-zealand-aewv/','紐國工簽'],[A+'new-zealand/','新西蘭移民政策']]),
c('kr','asia','韓國','South Korea','可轉 D-10','大三、四達 TOPIK 4 級，平日一般每週 25 小時','可按條件申請 D-10 求職簽，獲聘後轉 E-7 等工作簽','插班大三的韓語未達標，通常每週只可工作 10 小時',[
 ['韓語要求','持 D-2 簽證的本科生，大一、二以 TOPIK 3 級為準，大三、四以 4 級為準，也可按官方對照表提交同等證明。符合額外條件者平日可達 30 小時。'],
 ['先取得許可','開工前先聯絡學校國際處，再向出入境部門申請兼職許可。週末及假期安排按個人許可核對。'],
 ['畢業後','D-10 是求職過渡身份，資格及期限按積分和當期規定審批；正式上班前須轉為 E-7 等工作簽證。']],
 [['Study in Korea 兼職許可與工時','https://www.studyinkorea.go.kr/mobe/work/aboutForeignerEmploymentSystem.do?tab=part-time']],
 [[S+'korea-work-visa/','韓國工簽'],[S+'korea-transfer-application/','韓國插班'],[S+'graduate-job-search-visas/','求職簽證']],['rule-kr-work']),
c('jp','asia','日本','Japan','可續留求職','取得資格外活動許可後，一般每週 28 小時內','未找到工作可申請「特定活動」續留求職，須學校推薦','讀專門學校取得專門士亦可就職，工作須與專業相關',[
 ['在學打工','留學生須先取得資格外活動許可。超時工作會影響續簽，嚴重者可能被取消在留資格。'],
 ['畢業求職','日本大學或專門學校畢業生如仍在找工作，可憑學校推薦信等文件申請轉為特定活動。留學簽證到期前須辦妥。'],
 ['工作簽證','就職一般轉「技術・人文知識・國際業務」。專門學校畢業生的主修與工作關連審查較嚴，獲文部科學省認定的課程較有利。']],
 [['出入國在留管理廳 留學','https://www.moj.go.jp/isa/applications/status/student.html'],['文部科學省 專門學校留學生就職','https://www.mext.go.jp/content/20230629-mxt_syogai01-000030659-4-2.pdf']],
 [[S+'japan-visa/','日本簽證'],[S+'japan-senmon/','日本專門'],[S+'japan-gijinkoku-change/','轉技人國']]),
c('my','asia','馬來西亞','Malaysia','畢業准證 1 年','每週最多 20 小時，限學期假或 7 天以上假期及指定場所','畢業生准證 12 個月，可在准許行業兼職，國籍名單包括中國','上課期間不能打工，15 萬預算不要計入兼職收入',[
 ['在學打工','教育部門列明，只可在學期假或超過 7 天的假期工作，每週最多 20 小時，地點限餐廳、油站、迷你市場、酒店等。須由院校陪同向移民局申請。移民局網頁只寫修讀期間每週 20 小時，未列假期限制，開工前先由院校確認。'],
 ['畢業生准證','Graduate Pass 有效 12 個月，可旅遊、進修及在准許行業兼職。不能憑此申請居留准證或入境許可。'],
 ['國籍及期限','移民局名單列有 32 個國家，包括中國；有院校註明中國籍安排現列至 2026 年 12 月 31 日，畢業前須再核對。全職工作須另由僱主申請就業准證。']],
 [['馬來西亞移民局 畢業生准證','https://www.imi.gov.my/index.php/en/contact-us/frequently-ask-question/faq-graduate-social-visit-pass/'],['Education Malaysia 學生工作','https://educationmalaysia.gov.my/Get-In-Touch/FAQ'],['UCSI 大學 畢業生准證說明','https://www.ucsiuniversity.edu.my/sites/default/files/graduate_pass_0.pdf']],
 [[S+'malaysia-study/','馬來西亞留學']]),
c('th','asia','泰國','Thailand','可續留 1 年','學生簽證不可打工','持 ED Plus 簽證的學士或以上畢業生，可續留 1 年求職','須讀學士或以上學位課程；語言班不適用畢業續留',[
 ['在學打工','泰國學生簽證（Non-Immigrant ED）不允許兼職，生活費須全數預備。'],
 ['畢業續留','Non-ED Plus 簽給在泰國高校全日制就讀學士或以上學位的國際學生，畢業後可申請續留 1 年求職或旅遊。續留本身不等於可以工作，獲聘後須轉工作簽證並取得工作證。']],
 [['泰國外交部 Non-ED Plus','https://image.mfa.go.th/mfa/0/eb9u2bRVs7/VISA/2024/VISA_NON-ED_PLUS/NON-ED_PLUS.pdf'],['泰國駐匈牙利使館 ED 及 ED Plus','https://budapest.thaiembassy.org/en/publicservice/non-immigrant-ed-and-ed-plus-visa'],['泰國政府 學生簽證說明','https://thailand.go.th/event-detail/008_002']],
 [['/zh/thailand-university-study/','泰國大學留學'],[S+'thailand-language-school/','泰國語校']]),
c('sg','asia','新加坡','Singapore','須轉工作准證','名單內院校學生，學期中每週最多 16 小時','學生准證到期後，須取得工作准證才可繼續工作','先查院校是否在人力部名單，不在名單上不能打工',[
 ['在學打工','須持學生准證，並在人力部列明的院校全日制就讀，學期中每週最多工作 16 小時；學期與假期各有一份院校名單。'],
 ['選校留意','部分私立學院開設英澳大學最後一年課程，在新加坡上課不代表學生可打工。報名前逐校核對名單。'],
 ['畢業後','就業須由僱主按職位申請就業准證或 S 准證等，並符合薪金及其他要求。']],
 [['新加坡人力部 學生工作豁免','https://www.mom.gov.sg/passes-and-permits/work-pass-exemption-for-foreign-students']],
 [[S+'singapore-work-pass-support/','獅城工簽'],[A+'singapore/','新加坡移民政策']]),
c('hk','asia','香港','Hong Kong','IANG 24 個月','全日制學士或以上，現暫獲豁免兼職限制','非本地畢業生可申請 IANG，一般獲准逗留 24 個月','副學士、高級文憑不屬 IANG 的學士或以上學歷',[
 ['在學打工','2024 年 11 月 1 日起，修讀經本地評審全日制學士課程至少一學年的非本地生，暫獲豁免兼職限制，須持入境處發出的不反對通知書。交換生不適用。'],
 ['畢業後','在港修畢全日制經本地評審的學士或以上課程，可申請「非本地畢業生留港／回港就業安排」，一般獲准逗留 24 個月，期間可自由求職及轉工。'],
 ['副學位','兩年或以上的全日制副學位課程學生，只可參加必修或與課程相關、由院校安排或認可的實習。']],
 [['入境事務處 IANG','https://www.immd.gov.hk/eng/services/visas/IANG.html'],['香港留學網 就業安排','https://www.studyinhongkong.edu.hk/en/employment.php']],
 [[S+'hong-kong-university-transfer/','轉讀港校'],[S+'hong-kong-taught-masters/','港碩申請'],[N+'hong-kong/','香港留學']]),
c('tw','asia','台灣','Taiwan','延期居留 2 年','取得工作許可後，學期中每週最多 20 小時','副學士以上畢業可延期居留最長 2 年，期間可自由工作','適用外國生、僑生及港澳生，大陸學生不開放工作',[
 ['在學打工','正式學制的外國生、僑生及港澳生入學後可申請工作許可，每次最長 1 年。學期中每週最多 20 小時，寒暑假不受此限。'],
 ['畢業後','2026 年 1 月 1 日起，具副學士或以上學位的僑外畢業生可申請延期居留 1 年，期滿可再延 1 年。期間工作免申請許可。'],
 ['長期工作','兩年期滿後，須按評點配額制或外國專業人才等規定轉為正式就業。']],
 [['成功大學 畢業後延期居留新制','https://oia.ncku.edu.tw/p/406-1032-292076,r3416.php?Lang=zh-tw'],['健行科技大學 外國學生工作證','https://ico.uch.edu.tw/p/404-1007-446.php?Lang=zh-tw']],
 [[S+'taiwan-masters/','台灣碩士'],[S+'taiwan-transfer-exam-portfolio/','轉學書審']]),
c('de','west-europe','德國','Germany','求職 18 個月','每年 140 個全日或 280 個半日，或按工讀生每週 20 小時','德國學位畢業生可申請最長 18 個月求職居留','專科能否入讀及減免學分，由高校及評估機構審核',[
 ['在學打工','非歐盟學生每年可工作 140 個全日或 280 個半日，每天不超過 4 小時計半日，無須就業局批准。上課期間亦可按工讀生規則，每週工作不超過 20 小時。'],
 ['畢業後','完成德國學位後可申請最長 18 個月求職居留，期間可工作；找到合資格職位，再轉技術人員居留或歐盟藍卡。'],
 ['另一條路','不讀學位的話，可看雙元制職業培訓，邊學邊領培訓津貼。']],
 [['Make it in Germany 學生工作','https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/work'],['Make it in Germany 國際學生就業','https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entry-employment/international-students']],
 [[N+'germany/','德國留學'],[S+'germany-ausbildung/','德國雙元'],[A+'germany/','德國移民政策']]),
c('fr','west-europe','法國','France','求職約 1 年','每年通常不超過 964 小時','專業學士或碩士畢業，可申請一般 1 年的求職居留 RECE','讀專業學士（Licence professionnelle）可走 RECE，普通學士一般不可',[
 ['在學打工','非歐盟學生每年通常可工作 964 小時，並非按週計算，也不代表可以自僱。學徒制合約另有規定。'],
 ['畢業後','RECE 求職或創業居留通常為 1 年，適用於專業學士、指定認可碩士課程及至少等同碩士的文憑。通常須於學生居留到期前兩個月內申請。']],
 [['法國政府 學生工作 F2713','https://www.service-public.gouv.fr/particuliers/vosdroits/F2713'],['法國政府 求職居留 F17319','https://www.service-public.gouv.fr/particuliers/vosdroits/F17319']],
 [['/zh/france-study-work-settlement-support/','法國留學'],[S+'affordable-france-public-masters/','平價法碩'],[A+'france/','法國移民政策']]),
c('nl','west-europe','荷蘭','Netherlands','求職年 1 年','每週最多 16 小時，或 6 至 8 月全職，二選一','荷蘭認可學士或碩士畢業，3 年內可申請 1 年求職年','僱主須先申請工作許可 TWV，零散兼職較難找',[
 ['在學打工','非歐盟學生須由僱主取得工作許可（TWV）。全年每週最多 16 小時，或只在 6、7、8 月全職，兩者不能同時使用。'],
 ['畢業後','求職年（Orientation Year）最長 1 年，不可延期。期間可自由受僱或自僱，僱主無須另辦工作許可，之後轉高技術移民等居留。']],
 [['荷蘭移民局 求職年','https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year'],['歐盟移民網 荷蘭學生',EU+'student-netherlands_en']],
 [[S+'graduate-job-search-visas/','求職簽證'],[S+'europe-mobility-pathways/','歐洲36國移居與居留路線']]),
c('be','west-europe','比利時','Belgium','求職 12 個月','學期中每週最多 20 小時，學校假期不限','畢業後可申請最長 12 個月求職或創業居留','讀公立高校及合資格課程，學歷評估分語區辦理',[
 ['在學打工','持學生居留者學年期間每週最多工作 20 小時，學校假期不受此限。'],
 ['畢業後','在比利時完成高等教育者，最遲在學生居留到期前 15 日向居住地市政廳申請。12 個月居留不可延長，期間可工作。']],
 [['比利時移民局 求職年','https://dofi.ibz.be/en/themes/third-country-nationals/study/search-year-after-higher-studies'],['哈瑟爾特大學 學生工作','https://www.uhasselt.be/en/info-for/current-students/hasselt-university-life/student-jobs']],
 [[N+'belgium/','比利時'],['/zh/study-in-belgium/','比利時留學']]),
c('ch','west-europe','瑞士','Switzerland','求職 6 個月','入境滿 6 個月後，每週最多 15 小時，須由僱主申請','瑞士高校畢業後，可申請 6 個月居留找對口工作','頭半年不能工作，生活費又高，須預先備足資金',[
 ['在學打工','第三國學生一般須在瑞士住滿 6 個月才可工作，學期中每週最多 15 小時，須由僱主申請，並由校方確認不影響學業。各州執行細節不同。'],
 ['畢業後','瑞士高校的第三國畢業生有 6 個月尋找與學歷相符的工作，求職期間每週最多工作 15 小時，期滿不能續期。']],
 [['瑞士移民局 工作常見問題','https://www.sem.admin.ch/en/faq-working'],['洛桑聯邦理工學院 畢業後居留','https://www.epfl.ch/education/studies/law-foreigners']],
 [[S+'europe-mobility-pathways/','歐洲36國移居與居留路線']]),
c('at','west-europe','奧地利','Austria','求職 12 個月','每週最多 20 小時，由僱主申請工作許可','畢業後可延長居留 12 個月求職，再轉紅白紅卡','本科多為德語授課，專科學分由大學逐份評估',[
 ['在學打工','每週 20 小時內，由僱主向勞工局（AMS）申請工作許可；超過 20 小時，可能須作勞動市場審查。'],
 ['畢業後','奧地利高校的第三國畢業生可將學生居留延長 12 個月找工作。取得符合條件的職位後，可申請紅白紅卡。']],
 [['奧地利移民網 高校畢業生','https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/'],['Work in Austria 國際學生','https://www.workinaustria.com/en/employees/international-students']],
 [[N+'austria/','奧地利留學'],[S+'austria-red-white-red-card/','紅白紅卡'],[S+'affordable-small-country-masters/','平價小國']]),
c('es','west-europe','西班牙','Spain','可申求職居留','高等教育學生每週最多 30 小時，須與課程兼容','合資格高等教育畢業生可申請求職居留，期間不能工作','只讀語言班，不能直接轉工作或求職居留',[
 ['在學打工','新條例下，高等教育學生每週可工作最多 30 小時，時間須與課程兼容。語言班學生的權利不同。'],
 ['畢業後','求職或創業居留須在學生身份有效期內申請，期限按學歷及當期規定核對。求職期間不能工作，找到職位後須先轉換居留。'],
 ['居留計算','學生身份屬逗留，不計入長期居留年期。']],
 [['西班牙移民局 求職居留','https://www.inclusion.gob.es/web/migraciones/w/20.-autorizacion-de-residencia-para-busqueda-de-empleo-o-inicio-de-proyecto-empresarial'],['西班牙移民局 學習逗留','https://www.inclusion.gob.es/web/migraciones/w/estancia-por-estudios']],
 [[N+'spain/','西班牙'],[S+'spain-language-school/','西語語校'],[A+'spain/','西班牙移民政策']]),
c('it','west-europe','意大利','Italy','求職最長 1 年','每週最多 20 小時，全年最多 1,040 小時','學士或碩士畢業，可申請最長 1 年的待業居留','須取得意大利學位；另可看碩士及設計類課程',[
 ['在學打工','持學習居留可受僱工作，每週一般最多 20 小時，全年上限 1,040 小時。'],
 ['畢業後','取得意大利學士、碩士等學位後，可把學習居留轉為待業居留（attesa occupazione），最長 1 年，不可續期。找到合適工作後可轉工作居留。']],
 [['歐盟移民網 意大利學生',EU+'student-italy_en'],['羅馬大學 學習居留','https://www.uniroma1.it/en/pagina/residence-permit-study-purposes']],
 [[N+'italy/','義大利留學'],[S+'italy-masters/','意大利碩士'],[S+'italy-visa/','義大利簽證'],[A+'italy/','義大利移民政策']]),
c('se','nordic','瑞典','Sweden','求職最長 1 年','學期中每週最多 15 小時，6 至 8 月不限','完成至少兩個學期的課程，可申請最長 1 年求職居留','2026 年 6 月 11 日起獲批的居留才適用 15 小時上限',[
 ['在學打工','2026 年 6 月 11 日或之後獲批學生居留的學士、碩士生，學期中每週最多工作 15 小時。課程內實習，以及在就讀院校從事研究、行政等工作，另有豁免。超時可能被撤銷居留。'],
 ['學業進度','首年須完成至少 37.5 學分，才符合續期的進度要求。'],
 ['畢業後','修畢至少兩個學期的課程並全部及格者，可在學生居留到期前申請求職或創業居留，學士、碩士畢業生最長 1 年。']],
 [['瑞典移民局 2026 年新規定','https://www.migrationsverket.se/en/news/2026-05-25-new-rules-for-residence-permits-for-studies-in-higher-education.html'],['瑞典移民局 畢業求職','https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html'],['瑞典移民局 高等教育續期','https://www.migrationsverket.se/en/you-want-to-extend/study/higher-education.html']],
 [[S+'nordic-work-visa/','北歐簽證'],[N+'nordic/','北歐留學'],[S+'europe-mobility-pathways/','歐洲36國移居與居留路線']]),
c('dk','nordic','丹麥','Denmark','求職一般 1 年','每月最多 90 小時，6 至 8 月可全職','2026 年 10 月 1 日起申請學生居留者，畢業求職期一般 1 年','只限國家認可的學位課程；非認可課程沒有打工許可',[
 ['在學打工','國家認可高等教育課程的學生，每月可工作 90 小時，6、7、8 月可全職。2025 年 5 月 2 日起申請非國家認可課程者，不獲工作許可。'],
 ['畢業後','2026 年 10 月 1 日前申請學生居留的學士、專業學士及碩士畢業生，一般有 3 年求職期；當日或之後申請者一般為 1 年。求職期仍受 90 小時限制，可另申請無限制工作許可。'],
 ['家屬','2026 年 10 月 1 日或之後申請學生居留的學士、碩士生，配偶及子女一般不再獲發隨行居留。']],
 [['丹麥移民局 學生工作許可','https://www.nyidanmark.dk/en-GB/Words-and-concepts/SIRI/Work-permits-for-students-in-higher-educational-programmes'],['丹麥移民局 畢業求職','https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Study---job-seeking/Study---3-years-job-seeking']],
 [[S+'nordic-work-visa/','北歐簽證'],[N+'nordic/','北歐留學'],[S+'europe-mobility-pathways/','歐洲36國移居與居留路線']]),
c('no','nordic','挪威','Norway','求職最長 1 年','學期中每週最多 20 小時，假期可全職','在挪威畢業後，可申請最長 1 年求職居留','求職居留的資金要求較高，須在學生居留到期前申請',[
 ['在學打工','學生居留已包括兼職許可，每週最多 20 小時，遙距工作也計算在內，假期可全職。不可自僱或經營公司。'],
 ['畢業後','在挪威完成學業、並以技術人員身份求職者，可申請最長 1 年居留，期間可全職或兼職，非技術工作也可以做。另須證明有足夠資金。'],
 ['居留計算','學生居留的時間不計入永久居留年期。']],
 [['挪威移民局 求職居留','https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/?c=chn'],['挪威移民局 學生能否工作','https://udi.no/en/received-an-answer/student-permit/your-application-for-a-study-permit-has-been-granted/can-i-work']],
 [[S+'nordic-work-visa/','北歐簽證'],[N+'nordic/','北歐留學'],[S+'europe-mobility-pathways/','歐洲36國移居與居留路線']]),
c('fi','nordic','芬蘭','Finland','求職最長 2 年','全年平均每週最多 30 小時','取得芬蘭學位後 5 年內，可申請最長 2 年求職居留','工時按全年平均計，暑假可多做，全年上限 1,560 小時',[
 ['在學打工','可從事任何行業的受薪工作，按全年平均每週不超過 30 小時，即全年合計 1,560 小時。學位課程內的實習和論文工作不計。'],
 ['畢業後','求職或創業居留最長 2 年，畢業後 5 年內可申請，離開芬蘭後也可提出。期間工作不受行業限制。']],
 [['芬蘭移民局 學習與求職','https://migri.fi/en/information-bank/studies'],['芬蘭移民局 學生工作','https://migri.fi/en/studying-in-finland']],
 [[S+'nordic-work-visa/','北歐簽證'],['/zh/study-in-finland/','芬蘭留學'],[N+'nordic/','北歐留學']]),
c('is','nordic','冰島','Iceland','求職 18 個月','最多全職的 60%，即每週 22.5 小時，假期可增加','學士或以上畢業，可續留最長 18 個月求職','2026 年 7 月起由 3 年縮短為 18 個月',[
 ['在學打工','2026 年 6 月修例後，學生居留持有人無須另辦工作許可。學期中合計不得超過全職的 60%，學校假期可超過此限。'],
 ['畢業後','在冰島大學取得學士、碩士或博士學位者，可續留最長 18 個月，按所學專業求職。']],
 [['冰島移民局 2026 年新規定','https://island.is/en/o/directorate-of-immigration/news/new-residence-and-work-permit-rules-take-effect'],['冰島移民局 學生權利','https://island.is/en/residence-permit-students/residence-rights']],
 [[S+'nordic-work-visa/','北歐簽證'],[N+'iceland/','冰島留學'],[N+'nordic/','北歐留學']]),
c('pl','central-europe','波蘭','Poland','求職 9 個月','合資格院校的全日制學生，可免工作許可','畢業後可另行申請 9 個月求職居留','免許可只限已獲批准或獲豁免的院校，非全日制不適用',[
 ['在學打工','有合法居留的全日制學生可免工作許可，但院校須已獲內政部批准，或依法無須批准。按舊規則收生的過渡期已於 2026 年 6 月 30 日結束，報名前請校方書面確認。'],
 ['畢業後','波蘭高校畢業生可申請求職或創業臨時居留，為期 9 個月。全日制畢業生符合條件，工作亦可免許可。']],
 [['波蘭外國人辦公室 畢業生居留','https://www.gov.pl/web/udsc-en/permit-for-temporary-residence--graduate'],['波蘭就業服務 外國學生工作','https://zielonalinia.gov.pl/cudzoziemcy-studenci-a-zezwolenie-na-prace/']],
 [[S+'poland-work-residence-support/','波蘭居留'],[S+'poland-masters/','波蘭碩士']]),
c('cz','central-europe','捷克','Czechia','可申求職居留','全日制認可學位學生，無須另辦工作許可','完成認可大學課程後，可申請求職或創業長期居留','捷克語授課的公立大學免學費，英語課程另收費',[
 ['在學打工','修讀全日制認可學位課程的非歐盟學生可直接受僱，無須另辦工作許可，但不應影響學業。交換生及短期學生的規定不同。'],
 ['畢業後','捷克大學畢業生可自由進入勞動市場，但仍須持有效居留；可申請求職或創業目的的長期居留。']],
 [['捷克移民資訊 求職居留','https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/long-term-residence-permit-for-the-purpose-of-seeking-employment-or-starting-a-business/'],['Study in Czechia 在學工作','https://studyin.gov.cz/get-ready-for-czechia/work-during-studies/']],
 [[S+'affordable-small-country-masters/','平價小國'],[S+'free-tuition-universities/','免費大學']]),
c('hu','central-europe','匈牙利','Hungary','求職 9 個月','學期中每週最多 30 小時，學期外全年最多 90 天全職','畢業後可申請最長 9 個月求職或創業居留','可同時查政府獎學金，本科及碩士均有名額',[
 ['在學打工','持學習居留者學期中每週最多工作 30 小時，學期以外全年最多全職 90 天。'],
 ['畢業後','完成學業且符合資金、保險等條件，可申請最長 9 個月求職或創業居留，不可延長。一般須在學習居留到期前至少 15 天，於匈牙利境內提出。']],
 [['匈牙利移民局 求職居留','https://www.oif.gov.hu/factsheets/residence-permit-for-the-purpose-of-seeking-a-job-or-starting-a-business'],['歐盟移民網 匈牙利學生',EU+'student-hungary_en']],
 [[S+'hungary-scholarship/','匈牙利政府獎學金']])
];
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
if(new Set(countries.map(x=>x.id)).size!==countries.length||countries.some(x=>!groups.some(g=>g[0]===x.group)))throw Error('Visa country data invalid');
const card=x=>{
 const title=x.name+'簽證與打工',[page,label]=x.pages[0],[src,url]=x.official[0];
 const facts=[['在學打工',x.work],['畢業以後',x.after],['專科留意',x.diploma]];
 return `<article class="cd-card" id="visa-${x.id}" data-section="rules">${x.aliases.map(a=>`<span id="${a}"></span>`).join('')}
<div class="cd-top"><span class="cd-region" lang="en">${esc(x.en)}</span><span class="cd-badge">${esc(x.stay)}</span></div>
<h3>${esc(title)}</h3>
<dl class="em-facts">${facts.map(([t,v])=>`<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<template class="cd-more"><p class="cd-source">資料中文摘要</p>${x.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}
<h4>站內專頁</h4><ul class="em-sources">${x.pages.map(([u,t])=>`<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>
<h4>資料來源</h4><ul class="em-sources">${x.official.map(([t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
<p class="cd-source">核對日期 ${checked}。簽證條件以主管機關最新公布為準。</p></template>
<div class="cd-btns"><a class="cd-p" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(title+'：'+src)}">${x.id==='tw'?'資料來源':'官方說明'}</a><a class="cd-s" href="${page}" aria-label="${esc('查看站內專頁：'+label)}">查看專頁</a></div>
</article>`;};
const nav=`<div class="vw-tabs" role="group" aria-label="簽證與打工地區"><button type="button" data-visa="all" aria-pressed="true">全部（${countries.length}）</button>${groups.map(([id,name])=>`<button type="button" data-visa="${id}" aria-pressed="false">${name}（${countries.filter(x=>x.group===id).length}）</button>`).join('')}</div>`;
const body=groups.map(([id,name])=>{
 const rows=countries.filter(x=>x.group===id);
 return `<div class="vw-group" id="visa-group-${id}" data-visa-group="${id}"><div class="uk-group"><strong>${name}</strong><b>${rows.length} 項</b></div><div class="em-grid${rows.length===2?' vw-two':''}">${rows.map(card).join('\n')}</div></div>`;
}).join('\n');
const more=`<div class="dd-other"><strong>其他留下途徑</strong>${[[S+'graduate-job-search-visas/','求職簽證'],[S+'working-holiday-alternatives/','打工平替'],[S+'europe-mobility-pathways/','歐洲 36 國居留'],['/zh/immigration-alliance/','移民聯盟'],['/zh/work-travel-alliance/','打工旅行']].map(([u,t])=>`<a href="${u}">${t} <span aria-hidden="true">→</span></a>`).join('')}</div>`;
const style=`<style id="visa-work-style">
#directory .vw-tabs{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0 2px}
#directory .em-grid.vw-two{grid-template-columns:repeat(2,minmax(0,1fr))}
#directory .vw-group .cd-card{position:relative}
#directory .vw-group .cd-card>span[id]{position:absolute;top:0}
#directory .vw-group .uk-group{margin:16px 0 10px}
#directory .vw-group .em-facts{border-top:0;padding-top:0}
#directory .vw-group .em-facts div+div{margin-top:5px;padding-top:5px;border-top:1px solid #f0efeb}
#directory .vw-group .em-facts div:nth-child(2) dd{color:#205c51;font-weight:600}
#directory .vw-group .cd-region{font-family:Georgia,serif}
@media(max-width:600px){#directory .em-grid.vw-two{grid-template-columns:minmax(0,1fr)}}
</style>`;
function client(){
 const box=document.getElementById('work-study'),tabs=[...box.querySelectorAll('[data-visa]')],groups=[...box.querySelectorAll('[data-visa-group]')];
 const pick=id=>{tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.visa===id)));groups.forEach(g=>{g.hidden=id!=='all'&&g.dataset.visaGroup!==id})};
 tabs.forEach(t=>t.addEventListener('click',()=>pick(t.dataset.visa)));
 addEventListener('hashchange',()=>{let el;try{el=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}if(el&&el.closest('[data-visa-group][hidden]')){pick('all');el.scrollIntoView({block:'start'})}});
}
module.exports={countries,groups,html:nav+'<div id="section-rules">'+body+'</div>'+more+style+'<script>('+client.toString()+')();</script>'};
