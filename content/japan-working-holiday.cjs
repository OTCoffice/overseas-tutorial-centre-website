const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./japan-working-holiday.json');
const W = '/zh/services/japan-working-holiday/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
      html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  html = html.replace('<p>海外督導 OTC｜海圖規劃・留學諮詢</p>', '');
  const tabs = ['初學日文', '簽證規則', '兩人同行', '預算準備', '服務費用'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '申請與生活準備', subtitle: '依主題查閱申請資格、工作及生活開支。',
    searchPlaceholder: '搜尋 領證、雪場、宿舍', groupTitle: '全部要點',
    tabs, tipLabel: '求職提示', tip: '時薪為職缺示例，實際報酬、住宿及工作地點依雇主書面條件為準。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const entry = a.entry;
  const intro = `<section id="before-pickup" tabindex="-1" aria-labelledby="entry-heading">
    <h2 id="entry-heading">領證前先去日本觀光</h2>
    <p class="jp-lead">${a.intro}</p>
    <div class="jp-notes">
      <div><h3>機場怎麼走</h3><p>${entry.airport}</p>
        <p class="jp-example"><strong lang="ja">${entry.phrase}</strong><br>${entry.translation}</p></div>
      <div><h3>哪一天開始算</h3><p>${entry.timing}</p><p>${entry.example}</p></div>
    </div>
    <div class="jp-sources"><span>官方資料 · ${a.updated} 核對</span>${entry.sources.map(([label,url]) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`).join('')}</div>
  </section>`;
  const jpStyle = `<style id="jp-wh-layout">
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.actions a,#hero-facts a,#hero-facts span,#hero-facts strong),
html:root body.professional-page:is(body,#otc-compact-layout) :is(#before-pickup p,.cd .cd-card .ap-hl){
  font:400 12px/1.65 "Tiempos Text",Tiempos,Georgia,"Times New Roman","PingFang TC","PingFang SC","Microsoft JhengHei","Microsoft YaHei","Noto Sans TC","Noto Sans SC",serif!important;letter-spacing:normal!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero h1{font:700 24px/1.35 "Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important}
html:root body.professional-page:is(body,#otc-compact-layout) #before-pickup{padding:14px 0!important;scroll-margin-top:76px!important;color:#1b263d}
html:root body.professional-page:is(body,#otc-compact-layout) #before-pickup h2{font-size:17px!important;margin:0 0 8px!important;line-height:1.5!important;border:0!important;padding:0 0 0 9px!important;border-left:3px solid #a37e34!important}
#before-pickup .jp-notes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
#before-pickup .jp-notes h3{font-size:14px!important;color:#75343a;margin:8px 0 4px!important}
#before-pickup p{margin:4px 0 8px!important}
#before-pickup .jp-example{background:#faf6ed;padding:7px 10px;border-left:2px solid #bc9247}
#before-pickup .jp-sources{display:flex;align-items:center;flex-wrap:wrap;gap:4px 14px;color:#465365;border-top:1px solid #dfd9c9;padding-top:8px;font-size:12px}
#before-pickup a,.cd .ap-hl a{color:#224e68;text-decoration:underline;text-underline-offset:3px}
.services-hero a:focus-visible,#before-pickup a:focus-visible{outline:2px solid currentColor!important;outline-offset:1px!important}
html:root body.professional-page:is(body,#otc-compact-layout) #directory input.cd-search{min-width:0!important;width:220px!important;max-width:100%!important;box-sizing:border-box;height:30px!important}
@media(max-width:700px){
  #before-pickup .jp-notes{grid-template-columns:minmax(0,1fr);gap:0}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero h1{font-size:22px!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout{gap:9px!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions,#hero-facts.hf-compact){
    display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:4px!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;padding:0!important;margin:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.actions a.btn,#hero-facts.hf-compact>a){
    display:inline-flex!important;box-sizing:border-box!important;min-height:22px!important;height:22px!important;min-width:0!important;width:max-content!important;max-width:100%!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;flex-direction:row!important;white-space:nowrap!important;margin:0!important;padding:0 5px!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{padding:0 2px 0 6px!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a::before{top:50%!important;transform:translateY(-50%)!important;left:1px!important;height:11px!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact a :is(.hf-more,.hf-note){display:none!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact a :is(.hf-value,.hf-count){display:inline!important;white-space:nowrap!important;margin:0!important;padding:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout>div>p{margin:5px 0!important}
}
</style>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + jpStyle + "</head>");
};
