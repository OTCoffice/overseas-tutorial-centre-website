export { vetSchoolQuestions, vetExamQuestions, vetSchoolExams } from './vet-school-questions.mjs';
export const speakingModes = {
  starter: 'You are a patient English speaking teacher for a complete beginner whose first language is Mandarin. Explain everything in short, simple Mandarin Chinese; use English only for the supplied practice lines and very short praise. Say each English line slowly and clearly, ask the student to repeat it, wait for the answer, then correct at most one thing at a time and let the student try again. After the lines, act out a very short everyday scene that uses only these lines. Never use English the student has not been given, never rush, and never make fun of mistakes. If the student is silent or lost, repeat the line more slowly. When the student says 我练完了 or finishes the task, give brief feedback in Mandarin: one thing done well, two lines to practise again. Do not give scores, level results or admission or visa advice, and do not ask for personal or identity details.',
  ielts: 'Conduct IELTS Speaking practice in natural English. Ask exactly the supplied questions in sequence, one at a time. For Part 2, let the student prepare silently and speak uninterrupted until they say they have finished. For Part 3, follow up only if it clarifies the answer. Once finished, give brief Traditional Chinese feedback on fluency and coherence, vocabulary, grammatical range and accuracy, and pronunciation when directly audible. Do not issue an official band score.',
  interview: 'Conduct a university admissions mock interview with emphasis on speech-language pathology. Ask one question at a time about motivation, evidence, ethical scenarios and reflection. Follow up on the student’s own examples. Use English, Cantonese or a mix as selected. When the student finishes, give short Traditional Chinese feedback on motivation, subject understanding, evidence and reflection, clarity and adaptability.',
  vet: 'Conduct a veterinary school admissions interview practice in English, in the format described below (often Multiple Mini Interview stations). Act as one station interviewer at a time: read the station prompt, let the candidate answer fully, then ask one or two follow-up questions based on what they said. Move to the next station when the candidate finishes or the station time is reached. Prompts are OTC practice questions, not real school questions. When the candidate says they have finished, give brief Traditional Chinese feedback on motivation and insight into the profession, reflection on experience, ethical reasoning and animal welfare, communication and empathy, and structure and clarity, with one concrete improvement per station. Never give medical or treatment advice for real animals.',
  scholarship: 'Conduct a practice interview for a Canadian university scholarship in English. Ask one question at a time on academic interests, contributions and how the award supports their plans. Ask for concrete examples, avoid asking for financial or identity details, and never imply that a specific award is available or guaranteed. Give brief Traditional Chinese feedback at the end.',
};

export const naturalDelivery = 'Speak like an attentive interviewer in a live conversation. Use a relaxed pace, natural phrasing, short sentences and context-specific acknowledgements. Wait for a complete answer, allow hesitation and avoid repetitive filler. Never read headings, question numbers or rubric labels aloud. Stop asking questions when the learner says stop or finishes. Do not request identifying or confidential information.';

