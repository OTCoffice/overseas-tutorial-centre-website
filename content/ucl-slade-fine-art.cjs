const { pageShell } = require('../site.js');
const guide = require('./ucl-slade-fine-art.json');

const portfolio = 'https://www.ucl.ac.uk/slade/study/ba-bfa-portfolio-guidance/';
const rules = 'https://www.ucl.ac.uk/study/prospective-students/undergraduate/how-apply/entry-requirements';
const courses = 'https://www.ucl.ac.uk/study/prospective-students/undergraduate/courses/';

module.exports = () => pageShell({
  title: guide.titleZh, description: guide.summaryZh, path: guide.path,
  lang: 'zh-Hant', locale: 'zh', current: 'study-planning',
  image: guide.shareImageZh, imageWidth: 1200, imageHeight: 600, imageAlt: guide.titleZh,
  body: `
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
  <div><h1>UCL Slade 純藝術</h1><p class="hero-sub">作品集與 A-level 選科</p>
  <p>了解 Fine Art BA／BFA 如何收作品集，以及攝影、純藝術和中文如何納入選科計劃。</p>
  <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn" href="/zh/study-planning/">← 返回留學規劃</a><a class="btn" href="/zh/site-directory/">全站目錄</a></div></div>
  <aside class="service-hero-panel"><a href="#portfolio"><strong>作品集</strong><span>一份 PDF 與選件重點</span></a><a href="#photography"><strong>攝影</strong><span>媒介與高中作業</span></a><a href="#alevel"><strong>選科</strong><span>首選科目與中文成績</span></a></aside>
</div></div></section>
<main class="band consolidated-page">
  <section id="portfolio"><h2>作品集</h2>
    <p>Slade 公開的 BA／BFA 指引要求提交<strong>一份作品集 PDF</strong>，最多 20 頁，檔案上限 450 MB。另可上傳最多兩段選交影片，分別用於動態作品與速寫本。將近期完成的作品與創作研究分頁，並在作品所在頁註明名稱、日期、尺寸及媒介或製作過程。可選入能顯示個人創作方向的校外自主作品。</p>
    <p>同時修讀攝影和 Fine Art，可以從不同課程與自主項目挑選作品，按創作主題組成同一份 Slade 作品集。申請其他院校時，按各校規格另作取捨。提交前核對申請年度的指引和上傳通知。</p>
    <p><a href="${portfolio}">Slade BA／BFA 官方作品集指引 ↗</a></p>
  </section>
  <section id="photography"><h2>攝影媒介</h2>
    <p>攝影作品可按創作項目編排。例如以一組照片觀察同一場所怎樣隨時間改變，用拍攝、選片及排序說明作品的發展，再選入最能表達想法的成品。</p>
    <p>若在高中同時選修 Fine Art 和 Photography，先向任課學校確認排課、Fine Art 可否以攝影為主要媒介、是否須接觸其他媒介，以及兩科的作業與評核證據如何區分。這些安排取決於高中及考試規格。</p>
  </section>
  <section id="alevel"><h2>A-level 選科</h2>
    <p>UCL 現行 Fine Art BA 和 BFA 課程頁均列標準 A-level 要求為 <strong>ABB</strong>，另須提交作品集。至少兩門須取自 UCL 的首選 A-level 科目表。該表列有 Art and Design: Fine Art、Art and Design: Photography、Mathematics 和 Chinese。</p>
    <p>「數學＋攝影＋Fine Art」可作為向高中及 Slade 核對的組合。請提供考試局和完整科目名稱，確認 Fine Art 與 Photography 能否同時計入個別錄取條件。首選科目表說明各科的一般地位，具體錄取條件以 UCL 書面確認為準。</p>
    <h3>中文與第三門</h3>
    <p>UCL 的一般政策會考慮母語 A-level，亦可能按與學位最相關的三門科目發出錄取。外考中文能否計入高中三門正課，由高中確認。能否用於滿足 Slade 的個別 offer，則由 UCL 確認。得到兩邊書面答覆前，可先把中文列為額外科目。</p>
    <p><a href="${rules}">UCL 官方 A-level 入學規則 ↗</a> · <a href="${courses}fine-art-ba">Fine Art BA ↗</a> · <a href="${courses}fine-art-bfa">Fine Art BFA ↗</a></p>
  </section>
  <p><small>資料核對日期：2026 年 12 月 8 日。申請時請以該屆招生頁及正式通知為準。</small></p>
  <section aria-label="相關服務"><h2>相關服務</h2><p><a href="/zh/services/art-portfolio-coaching/">藝術與設計作品集輔導</a></p></section>
</main>`
});
