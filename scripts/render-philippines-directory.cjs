// 菲律賓語校頁（2026-12-05）：分區卡片目錄（馬尼拉／宿霧／碧瑤／克拉克／其他）＋目錄下方摺疊說明。
// 用法：node scripts/render-philippines-directory.cjs  （之後跑 apply-page-hero → apply-hero-facts → apply-page-hero）
// 原服務說明段落（scope、courses、fees、process、faq、government）改放摺疊欄，錨點保留；contact 原樣保留。
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const { apcss, apHead, rulecss } = require('../content/card-page-styles.cjs');
const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/philippines-language-directory.json'), 'utf8'));
const file = path.join(ROOT, data.file);
let html = fs.readFileSync(file, 'utf8');

const ms = html.indexOf('<main'), me = html.indexOf('</main>', ms) + 7;
if (ms < 0 || me < 7) throw Error('main not found');
let oldMain = html.slice(ms, me);
// 已轉換過：從上次保存的原稿取段落
const SRC = path.join(ROOT, 'content/philippines-language-guide.html');
if (!oldMain.includes('class="ph-row"')) oldMain = fs.readFileSync(SRC, 'utf8');
else fs.writeFileSync(SRC, oldMain);

const pick = (re, name) => { const m = oldMain.match(re); if (!m) throw Error('missing ' + name); return m; };
const row = id => pick(new RegExp(`<section class="ph-row" id="${id}"><header>[\\s\\S]*?</header><div>([\\s\\S]*?)</div></section>`), id)[1];
const gov = pick(/<section class="language-government" id="government">([\s\S]*?)<\/section>/, 'government')[1].replace(/<h2>[^<]*<\/h2>/, '');
const contact = pick(/<section class="ph-contact" id="contact">[\s\S]*?<\/section>/, 'contact')[0];

const ssp = `<p>菲律賓語言課程一般以旅遊簽證入境，到校後由學校協助向移民局申請特別學習許可（Special Study Permit，SSP）；SSP 適用於語言課程等短期非學位課程。停留超過 59 日還要延簽及辦理外僑登記卡（ACR I-Card）。</p>
<p>例如一所移民局認可學校引述的移民局 SSP 費用為 PHP 4,740，另加 I-Card 約 USD 50；各校會另收手續費，延簽費按停留月數計。實際金額以移民局及校方當期報價為準。</p>
<p><a href="https://immigration.gov.ph/services/special-permits/special-study-permit" target="_blank" rel="noopener">菲律賓移民局｜Special Study Permit ↗</a></p>`;

const parts = [
  ['scope', '免費代辦', row('scope')],
  ['courses', '課程選擇', row('courses')],
  ['fees', '費用清單', row('fees')],
  ['process', '申請流程', row('process')],
  ['ssp', '學習許可', ssp],
  ['faq', '常見問題', row('faq')],
  ['government', '官方資料', gov]
];
const guide = `<section class="ph-guide" id="guide"><h2>申請說明</h2>
${parts.map(([id, t, b]) => `<details id="${id}"><summary>${t}</summary><div class="ph-guide-body">${b}</div></details>`).join('\n')}
</section>
${contact}
<script>(()=>{function o(){const h=location.hash&&document.querySelector(location.hash);if(!h)return;const d=h.closest('details');if(d){d.open=true;d.scrollIntoView()}}addEventListener('hashchange',o);o()})();</script>`;

