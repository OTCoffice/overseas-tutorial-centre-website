// Undergraduate comparison on the Canadian university directory, reviewed 2026-12-20.
const title = '加拿大大學｜商科本科選校、Rotman 與 Sauder、港大雙學位';
const desc = '比較多倫多大學 Rotman Commerce、UBC Sauder 和港大雙學位的實習方式、兩地課表及 2027 年申請日期，另附加拿大院校名錄。';
const cover = {
  title, description:desc, image:'/assets/social/canada-universities-share-20261220.png?v=20261220-1',
  imageWidth:1200, imageHeight:600, imageAlt:'加拿大大學｜商科本科選校 · Rotman 與 Sauder、港大雙學位、實習與申請日期',
  shareAtBottom:true
};

const programmes = [
  {
    name:'Rotman Commerce', campus:'多倫多大學 · 多倫多', degree:'BCom',
    intro:'想在多倫多找金融或顧問實習，可優先看 Rotman。僱主全年透過學院招聘，暑期實習要自行申請，課程沒有正式的 Co-op。',
    date:'1 月 15 日申請，2 月 1 日交補充申請及文件。兩項均於美東時間晚上 11:59 截止。',
    dates:'https://rotmancommerce.utoronto.ca/future-students/important-dates/',
    official:'https://rotmancommerce.utoronto.ca/future-students/who-recruits-at-rotman-commerce/',
    more:'校方列出的招聘機構包括金融業的 BMO、TD Bank，以及顧問業的 Bain 和 BCG。這份名單可用來查目標僱主，當季是否有職缺要看招聘公告。申請時，學院會連同成績審閱書面及錄影回答。',
    reference:'https://rotmancommerce.utoronto.ca/future-students/what-we-look-for/', label:'Rotman 甄選方式'
  },
  {
    name:'UBC Sauder', campus:'英屬哥倫比亞大學 · 溫哥華', degree:'BCom',
    intro:'想在溫哥華讀商科，並把有薪工作排進學期，可考慮 Sauder。Co-op 要另外申請，獲選後穿插三段各四個月的工作。',
    date:'1 月 15 日前遞交 UBC 申請，選擇 Bachelor of Commerce。備妥個人陳述及錄影面試連結。',
    dates:'https://www.sauder.ubc.ca/bachelor-commerce/program-admission/bcom-application-deadline',
    official:'https://www.sauder.ubc.ca/coop',
    more:'全日制學生須符合成績要求，可在大二或大三初申請 Co-op。入選後仍須自己投遞履歷、面試及取得聘書。沒加入 Co-op 也可以自行申請一般暑期實習。',
    reference:'https://mybcom.sauder.ubc.ca/career-experience/co-op-program/faqs', label:'Sauder 實習常見問題'
  },
  {
    name:'Sauder × HKU', campus:'香港大學及 UBC · 香港／溫哥華', degree:'BBA ＋ BCom',
    intro:'想在香港和加拿大兩地發展，可選四年雙學位。大一、大四在香港，大二、大三在溫哥華。只接受中學直升，已有專上就讀經歷者不適用。',
    date:'1 月 15 日前申請 UBC BCom，1 月 31 日前另交雙學位補充申請及文件。雙學位落選仍會單獨審理 BCom。',
    dates:'https://admissions.hku.hk/programmes/hku-ubc',
    official:'https://www.sauder.ubc.ca/programs/bachelors-degrees/bachelor-commerce/overview/study-globally/hku-dual-degree',
    more:'兩校可選不同方向，例如在港大主修金融、在 UBC 專修商業科技管理。學生可用兩校求職平台，也可申請 Sauder Co-op。申請人須符合兩校及兩個課程的要求，另交 250 至 500 字英文動機短文及 BCom 錄影面試連結。',
    reference:'https://admissions.hku.hk/programmes/hku-ubc', label:'港大入學條件及申請步驟'
  }
];

