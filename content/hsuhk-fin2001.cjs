const { pageShell } = require('../site');
const product = require('./hsuhk-fin2001.json');

const parentPath = '/zh/publishing/';
const title = 'FIN2001 財務管理溫習包';
const syllabus = 'https://www.hsu.edu.hk/hk/academic-programmes/undergraduate/btb/academic-structure-outline-of-the-programme-core-modules/?cid=221&amp;shortname=FIN2001';

const body = `
<section class="page-hero services-hero finance-hero" data-hero-refined="true" data-hero-size="compact" aria-label="${title}">
  <div class="band">
    <div class="service-hero-layout">
      <div>
        <p class="eyebrow">海外書局 · 大學教輔</p>
        <h1>${title}</h1>
        <p class="finance-subtitle">香港恒生大學 · <span lang="en">Financial Management</span></p>
        <div class="actions">
          <a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a>
          <a class="btn btn-secondary btn-back" href="${parentPath}" aria-label="返回上級：海外書局">← 返回上級</a>
          <a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a>
        </div>
      </div>
      <nav class="finance-hero-links" aria-label="頁內導覽">
        <a href="#contents">溫習內容</a>
        <a href="#sample">PDF 試閱</a>
        <a href="#purchase">購買下載</a>
      </nav>
    </div>
  </div>
</section>
<main class="finance-pack">
  <section id="contents" aria-labelledby="finance-contents">
    <h2 id="finance-contents">溫習內容</h2>
    <p>五頁 PDF 收錄三道英文原創題。公式、計算步驟和常見錯誤都以英文和繁體中文對照。</p>
    <ul class="finance-topics">
      <li><strong>貨幣時間價值</strong><span>畫現金流時間線，計算現值與終值。</span></li>
      <li><strong>項目現金流及淨現值</strong><span>計算各期現金流和淨現值，判斷是否接受項目。</span></li>
      <li><strong>債券與資本資產定價模型</strong><span>用折現計債券價格，以 CAPM 算所需回報率。</span></li>
    </ul>
    <p class="finance-source"><a href="${syllabus}">恒大 FIN2001 官方課程大綱</a> · 習題由海外書局原創編寫。</p>
  </section>

  <section id="sample" aria-labelledby="finance-sample">
    <h2 id="finance-sample">試閱</h2>
    <a class="finance-control" href="/assets/past-papers/hsuhk-fin2001-sample.pdf">開啟 PDF 試閱（1 頁）</a>
  </section>

  <section id="purchase" aria-labelledby="finance-purchase">
    <h2 id="finance-purchase">購買下載</h2>
    <p>單次購買可下載完整 PDF。</p>
    <div class="finance-controls" data-finance-product="${product.slug}">
      <button type="button" class="finance-control finance-buy" data-finance-buy aria-describedby="finance-status" disabled>HK$4 購買 PDF</button>
      <a class="finance-control finance-buy" data-finance-download hidden>下載完整 PDF</a>
      <button type="button" class="finance-control" data-finance-retry hidden>重新核對付款</button>
    </div>
    <p id="finance-status" class="finance-status" role="status" aria-live="polite">暫未開放購買。</p>
    <p class="otc-pay-note">付款前請先下載閱讀<a href="/downloads/otc-confidentiality-undertaking.pdf" download>《資料保密承諾》</a>。</p>
  </section>
</main>
<script defer src="/assets/past-papers/checkout.js"></script>`;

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
  imageAlt: title,
  bodyClass: 'finance-pack-page',
  noindex: true,
  body
})
  .replace('<head>', '<head>\n  <meta name="referrer" content="no-referrer">')
  .replace('</head>', '  <link rel="stylesheet" href="/assets/past-papers/fin2001.css">\n</head>')
  .replace('class="page-parent-link" href="/past-papers/"', 'class="page-parent-link" href="' + parentPath + '"')
  .replace(/[ \t]+$/gm, '');
