// 專業碩士專頁沿用各自的課程原稿。先按申請階段分頁，再保留學科、地區及院校等細分選項。
const byTab = tab => card => card.tab === tab;
const byTitle = (...titles) => card => titles.includes(card.title);
const byGroup = id => card => card.group === id;

const sections = {
  'korea-arts-management': [
    ['申請概覽', 'overview', '選校重點', byTab('先看答案')],
    ['學科規劃', 'curriculum', '課程比較', byTitle('課程差別', '畢業難度', '慶熙中文班', '特殊大學院', '還有哪些國家')],
    ['學科規劃', 'career', '職涯方向', byTitle('能做什麼', '留韓還是回國', '在學怎樣做')],
    ['院校比較', 'pair', '慶熙中央', byTitle('慶熙藝管', '中央藝管')],
    ['院校比較', 'seoul', '首爾院校', byTab('首爾名校')],
    ['院校比較', 'arts', '藝術院校', byTab('藝術強校')],
    ['院校比較', 'regional', '其他地區', byTab('外地院校')],
    ['入學要求', 'korean', '韓語要求', byTitle('韓語要幾級', '不會韓語怎辦')],
    ['入學要求', 'transfer', '跨科申請', byTitle('跨專業補課', '跨專業能申嗎')],
    ['材料時程', 'documents', '申請準備', byTitle('兩校時間表', '要交什麼', '學習計劃寫什麼')],
    ['費用資助', 'funding', '學費獎助', byTitle('兩校學費', '中央獎學金')],
    ['簽證行前', 'visa', '學生簽證', byTitle('學生簽證')],
    ['申請服務', 'service', '專業代辦', byTitle('免費評估', '申請代辦')]
  ],
  'taiwan-communication-masters': [
    ['申請概覽', 'overview', '申請途徑', byTab('路線總覽')],
    ['學科規劃', 'media', '傳播方向', null, [
      ['新聞傳播', '想做採訪或研究新聞議題，可比較政大、世新與文化的課程。從課表找採訪實作、媒體倫理和研究方法，再看畢業要交論文還是創作。'],
      ['行銷傳播', '想做品牌企劃，可從中山行銷傳播看起。挑一次實習或活動，整理目標受眾、媒體選擇及成效，把想繼續研究的問題寫進讀書計畫。'],
      ['數位媒體', '想研究平台與使用者行為，可比較銘傳的新媒體與陽明交大的傳播科技。偏好影像或設計創作，則可對照義守的文創課程。']
    ]],
    ['院校比較', 'north', '北部院校', byTab('北部院校')],
    ['院校比較', 'central', '中部院校', byTab('中部院校')],
    ['院校比較', 'south', '南部院校', byTab('南部院校')],
    ['入學要求', 'language', '華語要求', byTab('中文門檻')],
    ['材料時程', 'documents', '申請步驟', byTab('申請步驟')],
    ['費用資助', 'fees', '學費比較', byTitle('國私差距', '私校貴嗎')],
    ['費用資助', 'awards', '獎學金', byTitle('台灣獎學', '越南申請', '校內獎學')],
    ['簽證行前', 'arrival', '入學準備', null, [
      ['報到安排', '收到錄取通知後，向學校國際事務處確認報到日、住宿申請和學歷文件驗證方式。按自己的申請身分，向所在地的簽證受理機構核對入境與居留手續。']
    ]],
    ['簽證行前', 'work', '打工留台', byTitle('可打工嗎', '畢業留台')],
    ['申請服務', 'service', '專業代辦', byTab('服務內容')]
  ],
  'italy-media-masters': [
    ['申請概覽', 'overview', '學位類型', null, [
      ['學制比較', '博洛尼亞的傳媒學位課程（Laurea Magistrale）和商學院的職業碩士（Master di I livello）名稱相近。選校時分開查學分、學制與畢業資格，計劃讀博的同學還要對照博士班招生條件。']
    ]],
    ['學科規劃', 'media', '傳媒方向', null, [
      ['新聞與影像', '想做新聞採訪或視覺敘事，可比較博洛尼亞大學的資訊與新聞方向、羅馬智慧大學的數碼新聞與視覺傳播。留意實作課和論文所用語言。'],
      ['策略傳播', '想做品牌或企業傳播，可把帕多瓦的傳播策略、米蘭大學的企業傳播和米蘭私校課程放在一起，逐項比較研究方法、數據分析與企業項目。']
    ]],
    ['學科規劃', 'phd', '博士規劃', byGroup('phd')],
    ['院校比較', 'bo', '博洛尼亞', byGroup('bo')],
    ['院校比較', 'pd', '帕多瓦', byGroup('pd')],
    ['院校比較', 'mi', '米蘭大學', byGroup('mi')],
    ['院校比較', 'pri', '米蘭私校', byGroup('pri')],
    ['院校比較', 'rome', '羅馬智慧', byGroup('rome')],
    ['入學要求', 'faq', '授課語言', byTitle('要不要意語')],
    ['材料時程', 'documents', '申請時程', byTitle('申請時間')],
    ['費用資助', 'fee', '學費預算', byGroup('fee')],
    ['費用資助', 'dsu', '地區助學', c => c.group === 'dsu' || c.id === 'faq-dsu'],
    ['簽證行前', 'arrival', '行前準備', null, [
      ['預註冊與簽證', '向錄取學校查明是否需要在 Universitaly 預註冊，再向所屬領區核對簽證清單與預約時間。若申請地區助學金，另排家庭收入文件的翻譯和認證時間。']
    ]],
    ['簽證行前', 'stay', '畢業留居', byGroup('stay')],
    ['申請服務', 'svc', '專業代辦', byGroup('svc')]
  ],
  'hong-kong-maritime-logistics-masters': [
    ['申請概覽', 'overview', '選科重點', null, [
      ['航運與物流', '船公司營運、採購管理、運輸政策與海事法律各有不同的課程要求。先選目標職位，再用成績單和實習內容核對先修科目。']
    ]],
    ['學科規劃', 'tracks', '職涯方向', byTitle('留在航運', '轉供應鏈', '政策規劃')],
    ['院校比較', 'shipping', '航運物流', byTab('航運物流')],
    ['院校比較', 'supply', '供應鏈', byTab('供應鏈')],
    ['院校比較', 'law', '海商法', byTab('海商法')],
    ['入學要求', 'background', '學歷背景', byTitle('海法門檻'), [
      ['物流與營運', '申請物流管理可列出修過的供應鏈、統計及運輸課程。跨科申請時，向學系確認是否接受其他學位背景，並查明英語證明和工作經驗要求。']
    ]],
    ['材料時程', 'documents', '材料輪次', byTab('申請材料')],
    ['費用資助', 'funding', '獎學金', null, [
      ['理大兩種班別', '比較理大國際航運與運輸物流的獎學金班和自費班時，除了學費與津貼，還要核對實習安排、畢業後在港服務的條件及未履約的責任。']
    ]],
    ['簽證行前', 'arrival', '入學準備', null, [
      ['非本地學生', '接受錄取前，向學校確認所選班別的修讀模式與學生簽證安排。課程若包含實習，另向學系確認實習地點、學分和所需許可。']
    ]],
    ['申請服務', 'service', '專業代辦', byTab('委託費用')]
  ],
  'japan-it': [
    ['申請概覽', 'overview', '升學就業', byTab('路線總覽')],
    ['學科規劃', 'lab', '研究方向', byTitle('先找導師'), [
      ['研究室選擇', '從畢業專題選一個可延伸的問題，例如影像辨識或資料庫效能。對照研究室近期論文，記下可取得的資料、實驗方法和預計怎樣評估結果。']
    ]],
    ['學科規劃', 'career', '職涯規劃', byTab('常見問題')],
    ['院校比較', 'schools', '修士課程', byTab('讀研名校')],
    ['院校比較', 'english', '英語課程', byTitle('東大英語', '科學大IGP')],
    ['入學要求', 'exam', '入學考試', byTitle('院試內容', '研究生')],
    ['材料時程', 'documents', '申請時程', byTitle('時間表'), [
      ['出願文件', '逐個研究科核對研究計畫格式、成績單語言、英語成績送分方式及郵寄期限。若要事前聯絡教授，另記回覆和取得同意的日期。']
    ]],
    ['費用資助', 'funding', '學費獎助', byTitle('國立學費', '私立學費', '獎學金')],
    ['簽證行前', 'arrival', '赴日準備', byTitle('打工'), [
      ['入學與住宿', '按學校通知確認在留資格認定證明書的辦理進度、簽證所需資料和最遲到校日。研究室若在分校區，租屋前先查通勤時間。']
    ]],
    ['簽證行前', 'jobs', '在日求職', c => c.tab === '就活求職' || c.title === '英語讀完'],
    ['簽證行前', 'work', '工作簽證', byTab('工作簽證')],
    ['申請服務', 'service', '專業代辦', byTab('服務內容')]
  ],
  'us-masters-school-selection': [
    ['申請概覽', 'overview', '選校策略', byTitle('保底原則', '梯度比例', '回國認可', '中介全衝')],
    ['學科規劃', 'business', '商科方向', byTitle('商分營銷'), [
      ['商業分析', '比較統計建模、程式設計與企業專題的比重。用一份數據報告說明你怎樣整理資料、選模型，最後如何據此提出商業建議。'],
      ['市場行銷', '品牌管理、整合行銷和行銷分析的課表差別很大。想做消費者研究，可優先查市場調查、實驗設計及顧客數據分析課程。']
    ]],
    ['院校比較', 'reach', '衝刺院校', byTab('名校項目')],
    ['院校比較', 'target', '主申院校', byTab('主申院校')],
    ['院校比較', 'other', '備選院校', byTitle('達拉斯', '史蒂文斯')],
    ['院校比較', 'accounting', '會計院校', byTab('會計碩士')],
    ['入學要求', 'language', '成績要求', byTitle('差半分', '托福互換', '績點夠嗎')],
    ['材料時程', 'documents', '申請材料', byTab('申請材料')],
    ['材料時程', 'timeline', '申請時程', c => c.tab === '時間節點' || c.title === '重考時程'],
    ['費用資助', 'budget', '就讀預算', null, [
      ['全程開支', '商科課程有按學分或按學期收費的版本。比較不同校區與學制時，把學費、保險、租金和暑期住宿分開列出，再扣除已獲書面確認的資助。'],
      ['獎學金與留位費', '逐校記下獎學金的申請方式、結果日期和留位費期限。若要在獎學金公布前決定是否入讀，先查留位費可否退回或延期繳付。']
    ]],
    ['簽證行前', 'arrival', '赴美準備', null, [
      ['錄取後核對', '按錄取學校國際學生辦公室的指引核對 I-20 上的姓名、校區、專業和開始日期，另查簽證預約、最早入境日及迎新安排。']
    ]],
    ['申請服務', 'service', '專業代辦', c => c.tab === '委託費用' || c.title === '換中介嗎'],
    ['申請服務', 'tutoring', '語言輔導', byTitle('語言輔導')]
  ]
};