function card(p) {
  return `<article class="ca-programme">
    <div class="ca-meta"><span>${p.campus}</span><span>${p.degree}</span></div>
    <h3>${p.name}</h3>
    <p>${p.intro}</p>
    <p class="ca-date"><a href="${p.dates}">2027 秋季申請 ↗</a><br>${p.date}</p>
    <div class="ca-action">
      <a href="${p.official}" aria-label="${p.name} 官方說明">官方說明</a>
      <details><summary aria-label="${p.name} 詳情">詳情</summary>
        <div class="ca-excerpt"><strong>校方資料中文摘要 · 2026 年 12 月 20 日核對</strong>
          <p>${p.more}</p><a href="${p.reference}">${p.label} ↗</a>
        </div>
      </details>
    </div>
  </article>`;
}

function hero(n, parent) {
  return `<section id="ca-hero" class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 大學申請</div>
    <h1 class="uni-hero-name">加拿大大學</h1>
    <h2 class="uni-hero-en">Canada · 商科本科選校與院校名錄</h2>
    <p class="hero-sub">比較 Rotman、Sauder 和港大雙學位的實習與申請安排。</p>
    <div class="actions"><a class="btn btn-primary" href="#consultation">立即諮詢</a><a class="btn btn-secondary btn-back" href="${parent}" title="大學申請顧問">返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel" aria-label="加拿大大學頁內導覽">
      <a href="#rotman-sauder">商科本科 3 項</a><a href="#universities">院校專頁 ${n} 所</a>
      <a href="#preparation">申請準備</a><a href="#official">官方資料</a>
    </aside></div></div></section>`;
}

const section = `<section class="uni-section" id="rotman-sauder" aria-labelledby="ca-business-title">
  <div class="ca-heading"><h2 id="ca-business-title">商科本科選校｜Rotman 與 Sauder</h2><span>2027 秋季入學 · 2026 年 12 月 20 日核對</span></div>
  <p>第一份工作想在哪個城市找？目標在多倫多，留在當地讀書方便參加招聘活動。也想在香港求職，港大雙學位的大四就在香港。打算回加拿大工作的話，建議大三離開溫哥華前就聯絡僱主，問清楚能否在海外面試。</p>
  <div class="ca-grid">${programmes.map(card).join('')}</div>
  <div class="ca-planning">
    <div><h3>雙學位的課表有多緊？</h3>
    <p>UBC 列出全程 144 學分，大二課表列 37 學分，大三最多 36 學分。例如大一若在港大修妥符合要求的財務會計，便可少留一科到大二補修。若想加入 Co-op，先請兩校確認工作學期和回港時間能否配合。<a href="https://mybcom.sauder.ubc.ca/hku-dual-degree-program">逐年課表 ↗</a></p></div>
    <div><h3>兩校就業率怎樣看？</h3>
    <p><a href="https://rotmancommerce.utoronto.ca/future-students/internships/">Rotman Commerce</a> 統計畢業後九個月內的就業情況，<a href="https://www.sauder.ubc.ca/coop">Sauder Co-op</a> 則統計參加該計劃的畢業生在六個月內獲聘的情況。兩者追蹤時間及學生群體不同，不能據此判定哪個課程較易就業，也不能推算港大雙學位的結果。</p></div>
  </div>
</section>`;