const css = `<style id="ph-guide-css">
.ph-guide{max-width:1120px;margin:0 auto;padding:6px 20px 10px;color:#233344}
.ph-guide h2{font-size:16px;margin:8px 0 8px;color:#1b263d}
.ph-guide details{border-top:1px solid #e4dcc8;scroll-margin-top:90px}
.ph-guide details:last-of-type{border-bottom:1px solid #e4dcc8}
.ph-guide summary{cursor:pointer;padding:10px 2px;font-size:14px;font-weight:600;color:#1b263d}
.ph-guide .ph-guide-body{padding:0 2px 14px;font-size:14px;line-height:1.85}
.ph-guide .ph-guide-body p{margin:0 0 10px}
.ph-guide .ph-guide-body table{border-collapse:collapse;width:100%;font-size:13px}
.ph-guide .ph-guide-body th,.ph-guide .ph-guide-body td{border-bottom:1px solid #e4dcc8;padding:8px;text-align:left;vertical-align:top}
.ph-guide .ph-table{overflow-x:auto}
.ph-guide .ph-steps{list-style:none;padding:0;margin:0}
.ph-guide .ph-steps li{padding:0 0 10px}
.ph-guide .ph-steps strong{display:block}
@media(max-width:600px){html body .cd .cd-search{width:220px;max-width:100%;flex:0 0 auto;height:30px;padding:4px 8px;font-size:12px}}
section.ph-contact{max-width:1080px;margin:18px auto;padding:20px;background:#f9f6ee;border-left:3px solid #ae9340}
</style>`;

let head = html.slice(0, ms).replace(/<style>\s*\.cd\{max-width:1120px[\s\S]*?<\/style>$/, '')
  .replace(/<nav class="band service-review-strip ph-strip"[\s\S]*?<\/nav>/, '')
  .replace(/<style id="ph-guide-css">[\s\S]*?<\/style>/, '');
let tail = html.slice(me).replace(/^\s*<section class="ph-guide"[\s\S]*?<\/script>/, '')
  .replace(/^\s*<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script><script src="\/assets\/cd-detail\.js[^"]*" defer><\/script>/, '')
  .replace(/^\s*<section class="ph-guide"[\s\S]*?<\/script>/, '');
html = head + apHead(renderCardDirectory(data.directory)) + guide + tail;

const GRAY = fs.readFileSync(path.join(ROOT, 'content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace(/<style id="ap-facts">[\s\S]*?<\/style>|<style id="rule-card">[\s\S]*?<\/style>/g, '');
html = html.replace('</head>', css + apcss + rulecss + '</head>');

// hero：標準服務頁 class（apply-page-hero 才會補三個按鈕），標題與簡介
const n = data.directory.cards.filter(c => c.group !== 'summer').length;
const nsum = data.directory.cards.filter(c => c.group === 'summer').length;
const nm = data.directory.cards.filter(c => c.group === 'manila').length;
html = html.replace('<section class="page-hero services-hero ph-hero">', '<section class="page-hero services-hero" data-share-image="' + (data.shareImage || '') + '" data-share-width="1200" data-share-height="600" aria-label="菲律賓語校">')
  .replace(/<h1>菲律賓語校｜免費代辦<\/h1><h2>[^<]*<\/h2><p class="hero-sub">[^<]*<\/p>/,
    `<h1>菲律賓</h1><h2>馬尼拉・宿霧・碧瑤・克拉克英語學校目錄</h2><p class="hero-sub">按地區整理 ${n} 所菲律賓英語學校，其中馬尼拉 ${nm} 所；另列七八月暑期短期營 ${nsum} 項。每項附官方網站（如有）與中文詳情。目錄下方有免費代辦範圍、費用清單、SSP 學習許可與申請流程。</p>`)
  .replace(/(<div class="actions"><a class="btn btn-primary" href="[^"]*">)免費選校諮詢(<\/a>)<a class="btn btn-secondary" href="#fees">查看收費範圍<\/a>/, '$1立即諮詢$2');

// meta 描述與分享題圖
html = html.replace(/菲律賓語校免費代辦：比較[^"]*?與課程，/g, `菲律賓語校免費代辦：比較馬尼拉、宿霧、碧瑤、克拉克等 ${n} 所學校與課程，`);
if (data.shareImage) {
  const url = 'https://overseasuk.com' + data.shareImage;
  html = html.replace(/(<meta (?:property|name)="(?:og:image|og:image:secure_url|twitter:image|twitter:image:src)" content=")[^"]*"/g, `$1${url}"`)
    .replace(/(<meta property="og:image:height" content=")\d+"/, '$1600"')
    .replace(/(<meta property="og:image:width" content=")\d+"/, '$11200"');
}

const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, n, 'cards');
