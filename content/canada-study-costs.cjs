'use strict';

// Rebuild only the Canada budget page with node content/canada-study-costs.cjs.
const fs = require('node:fs');
const path = require('node:path');
const { pageShell } = require('../site.js');
const route = '/zh/countries/canada/costs/';
const heading = '加拿大留學費用與城市預算';
const title = heading + '｜海外督導 OTC';
const today = '2026 年 12 月 20 日';
const sources = {
  tdsb: 'https://www.tdsb.on.ca/internationalstudents/Home/Fee-Schedules',
  tuition: 'https://umanitoba.ca/explore/student-experience/tuition-and-financial-supports',
  living: 'https://umanitoba.ca/international/financial-resources',
  ircc: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html',
  edu: 'https://www.educanada.ca/programs-programmes/education_cost-cout_education.aspx?lang=eng'
};
const exampleFees = [
  {
    name: '多倫多公立中學', source: '多倫多教育局（TDSB）', url: sources.tdsb,
    term: '2026/27、2027/28 學年', amount: '17,900 加元',
    cost: '國際生全年學費 17,000、強制緊急醫療保險 500、新生申請費 400。寄宿家庭、監護和交通需另行詢價。',
    detail: '申請費不退。只讀一學期，學費為 8,500，緊急醫保另收 250。九至十二年級的數學及英語程度評估費用已計入學費。'
  },
  {
    name: '曼尼托巴大學本科', source: '曼尼托巴大學學費表', url: sources.tuition,
    term: '秋冬兩學期 · 9 月至翌年 4 月', amount: '文科約 24,000 加元',
    cost: '全日制國際生理科約 28,000，工程約 31,400。學雜費估算已包括國際學生醫保和學期內的巴士通行證。',
    detail: '學校按修讀學分和開課院系計費。估算涵蓋課程費、實驗費、健身設施及學生會醫療與牙科計劃等，書本及用品另付。最終金額以校方帳單為準。'
  },
  {
    name: '溫尼伯食宿', source: '曼尼托巴大學國際學生預算', url: sources.living,
    term: '單人 · 12 個月', amount: '約 13,360–22,890 加元',
    cost: '校方估算全年房租連水電 9,540–19,070，膳食 3,820。租金下限按多人合租計算。看宿舍報價時要確認暑假能否續住。',
    detail: '校方以生活較節儉的學生為例。新生還要預留安家費約 2,065。書本和用品按學科不同，全年約 1,280 至 6,050。九月至翌年四月已有 U-Pass 的學生，另算暑期交通即可。'
  }
];

const inputs = [
  ['funds', '家庭全年預算'],
  ['tuition', '全年學雜費'],
  ['insurance', '另付醫保／年'],
  ['travel', '往返機票／年'],
  ['other', '其他費用／年'],
  ['rent', '房租及水電／月'],
  ['food', '膳食／月'],
  ['daily', '交通及日用／月']
];
const presets = [
  {
    label: '多倫多公校',
    values: {funds: 45000, tuition: 17000, insurance: 500, travel: 1500, other: 2400, rent: 1400, food: 400, daily: 300},
    note: '公校示例的其他費用含申請費 400，另預留 2,000 作教材、安家等用途。未成年學生如需付費監護，請加上實際報價。'
  },
  {
    label: '曼大文科',
    values: {funds: 52000, tuition: 24000, insurance: 0, travel: 1600, other: 4000, rent: 1000, food: 400, daily: 400},
    note: '文科示例的學雜費已含醫保，另付醫保填 0。其他費用預留 4,000 作書本、申請及安家等用途。'
  }
];

