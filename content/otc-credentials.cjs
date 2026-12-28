const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./otc-credentials.json');
const W = '/zh/services/otc-credentials/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/about/">關於海外督導</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/about/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['英國認證', '澳洲認證', '培訓紀錄', '中心資質', '服務承諾'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '資質認證', subtitle: '英國、澳洲顧問認證及中心登記，每項附官方查詢連結。',
    searchPlaceholder: '搜尋 QEAC、OTHM', groupTitle: '資質認證',
    tabs, tipLabel: '先說清楚', tip: '認證證明顧問專業和守則承諾，不等於保證錄取或簽證；凡說包過的都別信。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const trainingProgress = `<section class="cv-intro" id="icef-training-progress"><h2>ICEF 持續進修｜最新培訓進度</h2><p>2026 年 12 月 28 日，OTC 負責顧問 Maria Xiao（Rongrong Xiao）確認已完成紐西蘭及美國教育代理課程教材學習，正處理認證考試安排，並同步辦理英國教育代理品質框架的進修及考核。</p><ul><li><strong>紐西蘭｜New Zealand Education Agent Course（NZEAC）</strong>：培訓教材學習已完成；認證考試安排處理中。<a href="https://www.icef.com/academy/exam-booking/new-zealand-education-agent-course-exam/">ICEF 官方考試資訊</a></li><li><strong>美國｜US Agent Training Course（USATC）</strong>：培訓教材學習已完成；認證考試安排處理中。<a href="https://www.icef.com/academy/exam-booking/usatc-exam/">ICEF 官方考試資訊</a></li><li><strong>英國｜Understanding the UK Agent Quality Framework（AQF）</strong>：相關英國代理培訓已完成；此 ICEF 課程及最終考核手續處理中。<a href="https://www.icef.com/academy/courses/understanding-the-uk-agent-quality-framework/">ICEF 官方課程資訊</a></li></ul><p><strong>狀態說明：</strong>上述為顧問學習與考核安排進度，尚未取得這三項 ICEF 課程的正式證書，亦不代表考試已預約或通過。</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + trainingProgress + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