const head = `<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">
<style id="ca-business-styles">
html:root body:is(body,#otc-compact-layout) #ca-hero h1{font:700 24px/1.3 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important}
html:root body:is(body,#otc-compact-layout) :is(#ca-hero .eyebrow,#ca-hero h2,#ca-hero .hero-sub,#ca-hero .actions .btn,#ca-hero .service-hero-panel:not(#hero-facts)>a,#rotman-sauder p,#rotman-sauder .ca-action :is(a,summary)){font:400 12px/1.65 var(--font-ui)!important;letter-spacing:normal!important}
html:root body:is(body,#otc-compact-layout) #ca-hero .service-hero-panel:not(#hero-facts)>a{flex-direction:row!important;align-items:center!important;padding:6px 12px!important}
html:root body:is(body,#otc-compact-layout) #ca-hero .service-hero-panel:not(#hero-facts)>a::before{top:calc(50% - 5.5px)!important}
html:root body:is(body,#otc-compact-layout) #ca-hero .service-hero-panel:not(#hero-facts){justify-self:end;max-width:520px;width:100%}
#ca-hero a:focus-visible,#rotman-sauder :is(a,summary):focus-visible{outline:2px solid #cc9b36;outline-offset:2px}
#rotman-sauder,.uni-main .uni-section[id]{scroll-margin-top:90px}
#rotman-sauder{font:400 12px/1.65 var(--font-ui);color:#263b50}
#rotman-sauder a{color:#185e65;text-decoration:underline;text-underline-offset:3px}
#rotman-sauder .ca-heading,#rotman-sauder .ca-meta{display:flex;align-items:baseline;justify-content:space-between;gap:3px 8px;flex-wrap:wrap}
#rotman-sauder .ca-heading{border-bottom:1px solid #d7c7a2;color:#546174;padding-bottom:4px}
#rotman-sauder .ca-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:stretch}
#rotman-sauder .ca-programme{display:flex;flex-direction:column;min-width:0;padding:12px 14px;background:#fffefa;border:1px solid #ded9cc;border-radius:6px;--accent:#873b3b}
#rotman-sauder .ca-programme:nth-child(2){--accent:#19655b}
#rotman-sauder .ca-programme:nth-child(3){--accent:#805d20}
#rotman-sauder .ca-meta{color:var(--accent);padding-left:8px;border-left:2px solid currentColor}
#rotman-sauder .ca-programme h3::after{display:block;content:"";width:36px;height:1px;background:#bc9544;margin-top:6px}
html:root body:is(body,#otc-compact-layout) #rotman-sauder .ca-programme p.ca-date{margin-top:auto!important;padding-top:6px;border-top:1px solid #e6e2dc;min-height:calc(4 * 1.65em + 7px)}
#rotman-sauder .ca-action details{padding:0!important;margin:0!important;border:none!important;background:none!important}
@media(max-width:760px){html body .uni-main #rotman-sauder{scroll-margin-top:174px!important}}
#rotman-sauder .ca-action{position:relative;background:#e1e4e8;border:1px solid #c8ced6;overflow:hidden;border-radius:5px}
#rotman-sauder .ca-action>a,#rotman-sauder .ca-action summary{display:flex;align-items:center;justify-content:center;height:36px;width:50%;min-width:0;text-decoration:none;white-space:nowrap;cursor:pointer;outline-offset:-3px}
#rotman-sauder .ca-action>a{position:absolute;left:0;top:0;color:#364152}
#rotman-sauder .ca-action>a:hover{background:#d5dae0}
#rotman-sauder .ca-action summary{margin-left:auto;background:#4b5563;color:white;border-left:1px solid #c8ced6;list-style:none}
#rotman-sauder .ca-action summary::-webkit-details-marker{display:none}
#rotman-sauder .ca-action summary:hover{background:#374151}
#rotman-sauder .ca-excerpt{padding:10px;background:#fff;border-top:1px solid #c8ced6}
#rotman-sauder .ca-planning{display:grid;grid-template-columns:1fr 1fr;gap:0 20px;margin-top:12px;padding:6px 14px;background:#f4f2ec;border-radius:4px}
@media(max-width:900px){
  #rotman-sauder .ca-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  #rotman-sauder .ca-programme:last-child{grid-column:1/-1}
  html:root body:is(body,#otc-compact-layout) #ca-hero .service-hero-panel:not(#hero-facts){justify-self:start}
}
@media(max-width:700px){
  #rotman-sauder .ca-grid,#rotman-sauder .ca-planning{grid-template-columns:1fr}
  html:root body:is(body,#otc-compact-layout) #ca-hero h1{font-size:22px!important}
  html:root body:is(body,#otc-compact-layout) #ca-hero .actions,html:root body:is(body,#otc-compact-layout) #ca-hero .service-hero-panel:not(#hero-facts){display:flex!important;flex-wrap:wrap!important;gap:4px!important;margin-top:4px!important;max-width:100%;min-width:0}
  html:root body:is(body,#otc-compact-layout) #ca-hero :is(.actions .btn,.service-hero-panel:not(#hero-facts)>a){box-sizing:border-box!important;min-height:0!important;height:22px!important;width:max-content!important;min-width:0!important;padding:0 5px!important;white-space:nowrap!important;flex:0 0 auto!important}
}
</style>`;

module.exports = {title, desc, cover, hero, section, head};