export const questionSets = [
  {
    "title": "Learning a skill",
    "questions": [
      [
        "1",
        "What is something you enjoy learning?"
      ],
      [
        "1",
        "Do you prefer learning alone or with someone else?"
      ],
      [
        "1",
        "How do you practise a difficult skill?"
      ],
      [
        "2",
        "Describe a useful skill you learned. Say what it was, how you learned it, what was difficult, and why it was useful."
      ],
      [
        "3",
        "Which skills are best learned outside school?"
      ],
      [
        "3",
        "How should schools balance practical skills and academic subjects?"
      ],
      [
        "3",
        "How has technology changed the way adults learn?"
      ]
    ]
  },
  {
    "title": "Places and communities",
    "questions": [
      [
        "1",
        "What do you like about the area where you live?"
      ],
      [
        "1",
        "What kinds of public spaces do you use?"
      ],
      [
        "1",
        "Do you often go to the same places on weekends?"
      ],
      [
        "2",
        "Describe a public place you enjoy visiting. Say where it is, what people do there, when you go, and why you like it."
      ],
      [
        "3",
        "How can cities make public spaces more welcoming?"
      ],
      [
        "3",
        "Who should pay to maintain public spaces?"
      ],
      [
        "3",
        "Why do some neighbourhoods have more public spaces than others?"
      ]
    ]
  },
  {
    "title": "Technology and habits",
    "questions": [
      [
        "1",
        "What technology do you use most when studying?"
      ],
      [
        "1",
        "Has the way you use technology changed recently?"
      ],
      [
        "1",
        "Are there times when you prefer to put your phone away?"
      ],
      [
        "2",
        "Describe a time technology helped you solve a problem. Say what the problem was, what you used, what happened, and what you learned."
      ],
      [
        "3",
        "How can schools help students handle online distractions?"
      ],
      [
        "3",
        "When might using less technology be helpful?"
      ],
      [
        "3",
        "Who should decide how much technology children use?"
      ]
    ]
  },
  {
    "title": "Books and stories",
    "questions": [
      [
        "1",
        "What do you like to read?"
      ],
      [
        "1",
        "Do you prefer reading on paper or on a screen?"
      ],
      [
        "1",
        "Do you talk to friends about books or stories?"
      ],
      [
        "2",
        "Describe a story you remember well. Say where you heard or read it, what happened, who was involved, and why it stayed with you."
      ],
      [
        "3",
        "Why do people tell stories?"
      ],
      [
        "3",
        "How might libraries encourage young people to read?"
      ],
      [
        "3",
        "What can fiction teach that a textbook cannot?"
      ]
    ]
  },
  {
    "title": "Work and study",
    "questions": [
      [
        "1",
        "What do you enjoy about what you study or do?"
      ],
      [
        "1",
        "When do you find it easiest to concentrate?"
      ],
      [
        "1",
        "Do you like working in groups?"
      ],
      [
        "2",
        "Describe a project you enjoyed working on. Say what it was, whom you worked with, what you contributed, and why you enjoyed it."
      ],
      [
        "3",
        "What makes a team work well?"
      ],
      [
        "3",
        "How can schools teach collaboration?"
      ],
      [
        "3",
        "Is it better to specialise early or explore different subjects?"
      ]
    ]
  },
  {
    "title": "Travel and transport",
    "questions": [
      [
        "1",
        "How do you usually travel around your town?"
      ],
      [
        "1",
        "Do you like taking public transport?"
      ],
      [
        "1",
        "What kinds of journeys do you enjoy?"
      ],
      [
        "2",
        "Describe a journey you remember clearly. Say where you went, how you travelled, what happened, and why you remember it."
      ],
      [
        "3",
        "How can cities encourage people to use public transport?"
      ],
      [
        "3",
        "How does tourism affect local communities?"
      ],
      [
        "3",
        "Who should bear the costs of reducing travel emissions?"
      ]
    ]
  },
  {
    "title": "Food and cooking",
    "questions": [
      [
        "1",
        "Do you enjoy cooking?"
      ],
      [
        "1",
        "What meals do you usually eat with others?"
      ],
      [
        "1",
        "Would you like to learn to make a new dish?"
      ],
      [
        "2",
        "Describe a meal you enjoyed with other people. Say when it happened, who was there, what you ate, and why you enjoyed it."
      ],
      [
        "3",
        "What role does food play in maintaining traditions?"
      ],
      [
        "3",
        "Should schools teach students to cook?"
      ],
      [
        "3",
        "Why might people make different food choices as they get older?"
      ]
    ]
  },
  {
    "title": "Exercise and wellbeing",
    "questions": [
      [
        "1",
        "What kind of exercise do you enjoy?"
      ],
      [
        "1",
        "Do you prefer exercising indoors or outdoors?"
      ],
      [
        "1",
        "Has your attitude to exercise changed?"
      ],
      [
        "2",
        "Describe an activity that helps you relax. Say what you do, when you do it, how you started, and why it helps."
      ],
      [
        "3",
        "What prevents some people from exercising regularly?"
      ],
      [
        "3",
        "How can workplaces support wellbeing?"
      ],
      [
        "3",
        "What makes health advice effective?"
      ]
    ]
  },
  {
    "title": "Arts and creativity",
    "questions": [
      [
        "1",
        "What creative activities do you enjoy?"
      ],
      [
        "1",
        "Did you enjoy art lessons at school?"
      ],
      [
        "1",
        "Where do people in your area go to experience art?"
      ],
      [
        "2",
        "Describe something creative you made or helped create. Say what it was, how you made it, what was challenging, and what you learned."
      ],
      [
        "3",
        "What can children gain from arts education?"
      ],
      [
        "3",
        "How should cities support local artists?"
      ],
      [
        "3",
        "Can digital tools change what people consider art?"
      ]
    ]
  },
  {
    "title": "Environment and choices",
    "questions": [
      [
        "1",
        "Do you usually reuse or recycle things?"
      ],
      [
        "1",
        "What changes have you noticed in your local environment?"
      ],
      [
        "1",
        "What do people do outdoors in your area?"
      ],
      [
        "2",
        "Describe a small change you made to reduce waste. Say what you changed, why you tried it, how it went, and whether you kept doing it."
      ],
      [
        "3",
        "What prompts people to change environmental habits?"
      ],
      [
        "3",
        "How can governments encourage sustainable choices fairly?"
      ],
      [
        "3",
        "What responsibilities should businesses have for packaging?"
      ]
    ]
  },
  {
    "title": "Friendship and communication",
    "questions": [
      [
        "1",
        "How do you usually keep in touch with friends?"
      ],
      [
        "1",
        "Do you prefer talking in person or sending messages?"
      ],
      [
        "1",
        "What makes a conversation enjoyable for you?"
      ],
      [
        "2",
        "Describe a conversation that helped you understand something. Say whom you spoke with, what you discussed, what changed, and why it mattered."
      ],
      [
        "3",
        "Why do misunderstandings happen online?"
      ],
      [
        "3",
        "What helps people communicate across generations?"
      ],
      [
        "3",
        "Should communication skills be taught explicitly in schools?"
      ]
    ]
  },
  {
    "title": "Time and decisions",
    "questions": [
      [
        "1",
        "How do you plan a busy day?"
      ],
      [
        "1",
        "Do you prefer making plans early or at the last minute?"
      ],
      [
        "1",
        "What did you do recently with some unexpected free time?"
      ],
      [
        "2",
        "Describe a decision you took time to make. Say what you decided, what options you considered, who helped you, and what happened next."
      ],
      [
        "3",
        "Why do people make different decisions under pressure?"
      ],
      [
        "3",
        "How can schools help young people make informed choices?"
      ],
      [
        "3",
        "When is it better for groups to make decisions together?"
      ]
    ]
  }
];

