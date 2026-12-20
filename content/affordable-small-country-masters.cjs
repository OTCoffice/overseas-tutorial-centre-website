const { renderMastersDirectory } = require('./masters-directory.cjs');
const renderCardDirectory = directory => renderMastersDirectory(require('./masters-regions.cjs')('affordable-small-country-masters', directory));
const a = require('./affordable-small-country-masters.json');
const W = '/zh/services/affordable-small-country-masters/#topic-4';
const budgetTools = `<style id="andalusia-budget-style">
#andalusia-tuition{scroll-margin-top:105px}
#andalusia-tuition h3{font-size:14px;margin:16px 0 6px}
#andalusia-tuition a{color:#76363b;text-decoration:underline;text-underline-offset:3px}
#andalusia-tuition table{display:table;width:100%;max-width:100%;table-layout:fixed;border-collapse:collapse;margin:12px 0;font-variant-numeric:tabular-nums}
#andalusia-tuition :is(td,th){border:1px solid #dad6ca;padding:7px;text-align:left;font-size:13px;white-space:normal;overflow-wrap:anywhere;line-height:1.5}
#andalusia-tuition th:first-child{width:25%}
#andalusia-tuition thead th{background:#20334b;color:white}
#andalusia-tuition tbody th{background:#faf6ec;color:#1b263d}
#andalusia-tuition .an-calc{padding:10px 12px;margin:12px 0;background:#f8f5ed;border:1px solid #dbd4c1;border-radius:5px}
#andalusia-tuition summary{cursor:pointer;font-size:13px;font-weight:700;color:#1b263d}
#andalusia-tuition .an-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,168px),1fr));gap:10px;margin:12px 0}
#andalusia-tuition label{display:flex;flex-direction:column;justify-content:space-between;gap:4px;font-size:12px}
#andalusia-tuition input{width:100%;box-sizing:border-box;background:#fff;color:#1b263d;border:1px solid #a6acb4;border-radius:3px;padding:6px;font-size:16px}
#andalusia-tuition output{display:block;color:#133e40;font-weight:700;font-size:14px;margin:6px 0}
#andalusia-tuition :is(small,.an-links){font-size:12px;line-height:1.7}
#andalusia-tuition :focus-visible{outline:2px solid #526780;outline-offset:2px}
@media(max-width:520px){#andalusia-tuition :is(td,th){font-size:12px;padding:5px 4px}#andalusia-tuition .an-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>
<script>
(() => {
  const box = document.querySelector('#andalusia-tuition .an-calc');
  const fields = Array.from(box.querySelectorAll('input'));
  const out = box.querySelector('output');
  const fmt = new Intl.NumberFormat('zh-Hant', {maximumFractionDigits: 0});
  const show = () => {
    const [rent, living, extra, rate] = fields.map(input => input.valueAsNumber);
    const total = (820.80 + (rent + living) * 12 + extra) * rate;
    if (fields.some(input => !input.validity.valid) || !Number.isFinite(total)) {
      out.textContent = '請填妥所有金額，費用須為零或正數，匯率須大於零。';
      return;
    }
    const rounded = Math.round(total);
    const gap = amount => amount === rounded ? '剛好用完' : (amount < rounded ? '超出 ' : '餘 ') + fmt.format(Math.abs(amount - rounded)) + ' 元';
    out.textContent = '全年約人民幣 ' + fmt.format(rounded) + ' 元。8 萬預算' + gap(80000) + '，10 萬預算' + gap(100000) + '。';
  };
  box.addEventListener('input', show);
  show();
})();
</script>`;
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/affordable-study-abroad/">平價留學</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/affordable-study-abroad/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '留學案例', subtitle: '三國學費、資金證明、選校、總賬、打工與畢業留下；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋學費、打工、雅思', groupTitle: '留學案例',
    tipLabel: '先說清楚', tip: '歐洲公立大學是去讀書的，不是去鍍金的；生活費和總賬是估算，以學校報價和實際租房為準。不包錄取、不包簽證和居留。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + a.andalusiaHtml + budgetTools + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