module.exports = (slug, directory) => {
  const rules = sections[slug];
  if (!rules) throw new Error('Missing specialist directory: ' + slug);
  const cards = [], groups = [], assigned = new Set();
  for (const [tab, id, label, matches, additions = []] of rules) {
    const source = directory.groups?.find(g => g.id === id);
    const items = matches ? directory.cards.filter(matches) : [];
    for (const card of items) {
      if (assigned.has(card)) throw new Error(slug + ': duplicate category for ' + card.title);
      assigned.add(card);
      cards.push({ ...card, tab, group: id });
    }
    for (const [title, text] of additions) {
      cards.push({ tab, group: id, title, region: label, desc: '<p>' + text + '</p>' });
    }
    if (items.length || additions.length) {
      groups.push({ id, label, desc: id === 'faq' ? '' : source?.desc || '', anchor: source?.anchor });
    }
  }
  // 避免原稿新增課程後，因缺少對應的二級分類而在目錄消失。
  const missed = directory.cards.filter(c => !assigned.has(c));
  if (missed.length) throw new Error(slug + ': missing categories for ' + missed.map(c => c.title).join(', '));
  const tabs = Array.from(new Set(rules.map(r => r[0])), label => ({ id: label, label }));
  const subtitle = slug === 'italy-media-masters'
    ? '精選十個傳媒碩士課程，按院校比較授課語言、學制與學費，另列地區助學金和畢業出路。排名採用 QS 2027 綜合排名。'
    : directory.subtitle;
  return { ...directory, subtitle, tabs, cards, groups };
};
