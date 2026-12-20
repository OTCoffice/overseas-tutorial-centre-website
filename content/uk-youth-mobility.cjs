const {pageShell} = require('../site');
const {readFileSync} = require('node:fs');
const data = require('./uk-youth-mobility.json');
const {title, description} = data;
const home = 'https://www.gov.uk/youth-mobility';
const rules = 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-youth-mobility-scheme';
const consult = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我想了解英國青年流動計劃及赴英求職準備。');
const checked = '2026 年 12 月 20 日';

function source(id, url, name, detail) {
  return `<div class="ym-source">
    <a href="${url}" target="_blank" rel="noopener" aria-label="${name}官方說明">官方說明</a>
    <button type="button" aria-expanded="false" aria-controls="ym-${id}" aria-label="${name}詳情">詳情</button>
  </div>
  <div class="ym-note" id="ym-${id}" hidden><p>${detail}</p>
    <small>中文摘要 · <a href="${url}">GOV.UK · ${name}</a> · 核對於${checked}</small>
  </div>`;
}

function render() {
  const seasonal = readFileSync(require.resolve('./uk-seasonal-worker.html'), 'utf8');
  const css = readFileSync(require.resolve('./uk-youth-mobility.css'), 'utf8');
  const body = `<section class="page-hero services-hero" data-hero-refined="true" data-hero-size="compact">
  <div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 打工度假聯盟</div>
      <h1>英國青年流動計劃</h1><h2>Youth Mobility Scheme · YMS</h2>
      <p class="hero-sub">日本護照持有人可在英國境外直接申請，毋須抽籤或先取得聘書。</p>
      <div class="actions">
        <a class="btn btn-primary" href="${consult}">立即諮詢</a>
        <a class="btn btn-secondary btn-back" href="/zh/work-travel-alliance/" title="打工度假聯盟">返回上級</a>
        <a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a>
      </div>
    </div>
    <aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="英國青年流動計劃分區">
      <a href="#japan-yms"><span class="hf-label">日本護照</span></a>
      <a href="#cost"><span class="hf-label">費用與存款</span></a>
      <a href="#process"><span class="hf-label">申請步驟</span></a>
      <a href="#work"><span class="hf-label">工作限制</span></a>
    </aside>
  </div></div>
</section>
<main class="ym-main" id="programmes">
  <section id="japan-yms">
    <h2 id="topic-0">日本護照赴英工作</h2>
    <p>英國青年流動計劃讓合資格的日本公民先辦簽證，再到英國求職。簽證生效後，在英國可從事大部分工作，最長 <strong>24 個月</strong>。僱主毋須為這段期間的聘用提供工簽擔保。</p>
    <p>日本申請人遞件當日須在 <strong>31 歲生日之前</strong>，簽證生效日須已滿 18 歲。曾以 YMS 身分在英國逗留，或有未滿 18 歲的子女同住或由自己供養，均不符合這項申請條件。</p>
    <p>日本在 <a href="${rules}-eligible-nationals">2026 年的名額上限為 6,000 人</a>。這是全年配額，餘額和下一年度名額須另查。持香港特區或台灣護照者須先<a href="https://www.gov.uk/guidance/youth-mobility-scheme-visa-ballot-system">抽籤</a>。計劃到農場短期工作，也可另查<a href="#seasonal-workers">季節工安排</a>。</p>
    ${source('eligibility', home+'/eligibility', 'YMS 申請資格', '不同國籍適用不同年齡上限。日本申請人若遞件時為 30 歲，其後才滿 31 歲，仍可在獲批的許可期限內居留。遞件前應查閱適用護照的要求。')}
  </section>
  <section id="cost">
    <h2>兩年費用與生活費證明</h2>
    <table><caption>一人申請 24 個月 YMS，以英鎊計算</caption>
      <thead><tr><th scope="col">項目</th><th scope="col">金額</th><th scope="col">用途</th></tr></thead>
      <tbody>
        <tr><th scope="row"><a href="${home}">申請費</a></th><td>£340</td><td>遞件時繳付</td></tr>
        <tr><th scope="row"><a href="https://www.gov.uk/healthcare-immigration-application/how-much-pay">移民醫療附加費（IHS）</a></th><td>£1,552</td><td>每年 £776，兩年一次繳清</td></tr>
        <tr class="ym-total"><th scope="row">兩項合計</th><td>£1,892</td><td>交給英國政府</td></tr>
        <tr><th scope="row">生活費證明</th><td>£2,530</td><td>留在本人帳戶，可用於抵英生活</td></tr>
      </tbody>
    </table>
    <p>例如手上有 £3,000，拿其中 £1,892 繳費後只剩 £1,108。若想繳費後仍保留 £2,530 過渡，兩筆合共要預留 <strong>£4,422</strong>。這是預算示例，政府要求證明的存款仍為 £2,530。機票、租屋押金、翻譯和可能的預約費另計。</p>
    <p>申請前，帳戶須連續 28 天每天至少有 £2,530，最後一天須在遞件前 31 天內。例子以 1 月 1 至 28 日每天達標、結單日為 1 月 28 日、2 月 5 日遞件計，符合這兩項時間要求。</p>
    ${source('finance', 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-finance', '資金證明規則', '按 FIN 7.1–7.3，從最近一份銀行證明的期末餘額日期往前計算持有期。證明須涵蓋完整期間。若中途低於要求，應從再次達標當天重新起算。')}
  </section>
  <section id="process">
    <h2 id="topic-3">申請步驟</h2>
    <ol>
      <li>預計赴英前最多 6 個月可提出申請。先用出發日、31 歲生日及存款達標日期排出遞件時間。</li>
      <li id="documents"><span id="topic-2"></span>按<a href="${home}/documents-you-must-provide">文件清單</a>準備有效護照、銀行結單及適用的結核病檢查證明。日文結單等非英文或威爾斯文文件須附認證翻譯。</li>
      <li>在英國境外<a href="${home}/apply">線上申請</a>，繳費並按指示驗證身分。完成申請、身分驗證及提交資料後，通常約 3 週收到結果。需要預約時另留時間。</li>
    </ol>
    ${source('apply', home+'/apply', '境外申請', '申請系統會按護照及個人情況指示使用 UK Immigration: ID Check 應用程式，或前往簽證申請中心提供指紋和相片。部分中心收取預約費，預約前可比較選項。')}
  </section>
  <section id="work">
    <h2>工作限制與長期聘用</h2>
    <p>以<a href="https://www.gov.uk/standard-visitor">一般訪客</a>身分入境可參加面試，通常不能直接受僱上班。持有效 YMS 則可換僱主，惟不得任職職業運動員或職業體育教練。自僱須符合場地、設備價值及不得聘人的限制。</p>
    <p>日本公民不能透過 YMS 延長至第三年，這個計劃本身也沒有直接永居途徑。面試時可問僱主，若工作超過 YMS 有效期，公司是否願意為該職位提供擔保。</p>
    <p>申請 <a href="https://www.gov.uk/skilled-worker-visa">Skilled Worker 技術工作簽證</a>須另有合資格僱主的聘書及擔保證明（CoS），並符合職業、薪酬及英語條件。即使公司有擔保資格，仍要核對實際職位及薪酬。</p>
    ${source('rules', rules, 'YMS 工作條件', '依 YMS 7.2–7.3，自僱者不得僱用員工，業務設備總值不得超過 £5,000。除本人住宅外，不得使用自己擁有的物業經營。此簽證亦限制領取公共福利。')}
  </section>
  <section id="seasonal-workers"><h2 id="topic-1">英國季節工</h2>${seasonal}</section>
  <section id="living"><h2 id="topic-4">行前與求職準備</h2>
    <p id="fees"><span id="topic-5"></span>本頁及政府連結可免費查閱。OTC 可協助整理文件清單、翻譯、住宿預算、英文履歷及面試準備，按委託範圍事先報價。簽證審批與招聘結果由主管部門及僱主決定。</p>
    <p id="contact"><a id="topic-6" href="${consult}">諮詢行前安排</a> · <a href="/zh/work-travel-alliance/">其他打工度假目的地</a></p>
    <small>YMS 資料核對於${checked}。費用及名額以遞件時英國政府公布為準。</small>
  </section>
</main>
<p class="otc-legal-note" id="otc-legal-note">OTC 負責前期文件及行前準備。需要正式簽證代理或法律意見時，由執業律師或持牌移民顧問提供。OTC 不擔任法律代理，也不提供法律意見。</p>
<script>
for (const button of document.querySelectorAll('.ym-source button')) {
  button.addEventListener('click', () => {
    const note = document.getElementById(button.getAttribute('aria-controls'));
    note.hidden = !note.hidden;
    button.setAttribute('aria-expanded', String(!note.hidden));
    button.textContent = note.hidden ? '詳情' : '收起';
  });
}
</script>`;
  const html = pageShell({title, description, current:'services', path:data.path, body,
    bodyClass:'work-travel-page uk-yms', lang:'zh-Hant', locale:'zh',
    image:data.shareImageZh+'?v='+data.socialImageVersion, imageWidth:data.socialImageWidth,
    imageHeight:data.socialImageHeight, imageAlt:'英國青年流動計劃｜日本護照免抽籤、簽證費與存款、工作權與期限'});
  return html.replace('</head>',`<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">
<style id="uk-yms">${css}</style>
</head>`).replace('<body class="work-travel-page uk-yms">','<body class="work-travel-page uk-yms" id="otc-compact-layout">');
}
module.exports = {title, description, render};
