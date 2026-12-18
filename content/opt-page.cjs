const { pageShell } = require('../site');
const { heroFacts } = require('./hero-facts.cjs');
const allFacts = require('./hero-facts.json');
const baseStyle = require('./compact-academic-style.cjs')('opt-page');

const style = `<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">
<style>
body.opt-page .consolidated-page{max-width:1120px;box-sizing:border-box;margin:auto;padding:0 0 20px;overflow-wrap:anywhere}
body.opt-page .consolidated-page :is(section,h2,details)[id]{scroll-margin-top:92px}
body.opt-page .consolidated-page section{border-bottom:none;padding:14px 0 0}
body.opt-page .consolidated-page section h2{border:0;border-left:3px solid #b7892c;padding:0 0 0 10px;margin:2px 0 9px}
html:root body.opt-page .consolidated-page :is(p,dd,blockquote,li){font:var(--guide-text)!important}
body.opt-page .consolidated-page :is(p,blockquote){margin:6px 0 10px}
body.opt-page .consolidated-page .opt-question{color:#183747;font-weight:700!important}
body.opt-page .opt-dates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0}
body.opt-page .opt-dates div{padding:12px 14px;background:#f8f5ee;border-top:2px solid #b7892c}
body.opt-page .opt-dates dt,body.opt-page summary{font-size:14px;line-height:1.5;color:#74333a;font-weight:700}
body.opt-page .opt-dates dd{margin:4px 0 0}
body.opt-page .opt-example{padding:8px 12px;background:#f3f6f9}
body.opt-page .consolidated-page blockquote{padding:10px 14px;background:#eef4f6;border-left:3px solid #36596a}
body.opt-page .consolidated-page details{padding:10px 12px;border:1px solid #dfdacd;margin:10px 0}
body.opt-page .consolidated-page summary{cursor:pointer}
body.opt-page .consolidated-page a{text-decoration:underline;text-underline-offset:3px}
body.opt-page .consolidated-page :is(a,summary):focus-visible{outline:2px solid #74333a;outline-offset:3px}
body.opt-page .consolidated-page .opt-note{color:#58636f}
@media(max-width:700px){
body.opt-page .opt-dates{grid-template-columns:1fr;gap:8px}
html:root body.opt-page.professional-page .services-hero .band{width:calc(100% - 32px);padding-inline:0!important}
html:root body.opt-page.professional-page .services-hero .service-hero-layout{min-width:0}
html:root body.opt-page .consolidated-page{width:calc(100% - 32px);padding-inline:0!important}
}
</style>`;

module.exports = a => {
  const facts = allFacts[a.path.replace(/\/$/,'')];
  const cover = a.shareImageZh+'?'+a.socialImageVersion;
  const hero = `<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · ${a.sub}</div><h1>${a.name}</h1>
    <p class="hero-sub">${a.summaryZh}</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('你好，我想確認美國 OPT 求職表的英文問法。')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/insights/">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside>
  </div></div></section>`;
  const body = `${hero}<main class="consolidated-page">
  ${a.body}
  <section><h2 id="topic-3">求職資料與諮詢</h2>
  <p><a href="${a.related}">${a.relatedName}</a> · <a href="/zh/services/english-cv-interview-support/">英文履歷與面試</a></p>
  <p>需要核對問句，可把欄位原文和預計到職日傳給 OTC。請遮住姓名、聯絡方式、證件及申請編號。</p></section>
  <details id="topic-4"><summary>官方資料與校方指引 · ${a.updated} 核對</summary>
  <ul>${a.sources.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul></details>
  <p class="opt-note" id="otc-legal-note">OTC 提供求職文件及英文溝通支援，不代辦工作許可、不簽署 I-983，也不提供法律意見或保證錄用。個人工作資格請先向校方 DSO 核對，涉及法律意見或代理請洽美國合資格移民律師。</p>
  </main>`;
  const page = pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',
    bodyClass:'opt-page professional-page',description:a.summaryZh,image:cover,
    imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body,shareAtBottom:true});
  return heroFacts(page,facts).replace('</head>',baseStyle+style+'</head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