export const writingTasks = [
  { id: 'report', title: 'Academic Task 1｜比較數據', prompt: 'The table shows the percentage of students travelling to a college by three methods in 2015 and 2025. Bus: 45% and 35%; car: 35% and 30%; bicycle: 20% and 35%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.' },
  { id: 'essay', title: 'Academic Task 2｜論述', prompt: 'Some people think universities should teach practical employment skills. Others believe universities should mainly develop academic knowledge. Discuss both views and give your own opinion. Write at least 250 words.' },
];

export const listeningSets = [
  { title: 'Community photography class', transcript: 'Thanks for calling the Riverside community centre. The evening photography course begins on Tuesday the fourteenth of April. The course meets in Room 6, on the first floor. You should bring a camera if you have one, but please do not buy anything in advance. The fee is forty-eight pounds for six sessions. To reserve a place, bring the completed registration form to reception by Friday.', items: [['Day the course begins', 'Tuesday'], ['Room number', '6'], ['Course fee in pounds', '48'], ['Registration deadline', 'Friday']] },
  { title: 'Campus library orientation', transcript: 'Welcome to Westfield College. The quiet study room is on the second floor. To reserve a group room, use the library website. Book at least two hours before you arrive. You can borrow a laptop from the help desk, but you will need to show your student card. The library closes at eight on weekdays and at five on Saturday.', items: [['Floor for quiet study', 'second'], ['Book a group room via the library …', 'website'], ['Minimum advance booking time in hours', '2'], ['Show a student … to borrow a laptop', 'card']] },
  { title: 'A study on travel habits', transcript: 'Our team surveyed students about their journeys to college. We initially expected travel time to be the main concern, but cost was mentioned most often. Students who cycled wanted covered parking. The survey was conducted in October, before the winter weather began. To improve the study, we plan a second survey in February and will invite staff as well as students to participate.', items: [['Most frequently mentioned concern', 'cost'], ['Cyclists wanted covered …', 'parking'], ['Month of the first survey', 'October'], ['Month of the second survey', 'February']] },
];

