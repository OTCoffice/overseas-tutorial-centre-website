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
  const tabs = ['英國認證', '澳洲認證', '美國認證', '培訓紀錄', '中心資質', '服務承諾'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '資質認證', subtitle: '英國、澳洲、美國顧問認證、培訓紀錄及中心登記，附官方查詢連結。',
    searchPlaceholder: '搜尋 QEAC、OTHM', groupTitle: '資質認證',
    tabs, tipLabel: '先說清楚', tip: '認證證明顧問專業和守則承諾，不等於保證錄取或簽證；凡說包過的都別信。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const trainingProgress = `<section class="cv-intro" id="icef-training-progress"><h2>ICEF 認證與培訓</h2><p>海外督導 OTC 的 ICEF Academy 認證及代理培訓紀錄，持續更新。</p><ul><li><strong>美國</strong>：US Course Graduate（<a href="#uscg-1229">USCG #1229</a>），2026 年 12 月取得正式證書。</li><li><strong>法國</strong>：Advising for Study in France（<a href="#asf-training">ASF</a>），2026 年 12 月完成培訓。</li><li><strong>日本</strong>：Japan Education Agent Course（<a href="#jeac-training">JEAC</a>），2026 年 12 月完成培訓。</li><li><strong>馬耳他</strong>：Malta Agent Training Course（<a href="#matc-training">MATC</a>），2026 年 12 月完成培訓。</li><li><strong>愛爾蘭</strong>：Ireland Education Agent Course（<a href="#ieac-training">IEAC</a>），2026 年 12 月完成培訓，已獲 ICEF Academy 電郵確認。</li><li><strong>紐西蘭</strong>：New Zealand Education Agent Course（NZEAC），2026 年 12 月完成培訓。</li><li><strong>加拿大</strong>：Canada Course for Education Agents（CCEA），2026 年 6 月完成培訓。</li></ul></section>`;
  const occayProgress = `<section class="cv-intro" id="occay-training"><h2>OCCAY 職涯指導培訓紀錄</h2><p>2026 年 12 月 31 日，海外督導 OTC 以 AI 輔助及虛構案例進行 Apps for Career Guidance 單模組學習與客觀測驗，平台已提供參與證明下載。學習內容包括求職平台、Europass 履歷及 PDF 文件處理。</p><p><strong>證明性質：</strong>官方通用 Confirmation of Participation（8 units，原件標示 2023 年，無個人姓名或證書編號）。這是內部培訓進度紀錄，不代表完整課程結業、個人認證或歐盟認可資格；其餘教材與實作仍待完成。</p><p><a href="https://occay.eu/wp-content/uploads/2023/05/Confirmation-of-participation-Apps-for-Career-Guidance-EN-1.pdf" target="_blank" rel="noopener noreferrer">查看 OCCAY 官方參與證明原件</a></p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + trainingProgress + occayProgress + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