function budgetCalculator(examples) {
  const section = document.getElementById('canada-budget');
  const fields = Array.from(section.querySelectorAll('input'));
  const buttons = section.querySelectorAll('button[data-example]');
  const values = section.querySelectorAll('[data-total]');
  const error = section.querySelector('[data-error]');
  const format = new Intl.NumberFormat('en-CA', {maximumFractionDigits: 2});
  function update() {
    const data = {};
    let invalid = false;
    for (const field of fields) {
      const valid = field.validity.valid && Number.isFinite(field.valueAsNumber);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid) invalid = true;
      // Work in cents so the sign on a balanced budget is unambiguous.
      data[field.name] = Math.round(field.valueAsNumber * 100);
    }
    error.hidden = !invalid;
    if (invalid) {
      values.forEach(el => { el.textContent = '—'; });
      return;
    }
    const fixed = data.tuition + data.insurance + data.travel + data.other + data.rent * 12;
    const total = fixed + (data.food + data.daily) * 12;
    const available = (data.funds - fixed) / 12;
    const balance = data.funds - total;
    const money = cents => format.format(Math.abs(cents) / 100);
    values[0].textContent = money(total);
    values[1].textContent = (available < 0 ? '不足 ' : '') + money(available);
    values[2].textContent = balance === 0 ? '收支平衡' : (balance < 0 ? '短缺 ' : '結餘 ') + money(balance);
    values[2].classList.toggle('ca-short', balance < 0);
    values[1].classList.toggle('ca-short', available < 0);
  }
  fields.forEach(field => field.addEventListener('input', () => {
    buttons.forEach(button => button.setAttribute('aria-pressed', 'false'));
    update();
  }));
  buttons.forEach(button => button.addEventListener('click', () => {
    const example = examples[button.dataset.example];
    fields.forEach(field => { field.value = example.values[field.name]; });
    buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
    section.querySelector('[data-note]').textContent = example.note;
    update();
  }));
  update();
}

function costCard(item) {
  return `<article class="cd-card">
    <span class="cd-region">${item.term}</span>
    <h3>${item.name}</h3>
    <strong>${item.amount}</strong>
    <p class="cd-desc">${item.cost}</p>
    <div class="cd-btns"><a href="${item.url}" class="cd-p" target="_blank" rel="noopener">官方說明</a></div>
    <template class="cd-more"><p>${item.detail}</p><p>中文摘要 · ${item.source} · ${today}核對</p></template>
  </article>`;
}

