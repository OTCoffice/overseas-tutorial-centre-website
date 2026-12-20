// Keep each source card (including its original links and IDs) in one section.
// Use its original topic and title rather than a position in the source array.
const plans = {
  'masters-country-planning'({ add, from }) {
    add('申請概覽', '國別比較', from('國別比較', '英國一年 香港一年 愛爾蘭碩 大馬碩士 澳洲碩士 加紐比較 法國碩士'));
    add('申請概覽', '英澳學制', from('英澳對比', '讀多久 怎麼選'));
    add('申請概覽', '升學選擇', from('常見問題', '水碩之說 邊考研邊'), from('留服認證', '跟家長談'));

    add('學科規劃', '文社跨科', from('國別比較', '跨專業選 港城文社'));
    add('學科規劃', '學科認證', from('留服認證', '專業名稱 公考目錄 名稱複核 選前核對 學科門類 留服認證'), from('常見問題', '認證政治 方向入證'));
    add('學科規劃', '交換實習', from('交換實習', '交換有用 實習有用 均分優先 怎麼選'));

    add('院校比較', '英澳選校', from('英澳對比', '英國選校 澳洲選校 排名怎看'), from('留服認證', '學校核查'));
    add('入學要求', '均分選校', from('均分選校'), from('英澳對比', '英國分線 澳洲分線'), from('常見問題', '雙非能申'));
    add('入學要求', '語言成績', from('常見問題', '雅思未考'));
    add('材料時程', '申請時程', from('申請時程'));
    add('材料時程', '交換材料', from('交換實習', '成績單 時間衝突'));
    add('費用資助', '留學預算', from('費用預算', '全程預算 時間成本 英簽費用'), from('英澳對比', '簽證花費'));
    add('費用資助', '公派留學', from('服務項目', 'CSC路徑'));
    add('簽證行前', '資金證明', from('費用預算', '資金證明'));
    add('簽證行前', '畢業工簽', from('英澳對比', '工簽年期'));
    add('申請服務', '專業代辦', from('服務項目', '課程比較 預算整理 申請支援 行前後續 費用 委託流程'));
  },

  'affordable-small-country-masters'({ add, from }) {
    add('申請概覽', '三國比較', from('路線總覽'), from('服務問答', '鍍金值嗎'));
    add('學科規劃', '理工碩士', {
      title: '先修課程對照', region: '奧地利、捷克',
      desc: '申請工程或電腦科學，可把維也納工業大學和捷克院校的目標課程並列。逐項對照數學、程式設計及實驗課的學分，整理英文課綱，標出尚待系所確認的科目。'
    });
    add('學科規劃', '人文社科', {
      title: '論文與授課語言', region: '西班牙',
      desc: '傳播、教育和社會研究可以從畢業論文倒推選科。若計畫做訪談或進學校實習，除了看授課語言，也要向學系確認實習、田野調查和論文各用哪種語言。',
      primary: { label: '西班牙留學', href: '/zh/countries/spain/' }
    });
    add('院校比較', '奧地利', from('奧地利', '維也納 工業大學 格拉茨'));
    add('院校比較', '西班牙', from('西班牙', '康普頓斯 自治大學 瓦倫西亞'));
    add('院校比較', '捷克', from('捷克', '查理大學 馬薩里克 帕拉茨基'));
    add('入學要求', '成績語言', from('申請材料', '成績一般 雅思要求'), from('西班牙', '先讀西語'));
    add('材料時程', '文件準備', from('申請材料', '要準備啥'));
    add('費用資助', '公立學費', from('奧地利', '學費'), from('西班牙', '學費'), from('捷克', '學費規則'));
    add('費用資助', '全程預算', from('預算拆分'));
    add('簽證行前', '居留資金', from('奧地利', '資金證明 續簽條件'), from('西班牙', '資金證明'), from('捷克', '資金證明'));
    add('簽證行前', '在學打工', from('打工生活'));
    add('簽證行前', '畢業求職', from('畢業留下'));
    add('申請服務', '專業代辦', from('服務問答', ['包錄取嗎', 'OTC 幫啥', '怎麼聯繫']));
  },

  'middle-east-masters'({ add, from }) {
    add('申請概覽', {id: 'routes', label: '選校步驟', anchor: 'sec-me-routes'}, {
      title: '選科與經費', region: '中東及北非',
      desc: '先選研究方向和授課語言，再比較院校。需要獎學金的申請人，可把錄取和資助的截止日分開記錄，另算只獲部分減免時的學費及生活預算。'
    });
    add('學科規劃', '理工碩士', {
      title: '研究室選擇', region: '研究型碩士',
      desc: '以能源工程為例，先選材料、儲能或系統分析，再查目標研究室的近期論文。列出自己做過的實驗、模型或專題，說明可以延續哪個研究問題。'
    });
    add('學科規劃', '阿語研究', from('routes', '阿語碩士'));
    add('學科規劃', '區域研究', {
      title: '海灣與中東研究', region: '人文社會科學',
      desc: '想研究海灣社會、教育或政策，可比較課程的研究方法、論文選項和指導教師。若要讀阿語原始文獻或進行訪談，申請前也應核對研究語言。'
    });
    add('院校比較', {id: 'saudi', label: '沙特院校', anchor: 'sec-me-saudi'}, from('saudi'));
    add('院校比較', {id: 'uae', label: '阿聯院校', anchor: 'sec-me-uae'}, from('uae'));
    add('院校比較', {id: 'qatar', label: '卡塔爾', anchor: 'sec-me-qatar'}, from('qatar'));
    add('院校比較', {id: 'naf', label: '北非院校', anchor: 'sec-me-naf', desc: '埃及、摩洛哥'}, from('naf', '開羅美大 阿赫瓦大'));
    add('院校比較', '約旦院校', from('naf', '約旦大學'));
    add('入學要求', {id: 'apply', label: '申請資格', anchor: 'sec-me-apply'}, from('apply', '年齡限制 語言成績'));
    add('材料時程', '入學申請', from('apply', '申請時程'));
    add('費用資助', '獎學金', from('routes', '全獎理工'));
    add('費用資助', '自費預算', from('routes', '自費性價'));
    add('簽證行前', '學生居留', from('apply', '簽證居留'));
    add('申請服務', {id: 'service', label: '專業代辦', anchor: 'sec-me-service'}, from('service'));
  },

  'affordable-france-public-masters'({ add, from }) {
    add('申請概覽', '留學案例', from('路線總覽'));
    add('學科規劃', '課程方向', {
      title: '研究與實習', region: '法國公立碩士',
      desc: '同一學科可以有不同方向。以資訊科學為例，想讀博可比較研究室、論文和方法課，想畢業就業則可比較企業專題、實習安排及工作語言。'
    });
    add('學科規劃', '學徒碩士', from('求職居留', '學徒碩士'));
    add('院校比較', '公立大學', {
      title: '巴黎薩克雷大學', region: '法國',
      desc: '從研究生課程目錄找到目標方向，記下入學年級、授課校區和語言。比較住宿費時，以課表列明的上課地點估算通勤時間。',
      primary: { label: '院校資料', href: '/zh/universities/france/universite-paris-saclay/' }
    }, {
      title: '索邦大學', region: '法國',
      desc: '選定學院及碩士方向後，對照本科必修課、語言證明與國際生申請方式。若同時申請巴黎薩克雷大學，分別記錄兩校的文件格式及截止日期。',
      primary: { label: '院校資料', href: '/zh/universities/france/sorbonne-universite/' }
    });
    add('入學要求', '語言門檻', from('選校申請', '英授碩士 法授碩士'));
    add('材料時程', '申請文件', from('選校申請', '國內流程 申請材料'));
    add('費用資助', '學費減免', from('學費簽證', '註冊學費 減免名額'));
    add('費用資助', '住房補貼', from('住房補貼'));
    add('費用資助', '生活預算', from('預算拆分'));
    add('簽證行前', '學生簽證', from('學費簽證', '簽證資金 打工上限'));
    add('簽證行前', '求職居留', from('求職居留', '求職居留 職場法語'));
    add('簽證行前', '工作居留', from('轉工作簽'));
    add('簽證行前', '入籍條件', from('入籍條件'), from('服務問答', '真能入籍'));
    add('申請服務', '專業代辦', from('服務問答', ['包錄取嗎', 'OTC 幫啥', '怎麼聯繫']));
  }
};

