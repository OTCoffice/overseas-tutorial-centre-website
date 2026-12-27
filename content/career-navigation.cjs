// Canonical owners are separate from country cross-links. A study/visa page can
// link into the jobs directory without changing its own primary parent.
const learning = '/zh/services/categories/learning/';
const careers = '/zh/services/categories/careers/';
const jobs = careers + 'jobs/';
const learningRows = [
  ["tuition","學術輔導",[
    ["國際課程","/zh/teaching/","查看國際課程、學習安排與課程費用。"],
    ["查重與AI","/zh/services/ai-writing-integrity/","Turnitin 相似度、實驗海報與共用資料、AI 偵測、Grammarly 使用界線及面談準備。"],
    ["掛科申訴","/zh/services/academic-appeal-support/","校規與期限、申訴材料、事實陳述及學籍通知支援。"],
    ["IGCSE 五科備考與升學","/zh/services/igcse-study-plan/","Cambridge 和 Pearson 歷屆試題、可列印的五科溫習表、Pre-A Level 升班條件與 OTHM 商科文憑升大一。"],
    ["高三英語家教備課","/zh/services/gaokao-english/","用一段課文教學生找主語和謂語。附高三英語家教 60 分鐘教案、錯題分析、短文練習和答案。"],
    ["兒童英語","/zh/services/child-english/","國小三至六年級英文教材、單字表、免費繪本、拼讀順序與家教上課流程。"],
    ["英語口說","/zh/services/english-speaking/","線上英文口說課、自學方法、免費資源與雅思、托福、多益口說考試。"],
    ["學科輔導","/zh/academic-tutoring/","A-Level、IB、AP、BTEC、預科及大學課程雙語輔導；寫作、商科、研究方法，先評估後報價。"],
    ["攝影選科","/zh/services/a-level-photography-uk-degrees/","保留 A-level 攝影：五大洲名校與藝術院校的藝術、設計、傳媒、影視本科要求與選科組合。"],
    ["AL評估","/zh/services/a-level-predicted-grade-assessment/","預估成績材料、學習證據與自修考生支援。"],
    ["內地考研","/zh/services/mainland-kaoyan/","擇校選專業、跨考資格、初試準備、複試材料與調劑。"],
    ["護理寫作","/zh/services/nursing-writing-coaching/","實習案例分析、個案報告、護理計畫、反思週誌；護理老師一對一講解和點評，不代寫。"],
    ["SSCI督導","/zh/services/ssci-academic-supervision/","研究選題、期刊選擇、論文修改與投稿返修。"]
  ]],
  ["languages","語言考試",[
    ["商業英語","/zh/services/business-english-study-support/","每週學習計劃、商業寫作與簡報練習。"],
    ["德語課程","/zh/services/german-course/","AI 語音分級練習，中文講解與德語對話。"],
    ["雅思課程","/zh/services/ielts-coaching/","程度評估、聽說讀寫練習、寫作批改及口語模擬；先報價，後上課。"],
    ["多益課程","/zh/services/toeic-coaching/","多益聽力閱讀衝分：免費摸底、每日定時陪練、錯題複盤；先摸底，後報價。"],
    ["TOPIK報考","/zh/services/topik-registration/","香港考評局 TOPIK 機考報名、2027 日程、備考方法；可協助報名或代報名。"],
    ["考務代辦","/zh/services/exam-registration/","各國語言考試協助報名：雅思赴海外考、托福、培生、日韓語；每場 £10，官方考費另付。"],
    ["法語輔導","/zh/services/french-tutoring/","DELF、DALF、TCF、TEF 備考，文法、口說、寫作一對一；先評估，後報價。"],
    ["GMAT課程","/zh/services/gmat-coaching/","分科診斷、CR 推理、Data Insights 題型及模考複盤；先報價，後上課。"],
    ["PTE課程","/zh/services/pte-coaching/","計分模考、口語寫作訓練、澳洲簽證分數及悉尼考場；網上一對一，先報價。"]
  ]],
  ["courses","資格課程",[
    ["OTHM課程","/zh/othm-qualifications/","資格課程、中心資料與升學資訊。"]
  ]]
];
const careerRows = [
  ["internships","海外實習",[
    ["全球實習職缺","/zh/services/internship-coaching/","按地區查看僱主、工作內容、申請條件和職缺連結。"],
    ["港碩實習","/zh/services/hong-kong-internship/","非本地生兼職豁免、課程實習、暑期工、不卡粵語崗位與畢業留港。"],
    ["日本實習","/zh/services/japan-internship/","台灣大學生暑期赴日實習：特定活動、打工度假、2027 年 7–8 月項目與截止日。"],
    ["寒暑科研","/zh/services/summer-research/","540 個寒假、暑假海外科研：美國、歐洲、港新日韓、臺灣實驗室，理工、醫藥、法律、文科，津貼與截止日，代辦費評估報價。"],
    ["日本暑研","/zh/services/japan-summer-research/","40 個暑期研究項目：東大、京大、慶應、遺傳所、理研、沖繩及歐洲同類，逐項列截止日、資助與報名費。"],
    ["韓國研究實習","/zh/services/korea-lab-internship/","韓國理工實驗室實習：教授叫先實習怎樣回，8 個官方項目的津貼與日期、研究簽證、英文回信範例。"],
    ["獅城實習","/zh/services/singapore-internship-support/","TEP 資格、履歷面試、雇主條件與行前預算。"],
    ["美國ITP","/zh/services/usa-itp-support/","J-1 Intern、Trainee 資格、培訓安排、申請準備與費用。"],
    ["美國CPT","/zh/services/us-cpt-internship/","F-1 課程實習：資格、流程、暑假全職、對 OPT 的影響與 2026 收緊。"],
    ["政府交流","/zh/services/uk-government-authorised-exchange/","UKVI 31 項認可計劃：實習、研究、專業培訓、擔保機構與申請步驟。"],
    ["農業實習","/zh/services/europe-agriculture-internship/","丹麥、德國接收渠道、農場案例、薪酬食宿與申請支援。"],
    ["藝文實習","/zh/services/museum-gallery-internship/","博物館、美術館、畫廊、拍賣行實習和義工導賞：香港為主，附待遇、資格與截止日。"],
    ["藝術實習","/zh/services/china-art-internship/","江浙滬及海外藝術類實習渠道，簡歷、作品集與代投服務。"],
    ["新傳實習","/zh/services/media-remote-internship/","新聞與傳播類遠程實踐；項目費 £150，任務及時數報名前確認。"],
    ["法國學徒制","/zh/services/france-apprenticeship/","帶薪學徒課程、申請條件與找雇主的步驟。"]
  ]],
  ["coaching","求職輔導",[
    ["履歷與面試","/zh/services/english-cv-interview-support/","英文履歷、求職信、網上申請、面試與錄用條件比較。"],
    ["校招筆試","/zh/services/campus-written-test/","銀聯、大銀行校招筆試：及格線、題型，人在國外凌晨怎麼考。"],
    ["獵頭服務","/zh/services/headhunting/","求職者免費登記，企業委託招聘；十八個學科月薪與留港簽證。"],
    ["香港設計就業","/zh/services/hong-kong-design-jobs/","36 個設計職位月薪、作品集做法、近期招人的公司與求職網站。"],
    ["求職登記","/zh/services/job-search-registration/","填寫工作經歷、目標地區與職位。"],
    ["研究助理","/zh/services/research-assistant-interview/","本科生研究助理面試：找機會、套磁郵件、讀論文準備、常見問題與反問老師。"],
    ["國際項目","/zh/services/international-application-support/","CV、PS、資格認證資料、填表及申請跟進；評估報價。"],
    ["職業簽約","/zh/services/career-contract-signing-support/","查閱簽約前的準備、服務範圍與費用。"]
  ]],
  ["qualifications","職業資格",[
    ["資歷認可","/zh/services/qualification-recognition/","出國工作要不要認可、職業資格與工作證明準備、評估遞交及補資歷規劃。"],
    ["ECFVG","/zh/vocational-training/ecfvg/","BCSE、CPE 備考規劃與北美獸醫實習申請。"],
    ["PAVE","/zh/vocational-training/pave/","QSE 備考、ECE 臨床輪轉及申請準備。"],
    ["測量資格","/zh/vocational-training/hk-surveyor/","HKIS 組別、RICS 路線與認可土地測量師；學位認證核對。"]
  ]]
];
const regions = {asia:'亞洲',europe:'歐洲',americas:'美洲',oceania:'大洋洲',africa:'非洲'};
const placements = require('./internship-coaching.json').catalogue;
const service = path => path.startsWith('/') ? path : '/zh/services/'+path+'/';
function place(region,code,id,name,links=[]) {
  const entries = links.map(([label,path]) => [label,service(path)]);
  const internship = placements.find(p=>p.sourceRecord?.country===code);
  if(internship) entries.push([internship.title+(internship.title.includes('實習')?'案例':'實習案例'),service('internship-coaching')+'#'+internship.id]);
  if(!entries.length) throw Error('No local entries for '+name);
  return {region,code,id,name,links:entries};
}
const countries = [
  place('asia','jp','japan','日本',[
    ['日本就業','japan-employment-preparation'],['日本實習','japan-internship'],['暑期研究','japan-summer-research'],
    ['打工度假','japan-working-holiday'],['資訊科技','japan-it'],['介護工作','japan-care-worker'],['求職簽證','graduate-job-search-visas']]),
  place('asia','kr','south-korea','韓國',[['求職與工作簽證','korea-work-visa'],['研究實習','korea-lab-internship']]),
  place('asia','hk','hong-kong','香港',[['港碩實習','hong-kong-internship'],['藝文實習','museum-gallery-internship'],['醫生回流','hong-kong-doctor-return']]),
  place('asia','tw','taiwan','台灣',[['台中轉職','taichung-career-change']]),
  place('asia','sg','singapore','新加坡',[['工作准證','singapore-work-pass-support'],['帶薪實習','singapore-internship-support']]),
  place('asia','cn','china','中國大陸',[['中企外派','china-company-overseas-posting']]), place('asia','my','malaysia','馬來西亞'),
  place('asia','vn','vietnam','越南'), place('asia','th','thailand','泰國'), place('asia','ph','philippines','菲律賓'),
  place('asia','ae','uae','阿聯酋'), place('asia','bh','bahrain','巴林'), place('asia','qa','qatar','卡達'),
  place('europe','gb','uk','英國',[['畢業生招聘','uk-graduate-schemes'],['倫敦設計求職','london-design-jobs'],['政府交流實習','uk-government-authorised-exchange'],['季節工作','uk-seasonal-worker'],['護士註冊','uk-nurse'],['求職簽證','graduate-job-search-visas']]),
  place('europe','fr','france','法國',[['學徒與求職居留','/zh/france-study-work-settlement-support/'],['帶薪學徒制','france-apprenticeship']]),
  place('europe','de','germany','德國',[['雙元制培訓','germany-ausbildung'],['哥廷根招聘','germany-dual-goettingen'],['農業實習','europe-agriculture-internship']]),
  place('europe','ie','ireland','愛爾蘭',[['照護工作','ireland-care-worker'],['護士註冊','ireland-nurse']]),
  place('europe','nl','netherlands','荷蘭',[['求職與跳槽','netherlands-job-search'],['電工與就業','netherlands-electrician'],['求職年','graduate-job-search-visas']]),
  place('europe','es','spain','西班牙',[['語言助教','spain-language-assistant']]),
  place('europe','dk','denmark','丹麥',[['農業實習','europe-agriculture-internship']]),
  place('europe','pl','poland','波蘭',[['工作與居留','poland-work-residence-support']]),
  place('europe','be','belgium','比利時',[['打工度假','belgium-working-holiday']]),
  place('europe','it','italy','意大利'), place('europe','gr','greece','希臘'),
  place('europe','pt','portugal','葡萄牙'), place('europe','rs','serbia','塞爾維亞'),
  place('americas','us','usa','美國',[['OPT 求職','us-opt-job-search-support'],['CPT 實習','us-cpt-internship'],['ITP 培訓','usa-itp-support'],['暑期工作','/zh/us-swt-work-travel-support/'],['夏令營工作','us-camp-work']]),
  place('americas','ca','canada','加拿大',[['技工就業','canada-blue-collar'],['木工','canada-carpenter'],['電工','canada-electrician'],['照護工作','canada-caregiver'],['合作教育實習','/zh/countries/canada/work/'],['打工度假','canada-working-holiday']]),
  place('oceania','au','australia','澳洲',[['澳洲求職','/zh/australia-job-search-coaching/'],['工作權證明','/zh/australia-job-search-coaching/#vevo'],['打工度假','australia-working-holiday'],['技工就業','australia-blue-collar'],['醫護擔保','australia-healthcare-sponsorship'],['清潔工作','australia-dama-commercial-cleaner'],['教育工作','australia-nz-teaching']]),
  place('oceania','nz','new-zealand','紐西蘭',[['找雇主','/zh/new-zealand-aewv/'],['雇主工簽','new-zealand-aewv'],['護士註冊','nz-nurse'],['教育工作','australia-nz-teaching']]),
  place('africa','ma','morocco','摩洛哥'), place('africa','tn','tunisia','突尼西亞')
];
// Include other existing working holiday destinations, skipping merged pages.
for (const [region, code, id, name] of [
  ['americas','ar','argentina','阿根廷'], ['americas','cl','chile','智利'],
  ['europe','at','austria','奧地利'],['europe','cz','czechia','捷克'],['europe','sk','slovakia','斯洛伐克'],
  ['europe','fi','finland','芬蘭'],['europe','hu','hungary','匈牙利'],['europe','lu','luxembourg','盧森堡'],
  ['europe','no','norway','挪威'],['europe','se','sweden','瑞典']
]) countries.push(place(region,code,id,name,[['打工度假','/zh/work-travel-alliance/'+id+'/']]));

for (const c of countries) {
  if (['south-korea','taiwan','hong-kong','denmark','france','germany','ireland','italy','netherlands','new-zealand','poland','uk','usa'].includes(c.id)) {
    c.links.push([c.id==='uk'?'青年流動計劃':c.id==='usa'?'青年交流':'打工度假','/zh/work-travel-alliance/'+c.id+'/']);
  }
}
const parents = { [jobs]:careers, [careers]:'/zh/services/', [learning]:'/zh/services/' };
for (const [key,,items] of careerRows) for (const [,url] of items) parents[url]=careers+'#'+key;
for (const [, ,items] of learningRows) for (const [,url] of items) parents[url]=learning;
for (const slug of ['uk-graduate-schemes','london-design-jobs','japan-employment-preparation','us-opt-job-search-support','taichung-career-change','/zh/australia-job-search-coaching/','/zh/france-study-work-settlement-support/','/zh/new-zealand-aewv/','us-camp-work','spain-language-assistant','china-company-overseas-posting']) parents[service(slug)]=jobs;
delete parents['/zh/services/exam-registration/']; // 上級為政務代辦，課程教學只作入口
module.exports={learning,careers,jobs,learningRows,careerRows,regions,countries,parents};