const body = `
<section id="ca-heading" class="page-hero regional-office-hero country-gateway-hero country-subpage-hero" data-hero-size="compact">
  <div class="band">
    <div>
      <div class="eyebrow">海外督導 OTC · 加拿大留學</div>
      <h1>${heading}</h1>
      <div class="ca-sub">高中與大學首年開支</div>
      <p>和家人談預算時，可以直接問「每年能負擔多少？能支持幾年？」再算算付完學費和房租，每月還有多少錢吃飯、搭車和外出。</p>
      <nav class="otc-topic-links" aria-label="諮詢與網站導覽">
        <a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a>
        <a class="btn btn-secondary btn-back" href="/zh/countries/canada/" title="加拿大留學">← 返回上級</a>
        <a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a>
      </nav>
    </div>
    <nav class="otc-topic-nav" aria-label="頁內導覽">
      <a href="#canada-budget">預算試算</a>
      <a href="#canada-examples">學費食宿</a>
      <a href="#canada-proof">財力證明</a><a href="#canada-masters">碩士預算</a>
    </nav>
  </div>
</section>
<main id="canada-costs" class="band country-gateway-panel">
  <section id="canada-budget" aria-labelledby="budget-heading">
    <h2 id="budget-heading">家庭預算試算 · 加元（CAD）</h2>
    <p>以一名學生在加拿大住滿 12 個月計算。下方示例採用學校公布的學費或估算，家庭預算、食宿、機票及日用金額均為假設。可直接改數字，資料只在本頁計算。</p>
    <noscript>請啟用 JavaScript 使用試算功能。手算時，從全年預算扣除學費、醫保、機票、其他年費和全年房租，再除以 12，即每月可用生活費。</noscript>
    <div class="ca-presets"><span>載入示例（會重填各欄）</span>
      ${presets.map((item, i) => `<button type="button" data-example="${i}" aria-pressed="${i === 0}">${item.label}</button>`).join('\n      ')}
    </div>
    <div class="ca-fields">
      ${inputs.map(([name,label]) => `<label>${label}<input name="${name}" type="number" min="0" max="99999999" step="0.01" inputmode="decimal" autocomplete="off" required value="${presets[0].values[name]}"></label>`).join('\n      ')}
    </div>
    <p data-note>${presets[0].note}</p>
    <p data-error role="alert" hidden>請填妥所有欄位。金額介乎 0 至 99,999,999 加元，最多兩位小數。沒有這筆費用請填 0。</p>
    <div class="ca-result" role="status" aria-live="polite" aria-atomic="true">
      <span>全年支出<strong data-total>—</strong></span>
      <span>每月可用生活費<strong data-total>—</strong></span>
      <span>全年收支<strong data-total>—</strong></span>
    </div>
    <p>每月可用生活費已扣除全年學雜費、另付醫保、機票、其他費用及房租，還要支付膳食、交通和日用。全年收支已計入這些開支。</p>
  </section>
  <section id="canada-examples" aria-labelledby="examples-heading">
    <h2 id="examples-heading">學費與食宿</h2>
    <p>比較寄宿家庭和宿舍時，先問每週包幾餐、租期有多長、假期能否留宿。住宿已包的餐費可從試算中扣除。簽約要交的可退押金，另備現金周轉。</p>
    <div class="cd ca-prices">${exampleFees.map(costCard).join('\n    ')}</div>
    <details>
      <summary>全國學費參考</summary>
      <p>EduCanada 列出的國際生年費範圍為公立中小學 10,000–17,000 加元、私立走讀 15,000–30,000 加元、私立寄宿 63,000–83,000 加元。</p>
      <p>學院文憑課程每年約 16,000–25,000 加元，含強制費用及醫保，另購書本和用品。大學國際生平均年學費為本科 41,746 加元、研究生 24,028 加元。選定課程後請改用學校的收費表。</p>
      <a href="${sources.edu}" target="_blank" rel="noopener">EduCanada 國際學生費用</a>
    </details>
  </section>
  <section id="canada-proof" aria-labelledby="proof-heading">
    <h2 id="proof-heading">學簽財力證明</h2>
    <p>自 2026 年 9 月 1 日起遞交學簽申請，前往魁北克省以外地區就讀，單人首年生活費須證明有 <strong>23,448 加元</strong>，連一名隨行家屬共需 29,192 加元。學費及往返加拿大的交通費另計。魁北克省另有規定。</p>
    <p>這筆生活費用來核對資金是否足夠。試算已計房租、膳食等開支，毋須再加 23,448 加元。即使預計能節省開支，申請時仍須按官方金額證明財力，並能在加拿大不工作的情況下支付費用。課程超過一年，還要說明餘下學年的資金來源。</p>
    <a href="${sources.ircc}" target="_blank" rel="noopener">加拿大移民部（IRCC）財力證明及家庭人數表</a>
  </section>
  <section id="canada-masters">
    <h2>文科與工程碩士預算</h2>
    <p>EduCanada 2026 年全國國際研究生平均年學費為 CAD 24,028；加上現行單人財力證明 CAD 23,448（魁北克以外），首年約 CAD 47,476，另計往返旅費。平均值不是個別課程報價。</p>
    <div class="cd ca-prices">
      <article class="cd-card"><h3>紀念大學 · 英語文學 MA</h3><p><strong>授課型一年、研究型兩年</strong>。國際生一般碩士學費表：一年制符合 Plan C 的課程全程 CAD 6,654；兩年制一般全程 CAD 9,666。須向校方確認該途徑的付款計劃及額外費用。</p><p>一年制若適用一般一年學費，連首年資金證明約 CAD 30,102，未含機票、其他學雜費及保險。</p><div class="cd-btns"><a class="cd-p" href="https://www.mun.ca/become/graduate/programs-and-courses/english/">官方課程</a></div><template class="cd-more"><p>校方英語 MA 有授課與論文兩種路線；申請通常須相關榮譽學位及英語課程成績。費用按付款計劃及課程認定。</p><a href="https://www.mun.ca/become/graduate/tuition-fees-and-funding/">校方學費表</a></template></article>
      <article class="cd-card"><h3>紀念大學 · 機械工程 MEng</h3><p><strong>研究型通常兩年</strong>，包括課程、研討及論文；研究涉及控制、機電整合及機械人。一般兩年碩士國際生全程學費 CAD 9,666，另查個別附加費。若兩年生活費均按現行 CAD 23,448 預留，合計 CAD 56,562，另計機票、保險及雜費；不是兩年簽證固定門檻。</p><div class="cd-btns"><a class="cd-p" href="https://www.mun.ca/engineering/graduate/programs/mechanical-engineering/">官方課程</a></div><template class="cd-more"><p>校方要求通常為相關學科二等學位，研究時程及資助須與院系核實，不預設有獎學金。未來入學請重新確認當年收費及學簽要求。</p><a href="https://www.mun.ca/become/graduate/tuition-fees-and-funding/">校方學費表</a></template></article>
      <article class="cd-card"><h3>在讀工作與資金</h3><p>符合條件的留學生現時上課期間可校外工作每週最多 24 小時；有校方正式假期的情況下按規定可全職。研究型課程未必有正式假期。收入不保證，不可用預期工資替代學簽財力證明。2030 年入學須重新查當年規則。</p><div class="cd-btns"><a class="cd-p" href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html">官方說明</a></div><template class="cd-more"><p>須符合 IRCC 校外工作資格及學簽條件。沒有正式假期仍受每週時數限制。資料核對：2026-12-20。</p></template></article>
    </div>
<h3>名校碩士</h3><p>以下為 2026–27 國際生學費；QS 為 2027 世界大學綜合排名，並非學科排名。<a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 官方排名</a>。</p><div class="cd ca-prices"><article class="cd-card ca-university"><div class="cd-top"><div><h3>麥吉爾大學</h3><div class="ca-en">McGill University</div></div><span class="ca-rank">QS 2027 第 30</span></div><h4>研究型碩士 <span class="ca-en">Master’s Thesis (Full-Time)</span></h4><p class="ca-fee">CAD 21,348.60</p><p>秋冬兩學期；連保險雜費 CAD 24,666.31。夏季及特殊課程另計。</p><p><strong>校級入學要求</strong>：GPA 3.0/4.0 或最後兩年 3.2/4.0；雅思 6.5；托福 iBT 86（各 20）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://www.mcgill.ca/student-accounts/masters-thesis-full-time">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://www.mcgill.ca/student-accounts/masters-thesis-full-time">學費原表</a> · <a href="https://www.mcgill.ca/gradapplicants/how-apply">入學要求</a> · <a href="https://www.mcgill.ca/gradapplicants/how-apply/you-apply-mcgill/proficiency">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article>
<article class="cd-card ca-university"><div class="cd-top"><div><h3>麥吉爾大學</h3><div class="ca-en">McGill University</div></div><span class="ca-rank">QS 2027 第 30</span></div><h4>授課型碩士 <span class="ca-en">Master’s Non-Thesis</span></h4><p class="ca-fee">CAD 32,832.60</p><p>30 學分；2026 秋起入學，連保險雜費 CAD 36,057.95（特定課程可能另收費）。</p><p><strong>校級入學要求</strong>：GPA 3.0/4.0 或最後兩年 3.2/4.0；雅思 6.5；托福 iBT 86（各 20）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://www.mcgill.ca/student-accounts/files/student-accounts/new_intl_grad_g1-non-thesis_qualifying_admitted_for_2026-27_0.pdf">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://www.mcgill.ca/student-accounts/files/student-accounts/new_intl_grad_g1-non-thesis_qualifying_admitted_for_2026-27_0.pdf">學費原表</a> · <a href="https://www.mcgill.ca/gradapplicants/how-apply">入學要求</a> · <a href="https://www.mcgill.ca/gradapplicants/how-apply/you-apply-mcgill/proficiency">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article>
<article class="cd-card ca-university"><div class="cd-top"><div><h3>多倫多大學</h3><div class="ca-en">University of Toronto</div></div><span class="ca-rank">QS 2027 第 32</span></div><h4>資訊碩士 <span class="ca-en">Master of Information (MI)</span></h4><p class="ca-fee">CAD 46,080</p><p>2026–27 國際生年度學費；另計雜費與 UHIP。</p><p><strong>校級入學要求</strong>：最後一年至少 mid-B 或同等；雅思 7.0（各 6.5）；托福 iBT 93（寫作及口說各 22）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://planningandbudget.utoronto.ca/wp-content/uploads/2026/04/2026-27-Tuition-Fee-Report_FINAL.pdf">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://planningandbudget.utoronto.ca/wp-content/uploads/2026/04/2026-27-Tuition-Fee-Report_FINAL.pdf">學費原表</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/">入學要求</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article>
<article class="cd-card ca-university"><div class="cd-top"><div><h3>多倫多大學</h3><div class="ca-en">University of Toronto</div></div><span class="ca-rank">QS 2027 第 32</span></div><h4>公共政策 <span class="ca-en">Master of Public Policy (MPP)</span></h4><p class="ca-fee">CAD 52,960</p><p>2026–27 秋冬全日制；總費 CAD 56,200.39（含列明雜費及 UHIP）。</p><p><strong>校級入學要求</strong>：最後一年至少 mid-B 或同等；雅思 7.0（各 6.5）；托福 iBT 93（寫作及口說各 22）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://tuitionexplorer.registrar.utoronto.ca/index.php?academicYear=2026-27&campus=UTSG&faculty=ARTSC-G&program=146&residency=INT&sessionType=1&studyLevel=G">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://tuitionexplorer.registrar.utoronto.ca/index.php?academicYear=2026-27&campus=UTSG&faculty=ARTSC-G&program=146&residency=INT&sessionType=1&studyLevel=G">學費原表</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/">入學要求</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article>
<article class="cd-card ca-university"><div class="cd-top"><div><h3>多倫多大學</h3><div class="ca-en">University of Toronto</div></div><span class="ca-rank">QS 2027 第 32</span></div><h4>工程碩士 <span class="ca-en">Master of Engineering (MEng)</span></h4><p class="ca-fee">CAD 72,850</p><p>2026–27 秋冬全日制；總費 CAD 76,090.39（含列明雜費及 UHIP）。</p><p><strong>校級入學要求</strong>：最後一年至少 mid-B 或同等；雅思 7.0（各 6.5）；托福 iBT 93（寫作及口說各 22）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://tuitionexplorer.registrar.utoronto.ca/index.php?academicYear=2026-27&campus=UTSG&college=%2A&faculty=APSC-G&program=103&residency=INT&sessionType=1&studyLevel=G">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://tuitionexplorer.registrar.utoronto.ca/index.php?academicYear=2026-27&campus=UTSG&college=%2A&faculty=APSC-G&program=103&residency=INT&sessionType=1&studyLevel=G">學費原表</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/">入學要求</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article>
<article class="cd-card ca-university"><div class="cd-top"><div><h3>多倫多大學</h3><div class="ca-en">University of Toronto</div></div><span class="ca-rank">QS 2027 第 32</span></div><h4>公共衛生 <span class="ca-en">Master of Public Health</span></h4><p class="ca-fee">CAD 53,060</p><p>2026–27 國際生年度學費，另計雜費及保險。</p><p><strong>校級入學要求</strong>：最後一年至少 mid-B 或同等；雅思 7.0（各 6.5）；托福 iBT 93（寫作及口說各 22）；院系可更高。</p><div class="cd-btns"><a class="cd-p" href="https://planningandbudget.utoronto.ca/wp-content/uploads/2026/04/2026-27-Tuition-Fee-Report_FINAL.pdf">官方說明</a></div><template class="cd-more"><p>2026–27 國際生費用，實際依課程、修讀學分、入學組別與帳單計算。上述為校級最低入學要求，個別專業可能另有先修課及更高語言要求，不代表錄取。</p><p>資料核對 2026-12-21：<a href="https://planningandbudget.utoronto.ca/wp-content/uploads/2026/04/2026-27-Tuition-Fee-Report_FINAL.pdf">學費原表</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/">入學要求</a> · <a href="https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/">語言要求</a> · <a href="https://www.topuniversities.com/world-university-rankings?countries=ca">QS 世界排名</a></p></template></article></div><p><strong>研究資助：</strong>研究型碩士較可能獲教授研究經費或助教資助；麥吉爾的 <a href="https://www.mcgill.ca/gps/funding/intl/dfw">Differential Fee Waiver</a> 例外適用部分合資格研究型碩士一年級學生，須院系提名，非自動減免。授課型通常自費，獎學金較少，須查個別課程。<a href="https://gradstudies.engineering.utoronto.ca/prospective-students/money-matters/">多倫多工程研究資助</a>。</p><p><strong>魁北克財力：</strong>蒙特婁按魁北克標準；2026 單人一年基本生活資金 CAD 24,617，另計學費和往返旅費。<a href="https://www.quebec.ca/en/education/study-quebec/required-conditions/costs-studies">魁北克政府費用標準</a>。不要套用魁北克以外 IRCC 生活費門檻。</p>
    <p><a href="https://www.educanada.ca/programs-programmes/education_cost-cout_education.aspx?lang=eng">EduCanada 費用</a> · <a href="https://www.mun.ca/become/graduate/tuition-fees-and-funding/cost-of-living/">紀念大學生活費參考</a>。以上為 2026 年 12 月核對的參考，無打工收入及獎學金假設。</p>
  </section>
  <nav class="ca-related" aria-label="加拿大留學相關頁面">
    <a href="/zh/countries/canada/study-permit/">學簽與 PAL/TAL</a>
    <a href="/zh/countries/canada/programmes/">選校與課程</a>
    <a href="/zh/countries/canada/pgwp/">畢業工簽</a>
    <a href="/zh/countries/canada/work/">在讀工作與 Co-op</a>
    <a href="/zh/countries/canada/application/">申請時間線</a>
  </nav>
  <p class="ca-caption">資料核對於${today}。需要免費估算時，可告訴 OTC 你想讀的學段、城市、入學年份和預算範圍。</p>
  <p class="ca-caption">OTC 僅協助簽證前期準備，正式簽證申請及代理由執業律師或持牌移民顧問承辦。OTC 不提供法律意見。</p>
</main>
<script>(${budgetCalculator.toString()})(${JSON.stringify(presets)});</script>
<script src="/assets/cd-detail.js" defer></script>`;