module.exports = (slug, d) => {
  const groups = [], cards = [];
  const remaining = new Set(d.cards);
  function from(topic, titles) {
    const names = typeof titles === 'string' ? titles.split(' ') : titles;
    const matches = d.cards.filter(c => c.tab === topic && (!names || names.includes(c.title)));
    if (!matches.length || names?.some(name => !matches.some(c => c.title === name))) {
      throw Error(slug + ' 未找到原項目 ' + topic + ' ' + (titles || ''));
    }
    for (const c of matches) {
      if (!remaining.delete(c)) throw Error(slug + ' 重複分類 ' + c.title);
    }
    return matches;
  }
  function add(tab, group, ...entries) {
    const g = typeof group === 'string' ? {id: group, label: group} : group;
    groups.push(g);
    for (const c of entries.flat()) {
      const title = c.title === '申請支援' ? '專業代辦' : c.title;
      cards.push({...c, title, tab, group: g.id});
    }
  }
  plans[slug]({add, from});
  if (remaining.size) throw Error(slug + ' 尚未分類 ' + [...remaining].map(c => c.title).join('、'));
  const subtitle = slug === 'affordable-france-public-masters'
    ? '法國公立碩士選校、授課語言、註冊費、住房補貼與畢業居留。'
    : d.subtitle;
  const tabs = Array.from(new Set(cards.map(c => c.tab)), label => ({id: label, label}));
  return {...d, subtitle, tabs, cards, groups};
};
