// 德國雙元制｜哥廷根及下薩克森州（2026-12-01）：緊湊項目目錄，沿用 ielts-coaching 卡片頁範本。
const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./germany-dual-goettingen.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  // 題頭：四字短名 h1；右側入口改連本頁目錄。
  html = html.replace(/<h1>[^<]*<\/h1>/, `<h1>${a.short}</h1>`)
    .replace(/<aside class="service-hero-panel">[\s\S]*?<\/aside>/, '<aside class="service-hero-panel">' +
      [['#directory', '企業項目', '38 個 2027 名額'], ['#dual-study', '雙元本科', '學士＋企業實務'], ['#visa', '簽證要求', '非歐盟申請人'], ['#otc-service', '委託服務', '免費與報價範圍']]
        .map(([h, t, s]) => `<a href="${h}"><strong>${t}</strong><span>${s}</span></a>`).join('') + '</aside>');
  const tabs = ['實驗化工', '機電製造', '商科資訊', '雙元本科', '醫療護理', '公共機構', '簽證要求', '委託服務'].map(t => ({ id: t, label: t }));
  const cards = a.cards.map(c => ({ tab: c[0], title: c[1], region: c[2], desc: c[3], ...(c[4] || {}) }));
  const dir = renderCardDirectory({
    title: '項目目錄', subtitle: '2027 年職業培訓與雙元本科；按類別、狀態篩選，或搜尋企業、地區、職業。',
    searchPlaceholder: '搜尋 Sartorius、機電', groupTitle: '精選名單（非完整）',
    tabs, cards,
    footer: '資料核對：2026-12-01。「官方說明」連往僱主官網、聯邦勞動局或政府網站；「職位刊登」為招聘平台轉載的僱主職位文字，申請前請在僱主官網確認。完整職位：<a href="https://www.arbeitsagentur.de/jobsuche/" target="_blank" rel="noopener">聯邦勞動局 Jobsuche</a>（搜尋 Göttingen，類型選 Ausbildung／Duales Studium）・<a href="https://www.make-it-in-germany.com/" target="_blank" rel="noopener">Make it in Germany</a>。'
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>')
    .replace('aria-label="搜尋">', 'aria-label="搜尋"><select class="gd-status" aria-label="申請狀態"><option value="">全部狀態</option><option>招募中</option><option>待公告</option><option>已截止</option></select>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>地區概況</h2><p>${a.intro}</p></section>`;
  // 狀態篩選與頁籤、搜尋取交集；無狀態的說明卡只在「全部狀態」顯示。
  const js = `<script>(()=>{const r=document.querySelector('.cd');if(!r)return;const q=r.querySelector('.cd-search'),s=r.querySelector('.gd-status'),cs=[...r.querySelectorAll('.cd-card')],e=r.querySelector('.cd-empty'),n=r.querySelector('.cd-count');let t='all';function f(){const k=(q.value||'').trim().toLowerCase(),v=s.value;let c=0;cs.forEach(x=>{const b=x.querySelector('.cd-badge');const ok=(t==='all'||x.dataset.tab===t)&&(!k||x.textContent.toLowerCase().includes(k))&&(!v||(b&&b.textContent===v));x.style.display=ok?'':'none';if(ok)c++});e.style.display=c?'none':'block';n.textContent=c}r.querySelectorAll('.cd-tab').forEach(b=>b.onclick=()=>{r.querySelectorAll('.cd-tab').forEach(y=>y.classList.remove('on'));b.classList.add('on');t=b.dataset.tab;f()});q.oninput=f;s.onchange=f;f()})();</script>`;
  const css = `<style id="gd-page">
html body .cd .cd-bar{gap:6px}html body .cd .cd-tab{padding:4px 11px;font-size:12px}
html body .cd .cd-search{margin-left:auto;width:220px;max-width:100%;min-width:0;height:30px;padding:4px 8px;font-size:12px;flex:0 0 auto;border-radius:6px}
html body .cd .cd-search:focus{font-size:16px}html body .cd .cd-search::placeholder{font-size:12px}
html body .cd .gd-status{height:30px;font-size:12px;padding:2px 6px;border:1px solid #d9cfb4;border-radius:6px;background:#fff;color:#1b263d}
html body .cd .cd-grid{gap:10px}html body .cd .cd-card{border:1px solid #e4dcc8;border-top:1px solid #e4dcc8;border-left:3px solid #74333a;background:#fdfbf6;padding:11px 12px;gap:6px;border-radius:8px}
html body .cd .cd-card[data-tab="簽證要求"],html body .cd .cd-card[data-tab="委託服務"]{border-left-color:#b39740}html body .cd .cd-card[data-tab="雙元本科"]{border-left-color:#1b263d}
html body .cd .cd-card h3{font-size:14px}html body .cd .cd-desc{font-size:12.5px;line-height:1.65}html body .cd .gd-meta{color:#364152;background:#f3efe4;border-radius:5px;padding:5px 8px}
html body .cd .cd-badge{background:#2f6b5a}
html body .cd .cd-note{font-size:11.5px;padding:5px 8px}
@media(max-width:600px){html body .cd .cd-search{margin-left:0;width:220px;flex-basis:auto}html body .cd .cd-bar{overflow-x:visible}}
</style>`;
  const badgeFix = `<script>document.querySelectorAll('.cd .cd-badge').forEach(b=>{if(b.textContent==='待公告')b.style.background='#8a6d1f';if(b.textContent==='已截止')b.style.background='#7a7a7a'});</script>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  html = html.replace(/(<a class="page-parent-link" href="[^"]*">[^<]*<\/a>)/, '<span class="gd-back"><a class="page-parent-link" href="/">返回首頁</a> · $1</span>');
  return (html.slice(0, start) + intro + dir + js + badgeFix + html.slice(end)).replace('</head>', css + graybar + '</head>');
};