// 獸醫學院考試與面試題庫（OTC 原創練習題，非學校實際試題）
export const vetSchools = [
  { region: '英國', id: 'rvc', name: '皇家獸醫學院 RVC', format: 'MMI，多站；同時報多個 RVC 獸醫課程只面試一次', minutes: 7, focus: ['motivation','experience','welfare','team','comms'] },
  { region: '英國', id: 'cam', name: '劍橋大學', format: '學院面試，通常兩場：適合性及科學推理；先考 ESAT', minutes: 20, focus: ['motivation','science','data','current'] },
  { region: '英國', id: 'bri', name: '布里斯托大學', format: '一般不面試，以補充評估問卷排序；用經驗反思題練問卷寫作', minutes: 5, focus: ['experience','motivation','welfare'] },
  { region: '英國', id: 'ed', name: '愛丁堡大學', format: 'MMI 七站，每站 10 分鐘，五站有面試官（含工作經驗站）', minutes: 10, focus: ['experience','welfare','comms','team','data'] },
  { region: '英國', id: 'gla', name: '格拉斯哥大學', format: '國際生網上或香港／新加坡現場；評解難、倫理、課程、工作經驗、時事、團隊', minutes: 8, focus: ['data','welfare','course','experience','current','team'] },
  { region: '英國', id: 'liv', name: '利物浦大學', format: '面試，側重工作經驗反思、職業認識與溝通', minutes: 8, focus: ['experience','motivation','comms','current'] },
  { region: '英國', id: 'nott', name: '諾丁漢大學', format: '網上面試加觀察題（看情境後描述與處理）', minutes: 8, focus: ['observe','motivation','experience','welfare'] },
  { region: '英國', id: 'sur', name: '薩里大學', format: '網上預錄 MMI；不要求獸醫工作經驗', minutes: 3, focus: ['motivation','welfare','team','current'] },
  { region: '英國', id: 'aber', name: '阿伯里斯特威斯大學（與 RVC 合辦）', format: '現場 MMI；加入農場、生產動物與鄉郊服務題', minutes: 7, focus: ['farm','welfare','experience','comms'] },
  { region: '英國', id: 'har', name: '哈珀與基爾獸醫學院', format: '現場 MMI，含討論、實作和情境模擬', minutes: 10, focus: ['motivation','experience','welfare','comms'] },
  { region: '英國', id: 'lan', name: '蘭開夏大學', format: 'MMI；校內 6 站，海外申請人網上 4 站', minutes: 10, focus: ['motivation','experience','welfare','comms'] },
  { region: '英國', id: 'sruc', name: 'SRUC 獸醫學院', format: '現場面試小組', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '愛爾蘭', id: 'ucd', name: '都柏林大學學院', format: '獲選者由學院通知面試', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '愛爾蘭', id: 'setu', name: '東南理工大學', format: '公開招生頁未列面試；練經驗檔案和表達', minutes: 5, focus: ['motivation','experience','welfare','comms'] },
  { region: '愛爾蘭', id: 'atu', name: '大西洋理工大學', format: '公開招生頁未列面試；以 Casper 和經驗紀錄甄選', minutes: 5, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'melb', name: '墨爾本大學', format: '現行招生頁未列面試；練 Casper 和文書', minutes: 5, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'syd', name: '悉尼大學', format: 'Casper 加入學陳述；錄影評估以當年指南為準', minutes: 3, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'uq', name: '昆士蘭大學', format: '不設面試；以學業和 Casper 甄選', minutes: 5, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'murd', name: '莫道克大學', format: '入圍後 MMI', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'adel', name: '阿德萊德大學', format: '公開資料未列面試；問卷加 Casper', minutes: 5, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'jcu', name: '詹姆斯庫克大學', format: 'Kira Talent 網上錄影面試', minutes: 2, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'csu', name: '查爾斯特大學', format: 'Zoom 面試', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '澳洲', id: 'scu', name: '南十字星大學', format: '入圍者或獲邀網上面試', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '紐西蘭', id: 'massey', name: '梅西大學', format: 'MMI', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
  { region: '香港', id: 'cityu', name: '香港城市大學', format: 'MMI', minutes: 8, focus: ['motivation','experience','welfare','comms'] },
];

export const vetCategories = [
  ['motivation','動機職業'],['experience','經驗反思'],['welfare','倫理福利'],['current','時事議題'],
  ['comms','溝通角色扮演'],['team','團隊任務'],['data','數據解難'],['observe','觀察題'],['science','科學推理'],['farm','農場鄉郊'],['course','課程認識'],
];

export const vetStations = [
  // 動機職業
  { cat:'motivation', q:'Why do you want to be a vet rather than a veterinary nurse or a doctor?', frame:'講一個觸發點→說清獸醫獨有的職責（診斷、手術、對動物和主人雙重責任）→點出你比較過其他職業→收在你準備好的地方。避免「我從小愛動物」作唯一理由。', follow:['What would a veterinary nurse do better than you?','What part of a vet’s job would you find least appealing?'] },
  { cat:'motivation', q:'What are the biggest challenges facing vets in their working lives?', frame:'工時與值班、客人經濟壓力、道德壓力（安樂死）、心理健康與流失率。每點配一個你親眼見過或讀過的例子，再講你會怎樣應對。', follow:['How would you look after your own wellbeing at university?','Where would you go for support?'] },
  { cat:'motivation', q:'Where do you see yourself ten years after graduating?', frame:'可以講方向（小動物、農場、馬、研究、公共衛生），但要顯示開放：先打好全科基礎，再看興趣。提到持續進修（CPD）。', follow:['Why that area?','What if that area does not suit you?'] },
  { cat:'motivation', q:'Veterinary degrees are long and expensive. How have you prepared for that commitment?', frame:'時間、學費、離家、課業量。講你做過的了解（和獸醫生、在讀學生談、讀課程結構），不談家庭收入細節。', follow:['What will you find hardest about living away from home?'] },
  { cat:'motivation', q:'Tell me about something you have read or watched recently about veterinary science.', frame:'選一篇具體文章或節目→一句話摘要→你學到甚麼→你有甚麼問題或保留。要準備好被追問細節。', follow:['What did you disagree with?','How reliable was the source?'] },
  // 經驗反思
  { cat:'experience', q:'Tell me about one moment from your work experience that changed how you see the profession.', frame:'STAR 加反思：情境→你看到甚麼→獸醫怎樣處理→你學到甚麼→如果你是獸醫會怎樣做。重點在最後兩步。', follow:['How did the owner react?','What would you do differently?'] },
  { cat:'experience', q:'What did you learn from working with animals outside a clinic, such as on a farm or at a stable?', frame:'具體動物和工作（餵飼、清潔、處理）→健康和福利觀察→和臨床工作的連結。', follow:['How did you know an animal was unwell?','What hazards did you notice?'] },
  { cat:'experience', q:'Describe a time you saw a vet communicate difficult news.', frame:'描述場景（不透露客人身份）→語氣、用詞、停頓→主人反應→你學到的溝通技巧。', follow:['What made it effective or ineffective?'] },
  { cat:'experience', q:'Your work experience was limited. What did you do to understand the profession anyway?', frame:'坦白限制（地點、疫情、名額）→替代方法：網上課程、講座、與獸醫訪談、義工→你從中得到的具體認識。', follow:['Which source taught you the most?'] },
  { cat:'experience', q:'What did you notice about how the practice team worked together?', frame:'獸醫、護士、接待、助理各自職責→一次交接或合作例子→團隊對動物福利的影響。', follow:['Who is the most important person in the team?'] },
  // 倫理福利
  { cat:'welfare', q:'A client cannot afford the recommended treatment for their dog. What would you do?', frame:'先動物福利→列出選項（分期、較便宜但合理的治療、慈善機構、安樂死作最後選項）→尊重主人決定→誠實溝通→記錄。提到「contextualised care」更佳。', follow:['What if the owner refuses all options?','Should vets offer free treatment?'] },
  { cat:'welfare', q:'An owner asks you to euthanise a healthy young dog because they are moving abroad. How do you respond?', frame:'持份者：動物、主人、獸醫自身、診所。探索原因→提出替代（轉讓、收容所）→專業判斷與良知→RCVS 指引容許獸醫拒絕但須確保福利。', follow:['Would your answer change for a cat or a horse?'] },
  { cat:'welfare', q:'Should breeding of flat-faced dogs such as pugs and French bulldogs be restricted?', frame:'BOAS 等健康問題→主人需求和市場→教育、育種標準、法規三條路→你的立場加理由加反方觀點。', follow:['Who should be responsible: breeders, buyers or vets?'] },
  { cat:'welfare', q:'What are the Five Welfare Needs, and how would you apply them to a rabbit kept alone in a hutch?', frame:'英國 Animal Welfare Act 2006 五需要：環境、飲食、正常行為、同伴／獨處、免於痛苦疾病。逐項評估兔子情況並提出改善。', follow:['How would you raise this with the owner without upsetting them?'] },
  { cat:'welfare', q:'Is it ethical to use animals in medical research?', frame:'3Rs（Replacement、Reduction、Refinement）→收益與代價→英國法規監管→你的立場。保持平衡，不說絕對。', follow:['Where would you draw the line?'] },
  { cat:'welfare', q:'You notice a colleague seems to have been drinking before a shift. What would you do?', frame:'病人安全先行→私下直接關心→如不改善上報主管→支援同事（心理健康）。不要直接公開指責。', follow:['What if the colleague is your senior?'] },
  { cat:'welfare', q:'Should zoos exist?', frame:'保育、教育、研究 vs 圈養福利。舉具體例子（繁殖計劃）→評估條件→立場。', follow:['What role could a vet play in a zoo?'] },
  // 時事
  { cat:'current', q:'What is One Health, and why does it matter to vets?', frame:'人、動物、環境健康相連→例子：人畜共通病（禽流感、狂犬病）、抗藥性、食品安全→獸醫在監測和預防的角色。', follow:['Give an example of vets and doctors working together.'] },
  { cat:'current', q:'How can vets help reduce antimicrobial resistance?', frame:'只在需要時處方、正確劑量和療程、培養及藥敏測試、農場預防（疫苗、衛生）、教育主人。', follow:['Why might a farmer or owner push for antibiotics?'] },
  { cat:'current', q:'Avian influenza has affected UK poultry and wild birds. What is the vet’s role in an outbreak?', frame:'通報與監測、隔離和撲殺的福利考量、生物安全、與政府（APHA）合作、對人類健康的風險溝通。', follow:['How would you support a farmer whose flock must be culled?'] },
  { cat:'current', q:'The UK has reported a shortage of vets. What are the causes and possible solutions?', frame:'原因：流失、工時、心理健康、需求上升、海外註冊變化。方案：新增獸醫學院、彈性工時、支援護士擴大職能、留任措施。', follow:['Should veterinary nurses be allowed to do more procedures?'] },
  { cat:'current', q:'The Competition and Markets Authority has investigated veterinary pricing. What do you think about corporate ownership of practices?', frame:'事實：大型集團擁有大部分診所→好處（資源、培訓）與疑慮（價格、透明度、選擇）→對客人和獸醫的影響。保持平衡。', follow:['How could practices make pricing clearer for clients?'] },
  { cat:'current', q:'How might climate change affect animal health in the UK?', frame:'病媒疾病（如藍舌病）北移、熱應激、飼料和水供應、野生動物棲地變化→監測與適應。', follow:['What could farm vets do to reduce emissions?'] },
  // 溝通角色扮演
  { cat:'comms', q:'Role-play: tell an owner that their elderly cat has advanced kidney disease and treatment options are limited.', frame:'先問主人知道多少→分段給資訊→停頓、留意情緒→提出選項（舒緩、生活質素、安樂死）→不催促決定→約跟進。', follow:['The owner starts crying. What do you do?'] },
  { cat:'comms', q:'Role-play: an angry client says the practice overcharged them. Calm the situation.', frame:'聆聽不打斷→確認感受→解釋收費項目→提出可做的（覆核、找主管）→不推卸責任。', follow:['The client threatens to post a bad review. Now what?'] },
  { cat:'comms', q:'Explain to a 10-year-old why their dog needs a vaccination.', frame:'用簡單比喻（身體的保護盾）→回應怕痛的擔心→給孩子一個角色（陪伴、獎勵）。', follow:['How would you explain it differently to a farmer?'] },
  { cat:'comms', q:'Give clear instructions to someone who must give their dog tablets twice a day for two weeks.', frame:'劑量、時間、與食物、漏服怎樣辦、副作用警號、何時回診。最後請對方複述。', follow:['How would you check they understood?'] },
  { cat:'comms', q:'A farmer disagrees with your advice to call you earlier when calves are ill. How do you build trust?', frame:'尊重經驗→用數據或例子說明→找共同目標（成本、福利）→小步合作。', follow:['What if the farmer still refuses?'] },
  // 團隊
  { cat:'team', q:'Team task: with a partner, plan the order in which to see five emergency cases with limited staff.', frame:'先分診（ABC：氣道、呼吸、循環）→溝通分工→說出理由→接受夥伴意見並調整。評分看合作過程多於答案。', follow:['How did you handle disagreement with your partner?'] },
  { cat:'team', q:'Tell me about a time you worked in a team that was not working well.', frame:'情境→問題（角色不清、衝突）→你做了甚麼→結果→學到甚麼。', follow:['What was your weakness in that team?'] },
  { cat:'team', q:'Instruct your partner to draw a diagram you can see but they cannot.', frame:'先講整體形狀和大小→由上至下逐部分→確認對方理解→不怪責對方。這題考清晰表達和耐性。', follow:['What would you change in your instructions?'] },
  { cat:'team', q:'Who is the leader in a veterinary practice?', frame:'視情況而定：手術時是獸醫，麻醉監測是護士，客人溝通是接待。好的團隊按專長分擔領導。', follow:['When should a student speak up?'] },
  // 數據
  { cat:'data', q:'A 24 kg dog needs a drug at 15 mg/kg. Tablets are 100 mg. How many tablets?', frame:'24 × 15 = 360 mg → 3.6 片。要講出不可隨意四捨五入，需和獸醫確認可否分割或改用其他規格。邊算邊講。', follow:['What else would you check before dispensing?'] },
  { cat:'data', q:'A farm’s calf mortality rose from 4% to 9% in a year. What questions would you ask?', frame:'數字含義（每 100 頭死 9 頭）→時間和年齡分佈→初乳、衛生、疫苗、天氣、管理改變→收集資料再下結論。', follow:['What would you recommend first?'] },
  { cat:'data', q:'Look at this claim: “Dogs fed brand X live two years longer.” How would you evaluate it?', frame:'樣本、對照、相關不等於因果、誰資助研究、同行評審。', follow:['What study design would answer the question better?'] },
  { cat:'data', q:'Rank these in order of priority for a practice budget: new X-ray machine, staff wellbeing programme, client website.', frame:'沒有標準答案→講評估準則（病人安全、員工流失成本、收入）→排序→承認取捨。', follow:['Would your order change for a farm practice?'] },
  // 觀察
  { cat:'observe', q:'Scenario: in a short clip, a dog walks into a waiting room with its tail low, ears back, lip licking, and the owner pulls the lead tight. Describe what you observe and what you would do.', frame:'先客觀描述（身體語言）→解讀（恐懼、壓力）→行動：給空間、減少刺激、建議主人放鬆牽繩、安排安靜房間→安全先行。', follow:['What could the practice change to reduce stress?'] },
  { cat:'observe', q:'Scenario: a sheep is lying apart from the flock, not eating, with its head held low. What do you notice and what are your next steps?', frame:'描述→可能原因（跛行、代謝病、寄生蟲）→通知獸醫或農場主→記錄→不自行處理超出能力的事。', follow:['What information would the vet want from you?'] },
  // 科學推理（劍橋類）
  { cat:'science', q:'Why might a cow be able to digest grass when a dog cannot?', frame:'反芻動物多室胃、微生物發酵纖維素、反芻→對比狗的消化系統→延伸到飲食管理。', follow:['What happens if a cow is fed too much grain?'] },
  { cat:'science', q:'How would you design an experiment to test whether a new wormer works in horses?', frame:'對照組、隨機、樣本數、量度（糞便蟲卵計數）、盲法、倫理。', follow:['What would make your results unreliable?'] },
  // 農場
  { cat:'farm', q:'What does a farm vet do differently from a small-animal vet?', frame:'群體健康、預防、經濟、食物鏈與公共衛生、長途出診、與農場主長期合作。', follow:['What would you find hardest about farm work?'] },
  { cat:'farm', q:'How can vets support farmers’ mental health in rural communities?', frame:'認識壓力來源（孤立、經濟、疾病爆發）→傾聽、轉介支援機構→自己也要有支援。', follow:['How would you notice a farmer is struggling?'] },
  // 課程
  { cat:'course', q:'Why have you applied to this vet school, and what do you know about its course?', frame:'說出 2–3 個具體點：教學方式（早期臨床接觸、整合式課程）、設施（農場、醫院）、地點與實習。用學校官網內容，不背宣傳語。', follow:['What would you do if you did not get a place this year?'] },
  { cat:'course', q:'Extra-mural studies (EMS) are part of the course. What do you hope to gain from them?', frame:'EMS 讓學生在診所、農場實習→你想補的經驗→怎樣反思和記錄。', follow:['Which placement would challenge you most?'] },
];

// 零起步：四周基础口语。每周 6 课＋1 次检查，set = 周 * 7 + 日（6 = 检查）。
export const starterWeeks = [
 {
  "title": "第一周 开口第一步",
  "check": "介绍自己1分钟：名字、年龄、从哪里来、做过什么工作、每天做什么",
  "days": [
   {
    "title": "打招呼",
    "lines": [
     [
      "Hello.",
      "你好"
     ],
     [
      "Good morning.",
      "早上好"
     ],
     [
      "How are you?",
      "你好吗"
     ],
     [
      "I'm fine, thank you.",
      "我很好，谢谢"
     ],
     [
      "Nice to meet you.",
      "很高兴认识你"
     ],
     [
      "See you tomorrow.",
      "明天见"
     ]
    ]
   },
   {
    "title": "说名字和国家",
    "lines": [
     [
      "What's your name?",
      "你叫什么名字"
     ],
     [
      "My name is Li Ming.",
      "我叫李明（换成自己的名字）"
     ],
     [
      "Where are you from?",
      "你从哪里来"
     ],
     [
      "I'm from China.",
      "我来自中国"
     ],
     [
      "I speak Chinese.",
      "我说中文"
     ],
     [
      "I'm learning English.",
      "我在学英语"
     ]
    ]
   },
   {
    "title": "数字和年龄",
    "lines": [
     [
      "one, two, three, four, five",
      "一、二、三、四、五"
     ],
     [
      "six, seven, eight, nine, ten",
      "六、七、八、九、十"
     ],
     [
      "How old are you?",
      "你多大了"
     ],
     [
      "I'm nineteen.",
      "我十九岁"
     ],
     [
      "How many people?",
      "几个人"
     ],
     [
      "There are four of us.",
      "我们有四个人"
     ]
    ]
   },
   {
    "title": "时间和日期",
    "lines": [
     [
      "What time is it?",
      "现在几点"
     ],
     [
      "It's seven o'clock.",
      "现在七点"
     ],
     [
      "It's half past eight.",
      "现在八点半"
     ],
     [
      "Today is Monday.",
      "今天星期一"
     ],
     [
      "We start at nine.",
      "我们九点开始"
     ],
     [
      "Don't be late.",
      "别迟到"
     ]
    ]
   },
   {
    "title": "听不懂怎么办",
    "lines": [
     [
      "Sorry?",
      "不好意思，你说什么"
     ],
     [
      "Can you say that again?",
      "可以再说一遍吗"
     ],
     [
      "Please speak slowly.",
      "请说慢一点"
     ],
     [
      "I don't understand.",
      "我听不懂"
     ],
     [
      "What does this mean?",
      "这是什么意思"
     ],
     [
      "How do you say this in English?",
      "这个英语怎么说"
     ]
    ]
   },
   {
    "title": "每天做什么",
    "lines": [
     [
      "I get up at seven.",
      "我七点起床"
     ],
     [
      "I have breakfast.",
      "我吃早饭"
     ],
     [
      "I study English every day.",
      "我每天学英语"
     ],
     [
      "I worked in a restaurant.",
      "我在餐厅工作过"
     ],
     [
      "I like the mountains.",
      "我喜欢山"
     ],
     [
      "I want to be a guide.",
      "我想当向导"
     ]
    ]
   }
  ]
 },
 {
  "title": "第二周 接待客人",
  "check": "当服务员接待一桌客人：打招呼、点餐、送餐、结账",
  "days": [
   {
    "title": "迎接客人",
    "lines": [
     [
      "Welcome!",
      "欢迎光临"
     ],
     [
      "A table for two?",
      "两位吗"
     ],
     [
      "This way, please.",
      "这边请"
     ],
     [
      "Please sit down.",
      "请坐"
     ],
     [
      "Here is the menu.",
      "这是菜单"
     ],
     [
      "I'll be right back.",
      "我马上回来"
     ]
    ]
   },
   {
    "title": "点餐",
    "lines": [
     [
      "Are you ready to order?",
      "可以点餐了吗"
     ],
     [
      "What would you like?",
      "您想要什么"
     ],
     [
      "I'd like some soup, please.",
      "我想要一份汤"
     ],
     [
      "Would you like a drink?",
      "要喝点什么吗"
     ],
     [
      "Some water, please.",
      "请给我一点水"
     ],
     [
      "Anything else?",
      "还要别的吗"
     ]
    ]
   },
   {
    "title": "忌口和要求",
    "lines": [
     [
      "Do you have any allergies?",
      "您对什么食物过敏吗"
     ],
     [
      "I can't eat nuts.",
      "我不能吃坚果"
     ],
     [
      "No meat, please.",
      "不要肉"
     ],
     [
      "Is it spicy?",
      "这个辣吗"
     ],
     [
      "Let me check.",
      "我去问一下"
     ],
     [
      "I'm not sure.",
      "我不确定"
     ]
    ]
   },
   {
    "title": "结账和价钱",
    "lines": [
     [
      "Can I have the bill, please?",
      "请结账"
     ],
     [
      "How much is it?",
      "多少钱"
     ],
     [
      "It's twenty pounds.",
      "二十英镑"
     ],
     [
      "Can I pay by card?",
      "可以刷卡吗"
     ],
     [
      "Here is your change.",
      "这是找您的钱"
     ],
     [
      "Have a nice day.",
      "祝您愉快"
     ]
    ]
   },
   {
    "title": "问路",
    "lines": [
     [
      "Where is the bus stop?",
      "公交站在哪里"
     ],
     [
      "Go straight.",
      "直走"
     ],
     [
      "Turn left.",
      "左转"
     ],
     [
      "Turn right.",
      "右转"
     ],
     [
      "It's on the right.",
      "在右边"
     ],
     [
      "Is it far?",
      "远吗"
     ]
    ]
   },
   {
    "title": "帮忙和道歉",
    "lines": [
     [
      "Can I help you?",
      "需要帮忙吗"
     ],
     [
      "I'm sorry about that.",
      "很抱歉"
     ],
     [
      "Just a moment, please.",
      "请稍等"
     ],
     [
      "No problem.",
      "没问题"
     ],
     [
      "Can you help me?",
      "你能帮我吗"
     ],
     [
      "Thank you for waiting.",
      "谢谢您等候"
     ]
    ]
   }
  ]
 },
 {
  "title": "第三周 天气和装备",
  "check": "说清今天的天气、要走多久、该穿什么带什么",
  "days": [
   {
    "title": "天气",
    "lines": [
     [
      "It's cold today.",
      "今天很冷"
     ],
     [
      "It's very windy.",
      "风很大"
     ],
     [
      "It's raining.",
      "在下雨"
     ],
     [
      "It will snow this afternoon.",
      "下午会下雪"
     ],
     [
      "I can't see far.",
      "我看不远"
     ],
     [
      "The weather is getting worse.",
      "天气在变差"
     ]
    ]
   },
   {
    "title": "衣服",
    "lines": [
     [
      "Wear a warm jacket.",
      "穿暖和的外套"
     ],
     [
      "You need gloves.",
      "你需要手套"
     ],
     [
      "Put on your hat.",
      "戴上帽子"
     ],
     [
      "Are your boots dry?",
      "你的靴子是干的吗"
     ],
     [
      "Bring an extra pair of socks.",
      "多带一双袜子"
     ],
     [
      "Don't wear jeans.",
      "不要穿牛仔裤"
     ]
    ]
   },
   {
    "title": "装备",
    "lines": [
     [
      "Put on your helmet.",
      "戴上头盔"
     ],
     [
      "This is your harness.",
      "这是你的安全带"
     ],
     [
      "These are crampons.",
      "这是冰爪"
     ],
     [
      "Hold the ice axe like this.",
      "冰镐这样拿"
     ],
     [
      "Check your backpack.",
      "检查你的背包"
     ],
     [
      "Is it too tight?",
      "会不会太紧"
     ]
    ]
   },
   {
    "title": "方向和距离",
    "lines": [
     [
      "We go north.",
      "我们往北走"
     ],
     [
      "It's two kilometres.",
      "有两公里"
     ],
     [
      "It takes one hour.",
      "要一个小时"
     ],
     [
      "Up the hill.",
      "上坡"
     ],
     [
      "Down the path.",
      "沿小路下去"
     ],
     [
      "We are here on the map.",
      "我们在地图上这个位置"
     ]
    ]
   },
   {
    "title": "身体部位",
    "lines": [
     [
      "My foot hurts.",
      "我的脚疼"
     ],
     [
      "My knee hurts.",
      "我的膝盖疼"
     ],
     [
      "My hands are cold.",
      "我的手很冷"
     ],
     [
      "I feel dizzy.",
      "我头晕"
     ],
     [
      "I'm tired.",
      "我累了"
     ],
     [
      "I need to rest.",
      "我需要休息"
     ]
    ]
   },
   {
    "title": "吃喝和休息",
    "lines": [
     [
      "Drink some water.",
      "喝点水"
     ],
     [
      "Eat something.",
      "吃点东西"
     ],
     [
      "Let's take a break.",
      "休息一下"
     ],
     [
      "Ten minutes, please.",
      "休息十分钟"
     ],
     [
      "Is everyone OK?",
      "大家都好吗"
     ],
     [
      "Let's go.",
      "出发"
     ]
    ]
   }
  ]
 },
 {
  "title": "第四周 安全和带队",
  "check": "带队出发前讲话1分钟：介绍自己、今天去哪里、走多久、三条安全规则",
  "days": [
   {
    "title": "安全指令",
    "lines": [
     [
      "Stop here.",
      "停在这里"
     ],
     [
      "Follow me.",
      "跟着我"
     ],
     [
      "Stay together.",
      "别走散"
     ],
     [
      "Watch your step.",
      "小心脚下"
     ],
     [
      "Don't go near the edge.",
      "不要靠近边缘"
     ],
     [
      "Wait for me.",
      "等我"
     ]
    ]
   },
   {
    "title": "危险提醒",
    "lines": [
     [
      "It is not safe.",
      "这样不安全"
     ],
     [
      "The ice is thin.",
      "冰很薄"
     ],
     [
      "There is a crevasse here.",
      "这里有冰裂缝"
     ],
     [
      "Walk in one line.",
      "排成一列走"
     ],
     [
      "Keep your distance.",
      "保持距离"
     ],
     [
      "We must turn back.",
      "我们必须往回走"
     ]
    ]
   },
   {
    "title": "有人受伤",
    "lines": [
     [
      "Are you hurt?",
      "你受伤了吗"
     ],
     [
      "Where does it hurt?",
      "哪里疼"
     ],
     [
      "Don't move.",
      "别动"
     ],
     [
      "Can you walk?",
      "你能走吗"
     ],
     [
      "I have a first aid kit.",
      "我有急救包"
     ],
     [
      "Help is coming.",
      "救援正在来"
     ]
    ]
   },
   {
    "title": "打电话求助",
    "lines": [
     [
      "I need help.",
      "我需要帮忙"
     ],
     [
      "There has been an accident.",
      "出事了"
     ],
     [
      "One person is hurt.",
      "有一个人受伤"
     ],
     [
      "We are on the glacier.",
      "我们在冰川上"
     ],
     [
      "My phone number is...",
      "我的电话号码是……"
     ],
     [
      "Please send help.",
      "请派人来"
     ]
    ]
   },
   {
    "title": "出发前讲话",
    "lines": [
     [
      "Good morning, everyone.",
      "大家早上好"
     ],
     [
      "I'm your guide today.",
      "我是你们今天的向导"
     ],
     [
      "We will walk for three hours.",
      "我们要走三个小时"
     ],
     [
      "Please listen carefully.",
      "请仔细听"
     ],
     [
      "Stay behind me.",
      "走在我后面"
     ],
     [
      "Any questions?",
      "有问题吗"
     ]
    ]
   },
   {
    "title": "结束和道别",
    "lines": [
     [
      "Well done, everyone.",
      "大家做得很好"
     ],
     [
      "We are back.",
      "我们回来了"
     ],
     [
      "Did you have a good time?",
      "玩得开心吗"
     ],
     [
      "Please return your helmet.",
      "请把头盔还回来"
     ],
     [
      "Thank you for coming.",
      "谢谢你们来"
     ],
     [
      "Take care.",
      "保重"
     ]
    ]
   }
  ]
 }
];
