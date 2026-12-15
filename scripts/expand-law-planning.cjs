// 2026-12-15：法學留學院校擴充（83 所）。資料取自各校官網，未查到的寫「以官網為準」。
const fs=require('fs'),path=require('path');
const P=f=>path.join(__dirname,'..','content',f);
const a=JSON.parse(fs.readFileSync(P('law-planning.json'),'utf8'));
const T={'6.0':'60–78','6.5':'79–93','7.0':'94–101','7.5':'102–109'}; // ETS 對照
const X='500 名後';
// 組|中文|城市|英文|QS|本科|碩士|學費|成績|語言|備註|連結   語言以 = 開頭＝雅思總分(單項)，自動附托福對照
const R=`
uk2|格拉斯哥大學|格拉斯哥|University of Glasgow|80|S|法學碩士 LLM Law（1 年）|£30,390|2:1；收法學、國際關係、政治、金融背景|雅思 7.0（單項 6.5，國際法 LLM），約托福 94–101|讀國際關係、政治的也能申請|https://www.gla.ac.uk/postgraduate/taught/law/
uk2|諾丁漢大學|諾丁漢|University of Nottingham|97|E|法學碩士 LLM（12 個月）|£26,900（2027）|2:1；法學、人文或社會科學|雅思 6.5（讀寫 6.5、聽說 6.0），約托福 79–93|非法學的人文社科也收|https://www.nottingham.ac.uk/pgstudy/course/taught/master-of-laws-llm
uk2|伯明罕大學|伯明罕|University of Birmingham|68|E|法學碩士 General Law LLM（1 年）||2:1 法學學位|=6.5(6.0)|另有國際法與安全 LLM，收相關學科|https://www.birmingham.ac.uk/study/postgraduate/subjects/law-courses/general-law-llm
uk2|利茲大學|利茲|University of Leeds|77|E|國際法與全球治理 LLM（12 個月）|£29,600（2027）|2:1|=6.5(6.0)|另有國際人權法 LLM，學費相同|https://courses.leeds.ac.uk/i889/international-law-and-global-governance-llm
uk2|謝菲爾德大學|謝菲爾德|University of Sheffield|82|E|國際法與全球正義 LLM（1 年）||2:1；法學、國際關係、經濟、管理等|=6.5(6.0)|為想進公部門、國際機構的人設計|https://sheffield.ac.uk/postgraduate/taught/courses/2027/llm-international-law-and-global-justice-llm
uk2|南安普敦大學|南安普敦|University of Southampton|111|E|法學碩士 LLM（1 年）|£30,200（2027）|2:1；法學或相關學科|=7.0(6.5)|另有國際法與人權 LLM|https://www.southampton.ac.uk/courses/laws-masters-llm
uk2|艾克塞特大學|艾克塞特|University of Exeter|136|E|法學碩士 LLM（1 年）|£26,300（2027）|2:2 起，不限本科專業|按校方 B1 級別，雅思分數以官網對照表為準|非法本也能讀|https://www.exeter.ac.uk/study/postgraduate/courses/law/masteroflaws/
uk2|利物浦大學|利物浦|University of Liverpool|139|E|法學碩士 Law (General) LLM（1 年）||以官網為準|以官網為準|國際生 2027 年 8 月 23 日截止；免申請費|https://www.liverpool.ac.uk/courses/law-general-llm
uk2|約克大學|約克|University of York|158|E|法學碩士 LLM Law（1 年）|£28,200（2027）|以官網為準|以官網為準|2027 年 9 月入學|https://www.york.ac.uk/study/postgraduate-taught/courses/llm-law/
uk2|貝爾法斯特女王大學|貝爾法斯特|Queen's University Belfast|174|E|法學碩士 LLM Law（1 年）|£23,000（2027 年 1 月班）|法學 2:2，或相關學科 2:1|=6.0(5.5)|羅素集團中門檻較低|https://www.qub.ac.uk/courses/postgraduate-taught/2026/law-llm-jan/
uk2|卡迪夫大學|卡迪夫|Cardiff University|179|E|法學碩士 LLM Law（1 年）||法學 2:2|=6.5(6.0)|2027 年 9 月 27 日開學|https://www.cardiff.ac.uk/study/postgraduate/taught/courses/course/law-llm
uk3|蘭卡斯特大學|蘭卡斯特|Lancaster University|164|E|法學碩士 LLM Law（1 年）|£26,100（2027）|2:2，不限本科專業|=6.5(6.0)|非法本也能讀|https://www.lancaster.ac.uk/study/postgraduate/postgraduate-courses/law-llm/2027/
uk3|雷丁大學|雷丁|University of Reading|196|E|國際法 LLM（12 個月）|£27,450（2027/28）|2:1 法學；2:2 加 3 年相關經驗可考慮|=6.5(5.5)|9 月、2 月兩季入學|https://www.reading.ac.uk/ready-to-study/study/subject-area/law-pg/llm-international-law
uk3|薩里大學|吉爾福德|University of Surrey|246|E|法律實務 LLM（SQE 路線，1 年）|£21,500（2027）|2:1 法學；2:2 需面試|=6.5(6.0)|對準英格蘭律師考試 SQE|https://www.surrey.ac.uk/postgraduate/professional-legal-practice-sqe-pathway-llm
uk3|薩塞克斯大學|布萊頓|University of Sussex|273|E|法學碩士 LLM Law（1 年）||2:1；大陸學生均分 65–70%，看院校|=6.0(5.5)|收政治、國際關係、經濟背景|https://www.sussex.ac.uk/study/masters/courses/law-llm
uk3|亞伯丁大學|亞伯丁|University of Aberdeen|288|S|和平、安全與國際法 LLM|£23,000；自費生 £15,000（2026/27）|以官網為準|以官網為準|自費國際生減 £8,000|https://www.abdn.ac.uk/study/postgraduate-taught/degree-programmes/153/international-law-and-strategic-studies/
uk3|萊斯特大學|萊斯特|University of Leicester|314|E|法學碩士 LLM（1 年）|£20,100（2027，國際人權法）|良好的二等學位|=6.5|國際人權法國際生 2027 年 3 月 26 日截止|https://le.ac.uk/courses/law-llm/2027
uk3|布魯內爾大學|倫敦|Brunel University London|353|E|法學碩士 LLM Law|£22,320（2026/27）|2:2；法學、國際關係、政治、商科等|雅思 6.5（單項 6）；托福 90（單項 20）|收國際關係、政治背景|https://www.brunel.ac.uk/study/courses/master-of-laws-llm-law
uk3|倫敦大學伯貝克學院|倫敦|Birkbeck, University of London|354|E|法學碩士 LLM（1 年）|£22,980（2026/27）|以官網為準|=6.5(6.0)|1 月班可選|https://www.bbk.ac.uk/courses/postgraduate/law
uk3|倫敦大學城市聖喬治|倫敦|City St George's, University of London|361|E|法學碩士 LLM／國際商法 LLM||2:1 法學；其他學科可考慮|=6.5(6.0)|另有海事法、科技與法律方向|https://www.citystgeorges.ac.uk/prospective-students/courses/postgraduate/international-commercial-law-llm
uk3|東英吉利大學|諾里奇|University of East Anglia|381|E|法學碩士 LLM（1 年）|£23,850（2026/27）|2:2 法學|=6.0(5.5)|9 月、1 月兩季入學|https://www.uea.ac.uk/course/postgraduate/llm-master-of-laws
uk3|牛津布魯克斯大學|牛津|Oxford Brookes University|411|E|法學碩士 LLM|£19,300（2027/28）|2:2；法學或相關學科|以官網為準|學費在英國偏低|https://www.brookes.ac.uk/courses/postgraduate/llm-master-of-laws
uk3|肯特大學|坎特伯雷|University of Kent|415|E|國際商法 LLM（1 年）|£21,950|2:1|=6.5(5.5)|9 月、1 月入學；1 月班讀 15 個月|https://www.kent.ac.uk/courses/postgraduate/127
uk3|艾塞克斯大學|科爾切斯特|University of Essex|438|E|國際法 LLM／LLM Law（1 年）|£23,875（2027 年 1 月班，LLM Law）|2:2 法學，或法學雙主修|雅思 6.5（寫作 6.0、其他 5.5），約托福 79–93|無法學學位者須 6 個月相關經驗|https://www.essex.ac.uk/courses/PG01386/1/LLM-International-Law
uk3|鄧迪大學|鄧迪|University of Dundee|447|S|研究型法學碩士 LLM by Research|£22,660／年（2026/27）|2:1 或相關碩士|雅思 6.5（寫作 6.5、其他 6.0），約托福 79–93|左列為研究型課程要求|https://www.dundee.ac.uk/postgraduate/research/law
uk3|倫敦大學亞非學院|倫敦|SOAS University of London|458|E|國際法 LLM（1 年）|£28,950|2:1，不限法學|以官網為準|非法本也能讀，偏亞非中東議題|https://soas.ac.uk/law/programmes/llm/llmintlaw
uk3|皇家霍洛威學院|艾格姆|Royal Holloway, University of London|485|E|法學碩士 LLM Law|£25,500|以官網各國對照為準|=6.5(6.0)|倫敦大學成員|https://www.royalholloway.ac.uk/studying-here/postgraduate/law-school/llm-law/
uk3|考文垂大學|考文垂|Coventry University|X|E|法學碩士 LLM Law（1 年）|£19,500（2026/27）|2:2，不限本科專業|雅思 6.5（單項 5.5，國際商法 LLM），約托福 79–93|國際商法一年多季入學|https://www.coventry.ac.uk/course-structure/pg/cbl/international-commercial-law-llm/
uk3|班戈大學|班戈|Bangor University|X|E|法學碩士 LLM Law（1 年）||LLB 2:2；其他學科個別審核|=6.5(6.0)|1 月、5 月、9 月三季入學|https://www.bangor.ac.uk/courses/postgraduate-taught/law-llm
us|耶魯大學|紐黑文|Yale University|16|J|法學碩士 LL.M.（1 年）||法學學位，成績名列前茅|托福 100（單項 25）；新制 5.5|不要求 LSAT、GRE|https://law.yale.edu/studying-law-yale/degree-programs/graduate-programs/llm-program/llm-admission
us|康乃爾大學|綺色佳|Cornell University|16|J|法學碩士 General LL.M.（1 年）|US$87,908（2026/27）|美國以外的法學學位|須交托福或雅思，分數以官網為準|全年開支估算 US$124,989|https://www.lawschool.cornell.edu/admissions/ll-m-admissions/
us|芝加哥大學|芝加哥|University of Chicago|24|J|法學碩士 LLM（1 年）||法學學位|雅思 7.5（單項 7.0）；托福 104（新制 5）|語言要求屬美國最高一檔|https://www.law.uchicago.edu/llm/requirements
us|西北大學|芝加哥|Northwestern University|45|J|法學碩士 General LLM||美國以外的法學學位|雅思 7.5；托福 100|2027 年 1 月 15 日截止；另有兩年制 JD|https://www.law.northwestern.edu/admissions/faq/faqllm.html/
us|加州大學洛杉磯分校|洛杉磯|University of California, Los Angeles (UCLA)|49|J|法學碩士 LL.M.||法學學位|托福 100（新制 5）；雅思 7.5|校方較看重托福|https://www.law.ucla.edu/admissions/llm-admissions
us|密西根大學|安娜堡|University of Michigan|51|J|法學碩士 LLM||法學學位|雅思 7.0；托福 100（新制 5）|多數錄取者分數更高|https://michigan.law.umich.edu/admissions/apply-llm-program
us|德州大學奧斯汀分校|奧斯汀|University of Texas at Austin|72|J|法學碩士 LL.M.||法學學位|雅思 7.5（單項 7）；托福 101（單項 24）|新制托福 5（單項 4.5）|https://law.utexas.edu/master-of-laws/application-information/
us|伊利諾大學香檳分校|香檳|University of Illinois Urbana-Champaign|74|J|法學碩士 LLM||以官網為準|雅思 6.5；托福 80|語言銜接班雅思 6.0、托福 70 起|https://law.illinois.edu/academics/degree-programs/llm-program/intensive-english-llm-pathway/
us|波士頓大學|波士頓|Boston University|94|J|法學碩士 LLM（另有兩年制）||法學學位|雅思 7.0；新制托福 5.0（單項 4.5）|兩年制 LLM 雅思 5.5、托福 85 起|https://www.bu.edu/law/admissions-aid/graduate-admissions/how-to-apply/english-language-proficiency/
us|南加州大學|洛杉磯|University of Southern California|153|J|法學碩士 LLM（線上及校內）||美國以外的法學學位|線上 LLM 不設最低分，仍須交成績|校內班要求以官網為準|https://gould.usc.edu/academics/degrees/online-llm/application/
us|埃默里大學|亞特蘭大|Emory University|183|J|法學碩士 LLM||法學學位|雅思 7、托福 90；低於此須面試|申請費 US$85|https://law.emory.edu/admission/master-of-laws-llm/llm-admission.html
us|明尼蘇達大學|明尼亞波利斯|University of Minnesota|255|J|法學碩士 LL.M.|US$65,300（2026/27）|美國以外的法學學位|雅思 6.5；托福 80（新制 4.5）|雅思 7.5、托福 100 以上優先|https://law.umn.edu/academics/degree-programs/llm/how-apply
us|范德堡大學|納許維爾|Vanderbilt University|265|J|法學碩士 LL.M.||美國以外的法學學位（修讀 3 年）|不設最低分，收雅思、托福、多鄰國|線上或函授學位不收|https://law.vanderbilt.edu/llm-program/faqs/
us|維吉尼亞大學|夏洛茨維爾|University of Virginia|268|J|法學碩士 LL.M.（1 學年）||可在本國執業的法學學位|雅思各項 7.5；托福 100（新制 5）|24 學分，自選方向|https://www.law.virginia.edu/graduatestudies/llm-application-instructions
us|喬治城大學|華盛頓特區|Georgetown University|289|J|法學碩士 LL.M.（國際法研究等）||法學學位|雅思 7.5；托福 100（新制 5）|國際法課程多，國際法研究 LL.M. 只收外國律師|https://www.law.georgetown.edu/admissions-aid/graduate-admissions/llm-degree-programs/m-s-l/
us|喬治華盛頓大學|華盛頓特區|George Washington University|381|J|法學碩士 LLM（24 學分）||法學學位，或已取得本國律師資格|雅思 7.0；托福 100|學費按學分計|https://www.law.gwu.edu/llm-application-faqs
us|福坦莫大學|紐約|Fordham University|X|J|法學碩士 LL.M.||法學學位|雅思 7；托福 100（新制 4.5）；多鄰國 130|在紐約市，接紐約州律師考試方便|https://www.fordham.edu/school-of-law/admissions/llm-admissions/apply-to-the-llm-program/
ca|英屬哥倫比亞大學|溫哥華|University of British Columbia|45|C|法學碩士 LLM；普通法 LLM CL||JD 或 LLB；普通法 LLM 看 B+|雅思 7.0（讀寫 7.0）；托福 100（單項 25）|申請時要填兩位意向導師|https://allard.ubc.ca/programs/graduate-programs/master-laws-llm/program-eligibility
ca|阿爾伯塔大學|愛民頓|University of Alberta|96|C|法學碩士 LLM（論文）|CA$9,250|GPA 3.0／4.0，JD 或 LLB|雅思 7.0（單項 6.0）；托福 100（單項 25）|學費在北美很低|https://www.ualberta.ca/en/graduate-programs/master-of-laws.html
ca|蒙特婁大學|蒙特婁|Université de Montréal|162|-|全球商法 LL.M.（英語）||均分 75，或 3.0／4.3|雅思 6.5；托福 90|在法語大學讀英語課程|https://droit.umontreal.ca/en/international/business-law-in-a-global-context/faqs-frequently-asked-questions/
ca|女王大學|京士頓|Queen's University|179|C|法學碩士 LLM||JD 或 LLB，B+ 平均|以官網為準|另有政治與法律思想方向，名額少|https://law.queensu.ca/admissions/graduate/admissions-process
ca|渥太華大學|渥太華|University of Ottawa|228|C|法學碩士 LL.M.（英語／法語）||以官網為準|托福 100，雅思以官網為準|只有秋季入學|https://www.uottawa.ca/faculty-law/llmphd/admissions/frequently-asked-questions
ca|達爾豪斯大學|哈利法克斯|Dalhousie University|298|C|法學碩士 LLM（授課或論文）||GPA 3.3，法學學位|雅思 7.5；托福 100|2 月 15 日截止；要獎助須 12 月 1 日前|https://www.dal.ca/study/programs/graduate-professional/law-llm.html
ca|維多利亞大學|維多利亞|University of Victoria|370|C|法學碩士 LLM||法學學位，約 2:1|=7.0(7.0)|未通過律師考試也可申請|https://www.uvic.ca/law/graduate/llmandphdadmissions/admissionfaqs/index.php
eu|隆德大學|隆德|Lund University|71|-|國際人權法 LLM|SEK 310,000（全程）|三年制法學本科|雅思 6.5；托福 90|瑞典；英語授課|https://www.lunduniversity.lu.se/lubas/i-uoh-lu-JAMR%C3%84
eu|都柏林大學學院|都柏林|University College Dublin|100|I|法學碩士 LLM General（1 年）|€22,600|以官網為準|雅思 6.5（讀寫 6.5、其他 6.0）；托福 90|9 月、1 月入學|https://www.ucd.ie/courses/b294
eu|烏特勒支大學|烏特勒支|Utrecht University|113|-|國際公法 LLM（1 年）|€21,342（2026/27）|以官網為準|=6.5(6.0)|荷蘭；英語授課|https://uu.nl/en/masters/public-international-law
eu|洪堡大學|柏林|Humboldt-Universität zu Berlin|140|-|洪堡法學碩士 LL.M.（2 學期）|€15,000（全程）|本科 240 學分加 1 年工作經驗|雅思 5.5；托福 72|德國；英語授課，語言門檻低|https://humboldt-llm.hu-berlin.de/key-information
eu|維也納大學|維也納|University of Vienna|140|-|國際法 LL.M.（2 學期）|€6,300／學期，另訂金 €1,400|以官網為準|以官網為準|奧地利；英語授課|https://postgraduatecenter.univie.ac.at/en/internationallaw
eu|鹿特丹伊拉斯姆斯大學|鹿特丹|Erasmus University Rotterdam|148|-|國際法與歐盟法 LLM（1 年）|€21,000（2026/27）|以官網為準|以官網為準|非歐盟學生 7 月 1 日截止|https://www.eur.nl/en/master/international-and-european-union-law/facts-figures
eu|根特大學|根特|Ghent University|150|-|法學碩士 LLM||可在本國從事法律職業的法學學位|雅思 7；托福 95|比利時；英語授課|http://www.law.ugent.be/llm/faq/which-are-conditions-application
eu|格羅寧根大學|格羅寧根|University of Groningen|157|-|國際公法 LLM；國際商法 LLM（1 年）|€22,200（2026/27）|擇優錄取，以官網為準|以官網為準|2026 入學為 5 月 1 日截止|https://www.rug.nl/masters/international-commercial-law/
eu|科克大學|科克|University College Cork|220|I|法學碩士 LLM Law|€20,914|2:1 法學或同等|以官網為準|非歐盟學生最遲 6 月 15 日|https://www.ucc.ie/en/ckl14/
eu|馬斯特里赫特大學|馬斯特里赫特|Maastricht University|254|-|國際法律 LLM International Laws|€21,800（2027/28）|以官網為準|雅思 6.5（寫作 6.5）或總分 7，約托福 79–93|非歐盟學生 2027 年 5 月 1 日截止|https://www.maastrichtuniversity.nl/education/master/programmes/international-laws/admission-requirements
eu|戈爾韋大學|戈爾韋|University of Galway|275|I|國際商法 LLM；國際刑法 LLM|€21,150（2027/28）|2:1 法學|=6.5(6.0)|愛爾蘭；人權與刑事方向多|https://www.universityofgalway.ie/courses/taught-postgraduate-courses/llm-international-business-law.html
eu|蒂爾堡大學|蒂爾堡|Tilburg University|429|-|國際法與歐洲法 LLM||以官網為準|雅思 6.5（寫、說 6.0），約托福 79–93|申請費 €100|https://www.tilburguniversity.edu/education/masters-programs/international-and-european-law/application
cn|北京大學|北京|Peking University|13|-|中國法 LL.M.（英語授課）||法學學位，或本科加相關工作經驗|雅思 6.5（寫作 6.5）；托福 90|為國際學生開設；2026 入學資料|https://isd.pku.edu.cn/en/detail.php?id=749
cn|清華大學|北京|Tsinghua University|14|-|法學碩士 LLM（英語授課）||以官網為準|雅思 6.0；托福 90|限非中國籍申請|http://llm.law.tsinghua.edu.cn/ApplyNow/list.htm
cn|復旦大學|上海|Fudan University|26|-|中國商法 LL.M.（英語，2 年）|¥160,000（全程，較早公布）|以官網為準|以官網為準|學費為較早公布，申請前再核對|https://iso.fudan.edu.cn/isoenglish/8d/2f/c16952a167215/page.htm
jp|九州大學|福岡|Kyushu University|171|-|法學碩士 LL.M.（英語，12 個月）|約 ¥535,800 日圓／年（2025 簡章）|法學學位|雅思 7.0；托福 92（新制 4.5）|日本最早的全英語 LL.M.，10 月入學|https://www.law.kyushu-u.ac.jp/programsinenglish/html/programs-admissions/academic-programs/ll-m/
jp|早稻田大學|東京|Waseda University|201|-|亞洲經濟整合與法律 LL.M.||法學學位或同等法律知識|須交托福、雅思或多益，分數以官網為準|英語授課；資料為較早簡章|https://www.waseda.jp/folaw/glaw/assets/uploads/2024/07/90c18ced017c942755f335a8e407ab05.pdf
jp|慶應義塾大學|東京|Keio University|213|-|全球法律實務 LL.M.（英語）||以官網為準|不設最低分，須交托福、雅思或多益|全部課程英語授課|https://www.ls.keio.ac.jp/en/faq.html
sg|新加坡管理大學|新加坡|Singapore Management University|411|-|法學碩士 LLM（12 個月）|S$39,240（2027，含稅）|良好的法學學位；非法學看工作經驗|雅思 6.5；托福 90|2027 年 5 月 31 日截止；五個方向|https://masters.smu.edu.sg/programme/master-of-laws
th|朱拉隆功大學|曼谷|Chulalongkorn University|212|-|商法 LL.M.（國際課程）||以官網為準|建議雅思 6.0；托福 79|泰國；36 學分，英語授課|https://www.law.chula.ac.th/en/study-at-law-chula/ll-m-business-law-international/
au|莫納什大學|墨爾本|Monash University|31|A|法學碩士 LLM（1–2 年）||法學學位，按背景定學制|=6.5(6.0)|外國法本讀 2 年可補維州執業科目|https://www.monash.edu/study/courses/find-a-course/laws-l6004?international=true
au|昆士蘭大學|布里斯班|University of Queensland|40|A|法學碩士 LLM（1–1.5 年）|A$56,800|以官網為準|雅思 6.5（單項 6）；托福 87|2 月、7 月入學|https://study.uq.edu.au/study-options/programs/master-laws-5591
au|西澳大學|珀斯|University of Western Australia|77|-|法律博士 JD||本科學位，看 GPA|=7.5(7.0)|非法本可讀|https://www.uwa.edu.au/study/courses/juris-doctor
au|阿德萊德大學|阿德萊德|Adelaide University|79|A|法學碩士 LLM|A$57,100／年|法學榮譽學士或同等|=7.0(6.5)|2026 年合併後的新校|https://adelaide.edu.au/study/degrees/master-of-laws/
au|悉尼科技大學|悉尼|University of Technology Sydney|87|A|法律博士 JD（3 年）；法學碩士 LLM||JD：GPA 4.1／7 加工作經驗等；LLM：GPA 5／7|JD 雅思 6.5、托福 79；LLM 雅思 7.0、托福 94（寫作均 6.0）|JD 非法本可讀|https://www.uts.edu.au/courses/juris-doctor
au|麥考瑞大學|悉尼|Macquarie University|126|A|法律博士 JD（3 年）||均分 65（WAM），不限專業|以官網為準|國際生是否招收先問學校|https://www.mq.edu.au/study/find-a-course/courses/juris-doctor/
au|迪肯大學|墨爾本|Deakin University|227|A|法律博士 JD（3 年，線上）||以官網為準|=7.0(7.0)|官網列為線上課程，不適合要學生簽證的人|https://www.deakin.edu.au/course/juris-doctor
nz|維多利亞大學惠靈頓|惠靈頓|Victoria University of Wellington|241|N|法學碩士 LLM|NZ$46,300（2027 估算）|LLB，B 平均|以官網為準|在首都，靠近國會和最高法院|https://www.wgtn.ac.nz/study/sq/qualifications/postgraduate/master-of-laws
nz|坎特伯雷大學|基督城|University of Canterbury|257|N|法學碩士 LLM；國際法與政治 LLM|NZ$45,800（2027）；國際法與政治 NZ$39,600|LLB，B 平均（國際法與政治）|=7.0(6.5)|國際法與政治方向歡迎相關非法本|https://www.canterbury.ac.nz/study/academic-study/qualifications/master-of-laws
nz|懷卡托大學|漢密爾頓|University of Waikato|293|N|法學碩士 LLM（1 年）|NZ$45,533|以官網為準|以官網為準|有毛利與原住民法方向|https://www.waikato.ac.nz/study/qualifications/master-of-laws/
`.trim().split('\n').map(x=>x.split('|'));
const UG={E:'法學士 LLB（3 年）；分數以官網為準',S:'法學士 LLB（蘇格蘭，4 年）；分數以官網為準',I:'法學本科 BCL／LLB；分數以官網為準',A:'法學士 LLB（多為雙學位）；分數以官網為準',N:'法學士 LLB（4 年）；分數以官網為準',J:'美國法學不設本科，先讀其他本科再讀 JD',C:'多數先讀本科再讀 JD（3 年）','-':'本頁未列本科，以官網為準'};
const TAB={uk2:'英國院校',uk3:'英國院校',us:'北美院校',ca:'北美院校',eu:'歐洲院校',cn:'亞洲院校',jp:'亞洲院校',sg:'亞洲院校',th:'亞洲院校',au:'澳紐院校',nz:'澳紐院校'};
const e=s=>s.replace(/&/g,'&amp;');
const names=new Set(R.map(r=>r[1]+r[3]));
a.cards=a.cards.filter(c=>!c[4].exp26);
for(const r of R){
 if(r.length!==12)throw Error('欄數 '+r[1]+' '+r.length);
 let [g,zh,city,en,qs,ug,pg,fee,grade,lang,note,url]=r;
 const m=lang.match(/^=([\d.]+)(?:\(([\d.]+)\))?$/);
 if(m)lang=`雅思 ${m[1]}${m[2]?`（單項 ${m[2]}）`:''}，約托福 ${T[m[1]]}`;
 const none='EJSIANC'.includes(ug)&&ug!=='J'&&ug!=='C'?'':' lv-none';
 const row=(k,b,x)=>`<div class="lv-row ${k}"><b class="lv-b">${b}</b><div>${x}</div></div>`;
 const html=`<p class="ap-en">${e(en)}</p><div class="lv">`+
  row(none?'lv-none':'lv-ug','本科',`<span class="lv-n">${UG[ug]}</span>`)+
  row('lv-pg','碩士',`<span class="lv-n">${e(pg)}</span><small><b class="fee">學費 ${fee||'以官網為準'}</b></small><small>成績：${grade}</small><small>語言：${lang}</small>`)+
  row('lv-none','博士',`<span class="lv-n">博士課程及導師以官網為準</span>`)+
  `</div><p class="ap-ex"><b>重點：</b>${note}</p>`;
 a.cards.push([TAB[g],zh,city,html,{group:g,exp26:1,chips:[qs==='X'?'QS 2027 '+X:'QS 2027 第 '+qs],primary:{label:'官方說明',href:url},
  more:`<p class="cd-source">官方說明｜中文摘要</p><p><b>${e(pg)}</b><br>學費：${fee||'官方頁未查到國際生學費，以官網為準'}。成績：${grade}。語言：${lang}。${note}。</p><p class="cd-source">核對：2026-12-15。學校官方頁面的中文摘要，非官方譯文；「約托福」為 ETS 分數對照，並非學校列明的要求；QS 指 QS 2027 世界大學綜合排名。</p>`}]);
}
// 分組
const G=Object.fromEntries(a.groups.map(g=>[g.id,g]));
const mk=(id,label,desc,heroNote)=>({id,label,desc,anchor:'sec-'+id,heroNote});
Object.assign(G.uk2,{desc:'羅素集團大學，按 QS 排名'});
Object.assign(G.us,{desc:'LL.M. 一年為主，多數要法學學位'});
Object.assign(G.ca,{desc:'論文與授課型 LLM',heroNote:'雅思 6.5–7.5'});
Object.assign(G.eu,{desc:'荷蘭、愛爾蘭、比利時、德國、奧地利、瑞典'});
Object.assign(G.sg,{desc:'新加坡國立大學、新加坡管理大學'});
Object.assign(G.au,{desc:'JD 三年；LLM 一至兩年'});
Object.assign(G.nz,{desc:'LLM 一年為主'});
const order=['route','uk1','uk2','uk3','us','ca','eu','hk','mo','cn','jp','sg','th','au','nz','qual'];
G.uk3=mk('uk3','英國其他','非羅素集團，多所收 2:2','2:2 可申');
G.cn=mk('cn','中國大陸','英語授課，給國際學生','英語授課');
G.jp=mk('jp','日本','英語授課 LL.M.','英語授課');
G.th=mk('th','泰國','英語授課國際課程','英語授課');
a.groups=order.map(i=>G[i]);
const q=c=>{const m=(c[4].chips||[]).join(' ').match(/第 ?(\d+)/);return m?+m[1]:9999};
a.cards=order.flatMap(i=>{const l=a.cards.filter(c=>c[4].group===i);return ['route','qual','uk1','hk','mo'].includes(i)?l:l.sort((x,y)=>q(x)-q(y))});
const sch=a.cards.filter(c=>!['route','qual'].includes(c[4].group)),n=sch.length;
if(new Set(sch.map(c=>c[1]+c[2])).size!==n)throw Error('重複院校');
a.intro=a.intro.replace(/\d+ 所大學/,n+' 所大學').replace('核對 2026-12-14','核對 2026-12-15').replace('；非法本看香港、澳洲 JD；','；非法本看香港、澳洲 JD，或英國不限專業的 LLM；');
a.summaryZh=a.summaryZh.replace(/等 \d+ 所大學/,`等 ${n} 所大學`);
a.dir.subtitle=a.dir.subtitle.replace(/\d+ 所大學/,n+' 所大學');
a.updated='2026-12-15';
fs.writeFileSync(P('law-planning.json'),JSON.stringify(a,null,1)+'\n');
// hero 色塊數目在 content/hero-facts.json 單獨維護
console.log(n);
