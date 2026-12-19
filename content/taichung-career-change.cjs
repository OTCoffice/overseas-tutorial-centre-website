const { pageShell } = require('../site');
const { heroFacts } = require('./hero-facts.cjs');
const { renderCardDirectory } = require('./card-directory.cjs');
const { css, graybar } = require('./card-page-styles.cjs');
const a = require('./taichung-career-change.json');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

const style = `<style>
.tw-main{max-width:1120px;margin:0 auto;padding:16px 18px 32px;color:#1b263d;overflow-wrap:anywhere}
.tw-main #directory{padding:0 0 12px;scroll-margin-top:90px}
.tw-main .tw-block{padding:16px 18px;border:1px solid #ddd6c3;border-radius:10px;background:#fff;scroll-margin-top:95px;font-size:14px;line-height:1.7}
.tw-main .tw-block h2{margin:0 0 8px;color:#183148;font-size:18px;line-height:1.4}
.tw-block p{margin:7px 0 0}.tw-block a{color:#74333a;text-decoration:underline;text-underline-offset:3px}
.tw-main #interview{background:#f9f6ee;border-left:4px solid #ae9340;padding:10px 14px}
.tw-main #interview p{margin:0}
.tw-main .tw-split{display:grid;gap:14px;grid-template-columns:1fr 1fr;align-items:start}
.tw-main .tw-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.tw-pair fieldset{min-width:0;margin:0;border:1px solid #ddd6c3;border-radius:8px;padding:8px}
.tw-pair legend{font-weight:700;color:#74333a;padding:0 4px}
.tw-pair label{display:block;font-size:12px}
.tw-pair input{width:100%;box-sizing:border-box;min-height:36px;margin:3px 0 7px;border:1px solid #979da1;border-radius:4px;background:#fff;color:#12273b;font-size:16px;padding:4px 7px}
.tw-main output,.tw-main .tw-example{display:block;background:#f9f6ee;padding:10px 12px;border-radius:6px}
.tw-main output{font-weight:700;color:#74333a}
.tw-main .tw-block h3{margin:16px 0 4px;font-size:15px}
.tw-main .tw-block :focus-visible{outline:2px solid #74333a;outline-offset:2px}
@media(max-width:780px){.tw-main .tw-split{grid-template-columns:minmax(0,1fr)}.tw-main{padding:10px 12px 22px}.tw-main .tw-block{padding:12px}.tw-main .tw-pair{gap:6px}.tw-main #directory .cd-search{min-width:0;width:220px;max-width:100%}}
@media(max-width:700px){
  html:root body.professional-page.tw-return:is(body,#otc-compact-layout) .services-hero .band{padding-inline:12px!important}
  html:root body.professional-page.tw-return:is(body,#otc-compact-layout) .services-hero .service-hero-layout{padding-inline:0!important}
  html:root body.professional-page.tw-return:is(body,#otc-compact-layout) .services-hero{background:linear-gradient(90deg,#10263b 94%,#74333a 94% 97%,#ae9340 97% 98%,#10263b 98%)!important}
  html:root body.professional-page.tw-return:is(body,#otc-compact-layout) .services-hero .hero-sub{padding-right:5%}
}
@media(max-width:360px){
  html:root body.professional-page.tw-return:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{max-width:210px!important}
}
</style>`;

function schedule(label,days,minutes,extra) {
  return `<fieldset><legend>${label}</legend>
    <label>每月出勤天數<input type="number" value="${days}" min="1" max="31" required></label>
    <label>每日來回分鐘<input type="number" value="${minutes}" min="0" max="720" required></label>
    <label>每月額外工時<input type="number" value="${extra}" min="0" max="300" step="any" required></label>
  </fieldset>`;
}
const script = `<script>
(()=>{
  const now = new Date();
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(now);
  if(now >= new Date('2026-12-22T16:00:00+08:00')) document.getElementById('interview').hidden = true;
  document.querySelectorAll('.tw-main .cd-badge').forEach(b=>{
    if (b.textContent.slice(-10) < today) b.textContent = '已過刊登期限';
  });
  const box = document.getElementById('compare-hours');
  const out = document.getElementById('totals');
  function refresh(){
    const fields = [...box.querySelectorAll('input')];
    if(fields.some(el=>!el.validity.valid)){out.textContent='請確認天數為 1 至 31，通勤分鐘和額外工時可填 0。';return}
    const [d,m,h,e,n,k] = fields.map(el=>el.valueAsNumber);
    const x=d*8+d*m/60+h, y=e*8+e*n/60+k;
    const fmt=t=>Number(t.toFixed(1));
    const delta=fmt(Math.abs(x-y));
    out.textContent='甲約 '+fmt(x)+' 小時，乙約 '+fmt(y)+' 小時。'+(delta ? (x>y?'乙':'甲')+'每月少花約 '+delta+' 小時。':'兩者花的時間相同。');
  }
  box.addEventListener('input',refresh);refresh();
})();
</script>`;

