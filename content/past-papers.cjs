const { pageShell } = require('../site');
const product = require('./past-papers.json');

const body = `
<section class="page-hero services-hero archive-hero" data-hero-refined="true" data-hero-size="compact" aria-labelledby="archive-title">
  <div class="band">
    <div class="service-hero-layout">
      <div>
        <p class="eyebrow">海外書局 · 香港及英國</p>
        <h1 id="archive-title">大學題庫</h1>
        <p class="archive-subtitle">按院校及專業找歷屆試卷，練習題附英中雙語詳解。</p>
        <div class="actions">
          <a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a>
          <a class="btn btn-secondary btn-back" href="/zh/publishing/" aria-label="返回海外書局">返回上級</a>
          <a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a>
        </div>
      </div>
      <nav class="archive-links" aria-label="頁內導覽">
        <a href="#practice">試答</a>
        <a href="#archive">歷年紀錄</a>
        <a href="#official-sources">官方資料</a>
        <a href="#pack-title">溫習包</a>
      </nav>
    </div>
  </div>
</section>

<main class="archive-main">
  <section id="practice" aria-labelledby="practice-title">
    <h2 id="practice-title">原創練習</h2>
    <p class="archive-guide">按課綱編寫的 OTC 原創題。先試算一個數值，再逐步核對解法。院校和專業篩選亦適用於下方歷年紀錄。</p>
    <div class="archive-filters" id="archive-filters" hidden>
      <label class="archive-search" for="archive-query">搜尋
        <input id="archive-query" type="search" placeholder="院校、科目代碼或考點">
      </label>
      <label for="archive-institution">院校
        <select id="archive-institution"><option value="">全部院校</option></select>
      </label>
      <label for="archive-field">專業領域
        <select id="archive-field"><option value="">全部專業</option></select>
      </label>
      <label for="archive-module">科目
        <select id="archive-module"><option value="">全部科目</option></select>
      </label>
      <label for="archive-topic">主題
        <select id="archive-topic"><option value="">全部主題</option></select>
      </label>
    </div>
    <div class="archive-tools" id="archive-tools" hidden>
      <div class="archive-views" role="group" aria-label="習題清單">
        <button id="archive-all" type="button" aria-pressed="true">全部習題</button>
        <button id="archive-saved" type="button" aria-pressed="false">我的溫習清單 <span id="archive-saved-count"></span></button>
      </div>
      <label class="archive-language" for="archive-bilingual">
        <input id="archive-bilingual" type="checkbox" checked>
        顯示繁體中文對照
      </label>
    </div>
    <p id="archive-status" class="archive-status" role="status">正在讀取題庫。</p>
    <noscript><p>請啟用 JavaScript 以搜尋題庫和逐步查看解答。</p></noscript>
    <p id="archive-storage-note" class="archive-storage-note" hidden>溫習清單儲存在此瀏覽器。</p>
    <div id="archive-questions" class="archive-questions"></div>
  </section>

  <section id="archive" aria-labelledby="archive-year-title">
    <h2 id="archive-year-title">歷年紀錄</h2>
    <p>資料包括課綱、複習資料、考試時間表和試卷線索。「試卷線索」包括封面、片段及待核資料。「校內」只列校方限制取閱的卷次數目。公開原卷連至校方網站，綜合卷可按題號查閱。</p>
    <div class="archive-year-selector">
      <label>科目 <select id="archive-subject"><option value="">全部科目</option></select></label>
      <label>學年 <select id="archive-year"><option value="">全部學年</option></select></label>
      <label>資料類別 <select id="archive-kind"><option value="">全部官方資料</option><option value="paper">公開原卷</option><option value="outline">課程大綱</option><option value="other">其他官方資料</option></select></label>
    </div>
    <p id="archive-summary" role="status"></p>
    <table class="archive-table">
      <thead><tr><th scope="col">學年</th><th scope="col">資料總數</th><th scope="col">試卷線索</th><th scope="col">校內</th><th scope="col">公開原卷</th></tr></thead>
      <tbody id="archive-years"></tbody>
    </table>
  </section>

  <section id="official-sources" aria-labelledby="source-title">
    <h2 id="source-title">官方資料</h2>
    <p>按上方科目、學年及類別篩選校方連結。校方保留原卷版權。</p>
    <p id="archive-link-count" role="status"></p>
    <ul id="archive-sources" class="archive-sources"></ul>
  </section>

  <section class="archive-pack" aria-labelledby="pack-title">
    <h2 id="pack-title">PDF 溫習包</h2>
    <p>FIN2001 另有五頁原創溫習包，內含三道不同的練習及雙語題解。可先試閱第一頁公式表。</p>
    <a class="archive-link" href="/past-papers/hsuhk-fin2001/">FIN2001 財務管理溫習包 →</a>
  </section>
</main>
<script defer src="/assets/past-papers/catalogue.js"></script>`;

module.exports = () => pageShell({
  title: product.titleZh,
  current: 'publishing',
  lang: 'zh-Hant',
  locale: 'zh',
  path: product.path,
  description: product.summaryZh,
  image: product.shareImageZh + '?v=' + product.socialImageVersion,
  imageWidth: product.socialImageWidth,
  imageHeight: product.socialImageHeight,
  imageAlt: '大學題庫',
  bodyClass: 'archive-page',
  noindex: true,
  body
})
  .replace('<head>', '<head>\n  <meta name="referrer" content="no-referrer">')
  .replace('</head>', '  <link rel="stylesheet" href="/assets/past-papers/catalogue.css">\n</head>')
  .replace('class="page-parent-link" href="/"', 'class="page-parent-link" href="/zh/publishing/"')
  .replace(/[ \t]+$/gm, '');