// Page-scoped overrides for the shared compact-layout rules in styles.css.
const styles = `<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">
<style id="canada-costs-style">
#ca-heading .band{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:14px}
#ca-heading .eyebrow,#ca-heading .ca-sub,#ca-heading nav a,#ca-heading p{font:inherit!important;font-size:12px!important;line-height:1.65!important;letter-spacing:normal!important}
#ca-heading .ca-sub,#ca-heading .eyebrow{color:#f2d487}
html:root body:is(body,#otc-compact-layout) #ca-heading h1{font:700 22px/1.35 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important;margin:4px 0!important}
#ca-heading nav,#canada-costs .ca-presets,#canada-costs .ca-related{display:flex;align-items:center;flex-wrap:wrap;gap:4px}
#ca-heading nav a{box-sizing:border-box;display:inline-flex;align-items:center;width:auto!important;height:28px;min-height:0!important;padding:0 8px!important;border:1px solid #d7bd7a;border-radius:4px;background:#fffaf0;color:#18273b;text-decoration:none;white-space:nowrap}
#ca-heading nav a.btn-primary{background:#ecd089;color:#17273b}
#ca-heading nav a:hover{background:#ffe8aa}
#ca-heading .otc-topic-nav a:before{content:"";width:2px;height:11px;margin-right:5px;background:#b89037}
#ca-heading .otc-topic-nav a:nth-child(2):before{background:#487a74}
#ca-heading .otc-topic-nav a:nth-child(3):before{background:#9b403b}
#ca-heading a:focus-visible{outline:2px solid white;outline-offset:2px}
#canada-costs{font-size:12px;line-height:1.65;color:#26384e}
#canada-costs section{scroll-margin-top:95px}
#canada-costs section+section,#canada-costs .ca-related{margin-top:16px;padding-top:8px;border-top:1px solid #ddd6c7}
#canada-costs .ca-related{gap:4px 14px}
#canada-costs a:not(.cd-p){color:#175c62;text-decoration:underline;text-underline-offset:3px}
#canada-costs :is(button,input,summary,a):focus-visible{outline:2px solid #156f71;outline-offset:2px}
#canada-costs summary{font-weight:700;cursor:pointer}
#canada-costs details{padding:10px 0 0}
#canada-costs .ca-caption,#canada-costs [data-note],#canada-costs .cd-region{color:#526176}
#canada-costs .ca-presets{gap:6px}
#canada-costs .ca-presets button{cursor:pointer;font:inherit;border:1px solid #a8b4bd;background:white;color:#17273b;padding:4px 10px;border-radius:4px}
#canada-costs .ca-presets button[aria-pressed=true]{background:#203c56;color:white;border-color:#203c56}
#canada-costs .ca-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 12px;margin:12px 0 8px}
#canada-costs label{display:grid;gap:4px;color:#243951}
#canada-costs input{width:100%;min-width:0;max-width:100%;padding:5px 8px;font:16px/1.25 system-ui,sans-serif;font-variant-numeric:tabular-nums;background:white;border:1px solid #a6b3bf;border-radius:4px;color:#1b3048}
#canada-costs input[aria-invalid=true]{border-color:#90342f}
#canada-costs .ca-university .cd-top{display:flex;justify-content:space-between;align-items:flex-start;gap:5px}#canada-costs .ca-university h3{margin:0}#canada-costs .ca-en{font-family:Georgia,serif;color:#74333a;font-size:11px}#canada-costs .ca-rank{background:#74333a;color:#fff;border-radius:4px;padding:2px 5px;white-space:nowrap;font-size:11px}#canada-costs .ca-fee{font-weight:700;color:#74333a;font-size:16px}#canada-costs .ca-university h4{margin:0;font-size:13px}
#canada-costs .ca-result,#canada-costs .ca-prices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
#canada-costs .ca-result{background:#f4efe4;border:1px solid #dbd2bf;border-radius:5px;padding:10px;align-items:center;gap:4px}
#canada-costs .ca-result span{display:flex;gap:4px 10px;flex-wrap:wrap;align-items:center}
#canada-costs .ca-result strong,#canada-costs .cd-card strong{font-size:16px;font-variant-numeric:tabular-nums;color:#155a53}
#canada-costs [data-error],#canada-costs .ca-result .ca-short{color:#8b302a}
#canada-costs .cd-card{display:flex;flex-direction:column;padding:12px;background:#fff;border:1px solid #dedacc;border-radius:6px;min-width:0}
#canada-costs .cd-desc{height:6.6em;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4}
@media(max-width:900px){
#ca-heading .band{grid-template-columns:minmax(0,1fr);gap:6px}
#canada-costs .ca-prices,#canada-costs .ca-fields{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:700px){
html:root body:is(body,#otc-compact-layout) #ca-heading nav a{height:22px!important;padding:0 5px!important;min-height:0!important}
#ca-heading .band,#canada-costs.band{width:100%}
#canada-costs .ca-prices,#canada-costs .ca-result{grid-template-columns:minmax(0,1fr)}
#canada-costs .ca-result span{justify-content:space-between}
#canada-costs .ca-presets span{width:100%}
}
</style>
<style id="cd-graybar">
#canada-costs .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
#canada-costs .cd .cd-btns :is(.cd-p,.cdx-btn){display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
#canada-costs .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
#canada-costs .cd .cd-btns .cd-p:hover{background:#d5dae0;color:#1b263d}
#canada-costs .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
#canada-costs .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
#canada-costs .cd .cd-btns :is(a,button):focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>`;

function render() {
  return pageShell({
    title, path: route, locale: 'zh', lang: 'zh-Hant', body,
    description: '試算加拿大留學的全年支出、每月生活費及預算差額，查閱多倫多公校和曼尼托巴大學收費，以及學簽財力證明要求。',
    image: '/assets/social/canada-study-costs-share-20261218.png?v=20261218-1',
    imageWidth: 1200, imageHeight: 600, imageAlt: title
  }).replace('專業陪跑', '專業代辦')
    .replace(/href="[^"]*styles\.css\?v=[^"]+"/, 'href="/styles.css?v=times-new-roman-20260704b"')
    .replace('</head>', styles + '\n</head>')
    .replace(/[ \t]+$/gm, '');
}

module.exports = render;
if (require.main === module) {
  fs.writeFileSync(path.join(__dirname, '..', route, 'index.html'), render());
}
