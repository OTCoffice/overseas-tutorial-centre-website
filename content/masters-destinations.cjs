// The original data for these guides uses local section names. Keep them as
// source keys so links, programme details and school ordering stay intact.
const topic = (title, text, href, label) => ({
  title, desc: '<p>' + text + '</p>', primary: href ? {href,label} : undefined
});
const plans = {
  'us-masters-application': [
    ['申請概覽','申請步驟', c => c.tab === '路線總覽'],
    ['學科規劃','商管碩士',[
      topic('商業分析與行銷','商業分析可對照統計、程式設計與資料庫先修課。行銷可比較消費者研究、品牌策略與市場分析，從課表確認量化訓練的比重。','/zh/services/us-masters-school-selection/','商科選校')]],
    ['學科規劃','人文社科',[
      topic('寫作樣本','依學系要求挑選研究報告。保留研究問題、材料來源和論證過程，另外核對篇幅及翻譯規定。','/zh/services/us-masters-recommendation-letters/','推薦信準備')]],
    ['學科規劃','理工碩士',[
      topic('研究與實作','想繼續讀博，可查論文選項和實驗室近期研究。想進企業，可比較實作專題、業界合作及修課彈性。')]],
    ['院校比較','雅思 7.5',c => c.group === '7.5門檻'],
    ['院校比較','雅思 7.0',c => c.group === '7.0門檻'],
    ['院校比較','其他要求',c => c.group === '彈性要求'],
    ['入學要求','語言門檻',c => c.tab === '雅思差分' || c.title === '7.0 申 7.5'],
    ['材料時程','申請輪次',c => (c.tab === '申請輪次' && c.title !== '獎學金期') || ['二輪吃虧','趕得及嗎'].includes(c.title)],
    ['材料時程','文書準備',c => c.tab === '文書準備'],
    ['費用資助','獎學金',c => c.title === '獎學金期'],
    ['費用資助','就讀預算',[topic('學分與開支','先看學校按學分還是按學期收費，再用畢業所需學分估算總學費。另列校方雜費、醫療保險、住宿和交通，已獲批的資助再單獨扣除。')]],
    ['簽證行前','入學準備',[topic('錄取後的安排','選定院校後，向國際學生辦公室確認入學文件、財力證明和最早報到日期。核對文件上的姓名和校區，再安排簽證及住宿。','/zh/services/us-visa-support/','美國簽證')]],
    ['申請服務','專業代辦',c => c.tab === '服務內容']
  ],
  'uk-university-application': [
    ['申請概覽','申請流程',c => c.group === 'flow' && c.title !== '碩士時間','sec-flow'],
    ['學科規劃','商管碩士',[topic('轉讀商科','比較管理、金融與商業分析時，分別列出所需的數學、統計和程式課程。若本科主修不同，先確認課程是否接受轉科。','/zh/services/cross-discipline-masters/','跨科申請')]],
    ['學科規劃','藝術設計',[topic('作品與研究','設計課程可先整理作品、草圖和測試過程。藝術史或策展研究可從寫作樣本著手，按課程要求選擇論文或展覽分析。','/zh/services/art-portfolio-coaching/','作品集準備')]],
    ['學科規劃','理工碩士',[topic('課程與專題','比較必修模組、實驗課與畢業專題。若打算申請研究型課程，可查導師近期發表的論文，了解需要的實驗或資料分析方法。')]],
    ['院校比較','五所名校',c => c.group === 'g5','sec-g5','牛津、劍橋與倫敦三校（G5）'],
    ['院校比較','倫敦其他院校',c => c.group === 'ldn','sec-ldn'],
    ['院校比較','英格蘭其他院校',c => c.group === 'eng','sec-eng'],
    ['院校比較','蘇格蘭等地',c => c.group === 'sco','sec-sco','蘇格蘭、威爾斯與北愛爾蘭'],
    ['入學要求','成績與語言',c => c.group === 'faq' && c.title !== '真的免費','sec-faq'],
    ['材料時程','碩士申請',c => c.title === '碩士時間'],
    ['材料時程','文書準備',[topic('個人陳述','對照課程模組，挑一項本科專題或工作經歷，交代問題、你的做法和結果。逐校確認字數、推薦信數目與提交期限。','/zh/services/uk-sop-editing/','文書修改')]],
    ['費用資助','留學預算',c => c.title === '自付費用'],
    ['費用資助','獎學金',[topic('資助期限','確認院系獎學金是否要另交申請、是否須先拿到錄取。分別記下申請截止日、資助結果及訂金付款日，避免把未確認的資助算入預算。')]],
    ['簽證行前','簽證選擇',[{...topic('青年交流','澳洲、加拿大、紐西蘭護照，18–35 歲可申請。先給 2 年，可再續 1 年，讀書、工作都可以，讀碩士不必另辦學生簽證。存款須有 £2,530，每人只能用一次。','https://www.gov.uk/youth-mobility','官方說明'),chips:['最長三年','可讀可工','限用一次'],more:'<h4>國籍和年齡</h4><p>澳洲、加拿大、紐西蘭、韓國：18–35 歲。日本等國：18–30 歲。香港特區護照和台灣護照：18–30 歲，須先抽籤抽中才能申請。英國國民（海外）護照：18–30 歲，不用抽籤。</p><h4>停留時間</h4><p>簽證最長 2 年，期間可自由出入英國。澳洲、加拿大、紐西蘭公民可在英國境內再續 1 年，合計 3 年。</p><h4>讀書和工作</h4><p>可以讀書，也可以從事大多數工作。部分理工課程須另辦學術技術審批（ATAS）。</p><h4>費用和存款</h4><p>申請費 £340，醫療附加費每年 £776。存款至少 £2,530，連續存滿 28 天，第 28 天須在遞交前 31 天內。</p><h4>申請時間</h4><p>最早在出發前 6 個月申請，遞交材料後通常 3 週內有結果。</p><h4>不能申請的情況</h4><p>以前用過這個簽證；有未滿 18 歲的同住子女，或有須負擔生活費的子女。</p><p class="cd-source">中文摘要取自英國政府 Youth Mobility Scheme visa 說明，核對於 2026 年 12 月 27 日。</p>'}]],
    ['簽證行前','行前準備',[topic('入學確認','依錄取信逐項核對需要補交的成績和文件，向學校查詢簽證所需的入學確認資料。再按校區、住宿合約起算日及報到日安排交通。','/zh/services/uk-student-visa/','學生簽證')]],
    ['申請服務','代辦收費',c => (c.group === 'fee' && c.title !== '自付費用') || c.title === '真的免費','sec-fee']
  ],
  'taiwan-masters': [
    ['申請概覽','就讀安排',c => c.tab === '路線總覽'||c.title === '課業壓力'],
    ['學科規劃','商管碩士',[topic('管理與研究','比較企業管理、國際商務和經營管理時，確認授課語言、論文語言、工作經驗要求及上課時段，尤其留意一般班和在職班的招生對象。')]],
    ['學科規劃','傳播碩士',[topic('傳播與新媒體','從新聞、行銷傳播、數位媒體中選方向，再比較論文與實作比重。申請前核對是否接受作品集，以及華語證明的提交時間。','/zh/services/taiwan-communication-masters/','傳播選校')]],
    ['學科規劃','藝術設計',[topic('作品集方向','先查細分組別和作品規格。選幾件能呈現構思、調研、草圖與成品的作品，團隊項目要交代本人負責的部分。','/zh/services/taiwan-art-design-admissions/','設計申請')]],
    ...['北部院校','中部院校','南部院校'].map(region => ['院校比較',region,c => c.tab === region]),
    ['入學要求','身分與管道',c => c.tab === '身分管道'],
    ['材料時程','申請步驟',c => c.tab === '申請步驟'],
    ['費用資助','學費與獎學金',c => c.tab === '學費獎學'],
    ['簽證行前','入境報到',[topic('報到安排','依錄取身分向學校確認入境文件、學歷驗證及註冊日期。若選擇校內宿舍，另查申請截止日、入住日和假期住宿安排。')]],
    ['簽證行前','打工與就業',c => ['能打工嗎','畢業留台'].includes(c.title)],
    ['申請服務','專業代辦',c => c.tab === '服務內容']
  ],
  'hong-kong-research-degree-application': [
    ['申請概覽','學位選擇',[topic('研究碩士與博士','先比較研究碩士（MPhil）和博士（PhD）的研究範圍、修業年期和論文要求。若以修課和專業訓練為主，也可另查授課型碩士。','/zh/services/hong-kong-taught-masters/','授課碩士')]],
    ['學科規劃','研究方向',c => c.title === '聯絡導師'],
    ['學科規劃','研究方法',[topic('研究題目','人文社科可列出文本、訪談對象或資料集，說明如何取得材料。理工科可列出可用設備、實驗方法和已有成果，再對照研究組的專長。')]],
    ['院校比較','八校研博',c => c.group === 'uni','sec-uni'],
    ['院校比較','自資院校',c => c.group === 'sf','sec-sf','聖方濟各大學首個博士課程仍在籌辦'],
    ['入學要求','申請資格',[topic('學系要求','按學位和學系核對本科成績、研究經歷與語言證明。若申請博士，另查學系對碩士學歷和研究論文的要求。')]],
    ['材料時程','研究計畫與時程',c => c.group === 'tips' && c.title !== '聯絡導師','sec-tips'],
    ['費用資助','獎學資助',c => c.group === 'fund','sec-fund'],
    ['簽證行前','入學準備',[topic('到校安排','取得錄取後，向研究生院確認入境及註冊文件、資助生效日期、宿舍申請和研究組報到安排。若須提早到港，先核實許可的入境日期。')]],
    ['申請服務','專業代辦',c => c.group === 'svc','sec-svc']
  ]
};

module.exports = (slug,d) => {
  const groups = [], cards = [], remaining = new Set(d.cards);
  for (const [tab,label,select,anchor,desc] of plans[slug]) {
    const id = anchor || label;
    groups.push({id,label,anchor,desc});
    const entries = Array.isArray(select) ? select : d.cards.filter(select);
    if (!entries.length) throw Error(slug + ': empty group ' + label);
    for (const c of entries) {
      if (!Array.isArray(select) && !remaining.delete(c)) throw Error(slug + ': duplicate ' + c.title);
      cards.push({region:label,...c,group:id,tab});
    }
  }
  if (remaining.size) throw Error(slug + ': missing ' + [...remaining].map(c=>c.title).join(', '));
  return {...d,cards,groups};
};
