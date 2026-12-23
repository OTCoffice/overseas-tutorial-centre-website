const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./affordable-study-abroad.json');
const W = '/zh/services/affordable-study-abroad/#topic-4';
const { countries } = require('./affordable-countries/index.cjs');
// 國家入口卡：由 affordable-countries 資料自動生成，院校數與名單同步。
const TAB = { eu: '歐洲專區', as: '亞洲專區', am: '美洲專區', oc: '大洋洲區' };
const LEGACY = { germany: ['sec-de'], spain: ['sec-so'], czechia: ['sec-ce'], malaysia: ['sec-my'], japan: ['sec-jk'] };
const zoneCard = c => {
  const ids = [...(LEGACY[c.slug] || []), ...c.pick.map(t => (a.picks.find(p => p.title === t) || {}).id)].filter(id => id && !a.cards.some(x => x.id === id));
  const kinds = [...new Set(c.schools.map(r => r.grp))];
  return { tab: TAB[c.area], group: 'z-' + c.sec, id: 'zone-' + c.slug, title: c.name, region: '', chips: [], keywords: c.schools.map(r => r.zh + ' ' + r.en).join(' '),
    desc: `<p class="ap-top"><span class="ap-uni">${c.zh} <i>${c.en}</i></span><span class="ap-v ${c.v[0]}">${c.v[1]}</span></p><p class="ap-en">${c.schools.length} 所院校</p>${ids.map(i => `<span id="${i}"></span>`).join('')}<div class="ap-tags"><span>${c.kind}</span><span>${c.lang}</span></div><div class="ap-g"><b>專區內容</b><dl><dt>學費</dt><dd class="ap-fee">${c.range}</dd><dt>學制</dt><dd>${c.len}</dd><dt>院校</dt><dd>${c.schools.slice(0, 3).map(r => r.zh).join('、')}等 ${c.schools.length} 所</dd><dt>分類</dt><dd>${kinds.join('、')}</dd></dl></div><p class="ap-hl"><b>一句話：</b>${c.hl}</p>`,
    primary: { label: `看 ${c.schools.length} 所`, href: c.path }, ...(c.links[0] ? { secondary: { label: c.links[0][0], href: c.links[0][1] } } : {}) };
};
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/runxue/">潤學合集</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/runxue/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = a.tabs.map(t => ({ id: t, label: t }));
  const cards = [...countries.map(zoneCard), ...a.cards];
  const total = countries.reduce((n, c) => n + c.schools.length, 0);
  const dir = renderCardDirectory({
    title: '平價留學', subtitle: `${countries.length} 個國家專區、${total} 所院校；點國家進去看逐校學費，也可以直接搜校名。`, groups: a.groups,
    searchPlaceholder: '搜尋 國家或校名', groupTitle: '平價留學',
    tabs, tipLabel: '先說清楚', tip: '學費低不等於花費低：生活費、簽證存款、機票和押金都要算進去；金額以學校和官方當年公布為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  { // 首屏色塊：國家專區數與卡片數自動計算
    const n = t => cards.filter(c => c.tab === t).length, F = [['#zone-west', '歐洲專區', '國', '捷克・德國・法國'], ['#zone-east', '亞洲專區', '國', '日韓・台馬泰'], ['#zone-na', '美洲專區', '國', '社區學院・公立大學'], ['#zone-oc', '大洋洲區', '國', '技校・理工學院'], ['#sec-cmp', '對比預算', '項', '九國學費・存款'], ['#sec-fund', '獎學資助', '項', '匈牙利・歐盟・日韓'], ['#sec-job', '培訓交流', '項', '帶薪培訓・短期'], ['#sec-page', '相關專頁', '項', '免費大學・平價小國'], ['#sec-svc', '服務內容', '項', '評估・代辦']];
    module.exports.facts = F.map(([href, value, u, note]) => ({ href, value, count: `${n(value)} ${u}`, note }));
  }
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const pageStyle = `<style id="affordable-engineering">
html body .cd .cd-card[id^="zone-"] .cd-btns .cd-p,html body .cd .cd-card[id^="zone-"] .cd-btns .cd-p:visited{background:#74333a!important;color:#fff!important;font-weight:700}
html body .cd .cd-card[id^="zone-"] .cd-btns .cd-p:hover{background:#1b263d!important}
html:root body:is(body,#otc-compact-layout) #directory .cd-grid,html:root body:is(body,#otc-compact-layout) #directory .cd-card{min-width:0}
#engineering-masters{scroll-margin-top:96px;margin-top:16px;min-width:0;overflow-wrap:anywhere}
#engineering-masters h4{font-size:16px;line-height:1.45;color:#1b263d;border-left:3px solid #ae9340;margin:0 0 8px;padding-left:9px}
#engineering-masters .eng-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch;margin:10px 0}
#engineering-masters .eng-item{display:flex;flex-direction:column;min-width:0;background:#faf8f2;padding:12px;border:1px solid #e4dcc8;border-radius:6px}
#engineering-masters h5{margin:0 0 2px;color:#1b263d;font-size:15px;line-height:1.4}
#engineering-masters .eng-item .eng-name{font:14px/1.45 Georgia,serif;color:#74333a;margin:0}
#engineering-masters dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:7px 10px;align-items:baseline;margin:10px 0 12px}
#engineering-masters dt,#engineering-masters dd{margin:0;color:#1b263d}
#engineering-masters dt{color:#505c6d}
#engineering-masters .eng-sum{font-size:16px;font-weight:700;line-height:1.3;color:#74333a}
#engineering-masters .eng-check{position:relative;margin-top:auto}
#engineering-masters .eng-check details{display:block;margin:0;padding:0;border:0;background:transparent}
#engineering-masters .eng-official,#engineering-masters .eng-check summary{display:flex;align-items:center;justify-content:center;width:50%;min-height:36px;box-sizing:border-box;font:inherit;padding:3px;cursor:pointer;text-decoration:none;list-style:none;border:1px solid #c8ced6;border-radius:5px 0 0 5px}
#engineering-masters .eng-official{position:absolute;left:0;top:0;background:#e1e4e8;color:#364152}
#engineering-masters .eng-check summary{margin:0 0 0 auto;border-left:0;border-radius:0 5px 5px 0;background:#4b5563;color:white}
#engineering-masters .eng-check summary::-webkit-details-marker{display:none}
#engineering-masters .eng-check summary:hover{background:#374151}
#engineering-masters .eng-official:hover{background:#d5dae0}
#engineering-masters .eng-check details>div{padding:10px 0 0}
#engineering-masters .eng-check summary:focus-visible,#engineering-masters a:focus-visible,.services-hero a:focus-visible{outline:2px solid #ae9340!important;outline-offset:1px!important}
#engineering-masters .eng-sources{color:#526072}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important;font-weight:700!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.actions .btn,#hero-facts.hf-compact>a,#hero-facts.hf-compact .hf-value,#hero-facts.hf-compact .hf-count,#hero-facts.hf-compact .hf-note),html:root body.professional-page:is(body,#otc-compact-layout) #directory .cd-card .cd-desc,html:root body.professional-page:is(body,#otc-compact-layout) #engineering-masters :is(p,dl,dt,dd:not(.eng-sum),summary,.eng-official){font-family:system-ui,"Noto Sans CJK TC","PingFang TC",sans-serif!important;font-size:12px!important;line-height:1.6!important;font-weight:400!important;letter-spacing:0!important}
html:root body.professional-page:is(body,#otc-compact-layout) #directory input.cd-search{min-width:0!important;flex:0 1 220px!important;max-width:100%!important;box-sizing:border-box}
html:root body.professional-page:is(body,#otc-compact-layout) #topic-0>.cd-desc{display:block!important;min-width:0;max-height:none!important;height:auto!important;-webkit-line-clamp:unset!important;overflow:visible!important}
@media(max-width:700px){
#engineering-masters .eng-grid{grid-template-columns:minmax(0,1fr)}
#engineering-masters .eng-item{padding:9px}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-size:22px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions,html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact{display:flex!important;flex-flow:row wrap!important;justify-content:flex-start!important;gap:4px!important;padding:0!important;margin:6px 0 0!important;min-width:0!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions .btn,html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{display:inline-flex!important;flex:0 0 auto!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;width:max-content!important;height:22px!important;min-width:0!important;min-height:0!important;padding:0 5px!important;margin:0!important;white-space:nowrap!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{padding-left:7px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a::before{top:50%!important;transform:translateY(-50%)!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a :is(.hf-note,.hf-more){display:none!important}
}
</style>`;
  const pageLinks = `<script>
(() => {
  const directory = document.getElementById('directory');
  if (!directory) return;
  const search = directory.querySelector('.cd-search');
  document.querySelectorAll('.cv-intro a[href="#engineering-masters"], #hero-facts a[href^="#sec-"]').forEach(link => {
    link.addEventListener('click', () => {
      if (search && search.value) {
        search.value = '';
        search.dispatchEvent(new Event('input'));
      }
      const dest = document.getElementById(link.hash.slice(1));
      if (dest && !dest.getClientRects().length) directory.querySelector('.cd-tab[data-tab="all"]')?.click();
    });
  });
})();
</script>`;
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + pageStyle + "</head>")
    .replace("</body>", pageLinks + "</body>")
    .replace(/<section class="band service-review-strip">[\s\S]*?<\/section>/, ''); // 2026-12-10 使用者要求刪除 ASK/PLAN/LEARN/READ 四格條
};