module.exports = function render(){
  const hero = `<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 澳洲回台求職</div><h1>${a.name}</h1>
    <p class="hero-sub">${a.summaryZh}</p><div class="actions">
    <a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('我想核對台中職缺和履歷')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/learning/#careers">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const event = `<section id="interview" class="tw-block" aria-label="現場徵才"><p><strong>2026 年 12 月 22 日（二）14:00–16:00</strong>　<a href="${esc(a.jobs.find(j=>j.code==='14857939').href)}">振鋒企業現場徵才</a>。二廠組裝職缺月薪新台幣 35,000 元起，須配合產線加班。</p>
    <p>帶履歷到台中市府就業服務台（西屯區臺灣大道三段 99 號文心樓 1 樓）面試。上班地點在西屯工業區。出發前可致電 04-2228-9111 轉 35650 確認名額。</p></section>`;
  const cards = a.jobs.map(j=>({
    id:j.id,tab:j.tab,region:j.area+' · '+j.company,title:j.title,
    badge:'至 '+j.end,chips:j.requirements,
    desc:`<p class="guide-text"><strong>${j.pay.endsWith(' 起') ? j.pay.slice(0,-2)+' 元起' : j.pay+' 元'}</strong>　${j.work}</p>`,
    primary:{label:'官方說明',href:j.href},
    more:`<p><strong>中文摘要</strong></p><p>${j.detail}</p><p><strong>面試時可以這樣問</strong></p><p>「${j.ask}」</p><p>台灣就業通職缺編號 ${j.code}，刊登至 ${j.end}。${a.updated} 核對，薪資以新台幣按月列示。</p>`
  }));
  const dir = renderCardDirectory({
    title:'台中六個職缺怎麼選？',subtitle:'台灣就業通公開職缺，2026 年 12 月 19 日核對。月薪以新台幣列示，點「詳情」看班別、條件和面試問法。名額可能提前額滿，請向雇主確認。OTC 未代徵。',
    searchPlaceholder:'搜尋公司、地區、技能',groupTitle:'職缺比較',
    tabs:[{id:'plant',label:'廠務裝機'},{id:'team',label:'其他職務'}],cards
  }).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>');
  const extra = `<div class="tw-split"><section class="tw-block" id="hours">
    <h2>同樣月薪，每月差幾小時？</h2>
    <p>試算兩份工作各要花多少時間。假設每天工作 8 小時，出勤天數含週六。超出每天 8 小時的部分加總後填入「每月額外工時」，避免整天重複計算。</p>
    <div class="tw-pair" id="compare-hours">${schedule('工作甲',22,60,4)}${schedule('工作乙',20,30,0)}</div>
    <output id="totals" aria-live="polite">甲約 202 小時，乙約 170 小時。乙每月少花約 32 小時。</output>
    <p>投入時間為出勤天數乘以 8 小時，再加通勤和額外工時。預填數字只是假設。通勤只用來比較生活安排，這裡不計法定工時或薪資。</p>
    <h3>加班沒滿一小時怎麼算？</h3>
    <p>勞動部說明，確屬加班的時間應計至分鐘。例如多工作 20 分鐘，按 20/60 小時計給加班費。週六出勤要先看當天在班表上屬於哪一種工作日或休假日。可把班表、打卡紀錄和薪資單放在一起核對。</p>
    <p><a href="${a.sources.overtime}">勞動部加班費說明</a>　<a href="${esc(a.sources.contract)}">勞動契約應約定的事項</a></p>
  </section>
  <section class="tw-block" id="experience">
    <h2>澳洲工地經驗，回台怎麼寫？</h2>
    <p>先挑一件自己確實做過的事，寫清楚做了什麼、怎麼檢查、發現問題交給誰。以下是假設例句，只保留符合自己經歷的部分。</p>
    <h3>想繼續動手做，先看組裝</h3>
    <p class="tw-example">「依師傅標記量測木料，安裝前逐一核對尺寸。發現長度和標記不符時，先分開放，再請師傅確認。」</p>
    <p>面試時可以說明用過哪些工具、哪些工序能獨立完成。沒操作過扭力測試，就問新人怎麼受訓。</p>
    <h3>想轉監造，先寫一次交接</h3>
    <p class="tw-example">「協助外牆施工時按區域整理完工照片，標註缺料和待補位置，交給工班領班確認，隔天逐項核對。」</p>
    <p>有監工經驗可以另列一個追蹤到完成的例子。只做過協助就照實寫。使用工地照片前先取得許可，移除地址、人臉及客戶資料。</p>
    <h3>搬家前，先問到實際班表</h3>
    <p>「上個月這組上了幾個週六？通常幾點能離開？集合點每天一樣嗎？」把答案代入左側或上方試算，再用預計租屋處到實際工作地的尖峰車程重算一次。</p>
    <p><a href="/zh/services/english-cv-interview-support/#career-change">轉職履歷與面試輔導</a>　<a href="${a.sources.station}">台中市就業服務據點</a></p>
  </section></div>`;
  const html=pageShell({title:a.titleZh,path:a.path,lang:'zh-Hant',locale:'zh',current:'services',
    bodyClass:'professional-page tw-return',description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,
    imageWidth:1200,imageHeight:600,imageAlt:a.name,shareAtBottom:true,
    body:hero+'<main class="tw-main">'+event+dir+extra+'</main>'+script});
  return heroFacts(html,require('./hero-facts.json')[a.path.slice(0,-1)],{plant:3,team:3})
    .replace(/<span class="hf-count">（(.*?)）<\/span>/g,'<span class="hf-count"> $1</span>')
    .replace('</head>',css+graybar+'<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">'+style+'</head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
