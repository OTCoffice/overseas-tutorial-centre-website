// 藝術碩士：按地區、國家、專業、插畫方向逐層篩選（tab＝地區，country＝國家）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/art-masters-uk-hk.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('我想諮詢藝術碩士申請。\n本科專業：\n方向：\n目標院校：');
const hero = `<section class="page-hero services-hero" data-hero-size="compact" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="藝術碩士"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 碩士申請</div><h1>藝術碩士</h1><h2>英國、歐洲、美洲、亞洲、澳紐</h2><p class="hero-sub">${new Set(a.directory.cards.map(c=>c.country)).size} 個國家和地區、${a.directory.cards.length} 項藝術與設計碩士，先選專業、地區和每年學費，再點國家看課程。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/subject-planning/" title="返回上級：學科規劃">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const artCSS = `<style id="art-layout">
.art-directory{max-width:1180px;margin:auto;color:#1b263d}
.art-nav,.art-nav nav,.art-filter,.art-search{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.art-nav{justify-content:space-between;margin:12px 20px 2px;color:#586477;font-size:12px}
.art-nav nav+nav{gap:16px}
.art-nav .page-parent-link::before{content:none}
.art-nav nav a:hover,.art-resources a:hover{text-decoration:underline}
.art-directory :is(.art-nav,.art-resources,.swg) a{color:#185369;text-underline-offset:3px}
.art-directory :is(a,button,summary,input):focus-visible{outline:2px solid #1c6483;outline-offset:2px}
.art-resources h2{font:700 15px/1.45 inherit;margin:5px 0 10px;color:#1b263d}
#illustration-guide{margin:10px 10px 0!important}
.art-resources{margin:0 20px;display:grid;grid-template-columns:2fr 1fr;gap:24px;border-top:1px solid #d8d4c7;padding:14px 0}
.art-resources :is(section,details,a){scroll-margin-top:96px}
.art-resources details,.art-resources section>a{border-bottom:1px solid #e0ded6;font:var(--swg-font)}
.art-resources summary,.art-resources section>a{cursor:pointer;padding:9px 2px;color:#174d61}
.art-resources section>a{display:flex;justify-content:space-between}
.art-resources details div{padding:0 13px 10px}
.art-resources details :is(p,h4,ul){margin:4px 0;font-size:12px;line-height:1.65}
.art-resources .cd-source{color:#606777}
.art-uk-cost{margin:10px 20px;padding:12px 16px;border:1px solid #d8d4c7;border-left:4px solid #a9822f;background:#fff}
.art-uk-cost h2{margin:0 0 6px;font-size:17px}
.art-uk-cost ul{margin:0;padding-left:18px;font-size:14px;line-height:1.75}
.art-uk-cost b{margin-right:8px}
.art-directory .art-uk-cost a.art-uk-cta{display:inline-block;background:#9d2530;color:#fff;padding:8px 18px;border-radius:4px;font-weight:700;text-decoration:none;margin-right:12px}
@media(max-width:760px){.art-uk-cost{margin-inline:14px}}
.art-return{margin:6px 20px 22px;font-size:12px;display:inline-block}
@media(min-width:761px){
html:root body:is(body,#otc-compact-layout).art-masters-page .page-hero #hero-facts.service-hero-panel.hf-compact:not(:has(>a:nth-child(5))){grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:stretch!important}
}
@media(max-width:760px){
.art-nav,.art-resources,.art-return{margin-inline:14px}
.art-resources{grid-template-columns:1fr;gap:12px}
}
</style>`;
// 收納式目錄（2026-12-26）：六張精選＋按國家收合；完整資料在「詳情」。
const d = a.directory;
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const { renderFoldDirectory } = require('../content/fold-directory.cjs');
const fees = require('../content/art-masters-fees.cjs');
const counts = Object.fromEntries(d.tabs.map(t => [t.id, d.cards.filter(c => c.tab === t.id).length]));
const ids = new Set();
for (const card of [...d.cards, ...a.comparisons, ...a.services]) {
  if (!card.id || ids.has(card.id)) throw Error('Missing or repeated item ID: ' + card.id);
  ids.add(card.id);
}
for (const c of d.cards) {
  if (!counts[c.tab] || !c.subjects?.length || !d.countries.some(x => x.id === c.country && x.tab === c.tab)) throw Error('Missing destination or subject: ' + c.id);
}
const tabs = d.tabs.filter(t => counts[t.id]);
const crumb = `<div class="art-nav"><nav aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / <a href="/zh/subject-planning/#sec-art">藝術設計</a> / 藝術碩士</nav>
<nav aria-label="延伸閱讀"><a href="#sec-cmp">選校與學歷認可</a><a href="#sec-svc">申請服務</a></nav></div>`;
const text = h => h.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").trim();
const got = (re, s) => (s.match(re) || [])[1] || '';
// 專業篩選合併成六類，院校原本的專業名稱仍可搜尋
const SUBJECT = { 純藝術: '純藝術', 美術: '純藝術', 視覺藝術: '純藝術', 當代藝術: '當代藝術', 設計: '設計', 插畫: '插畫', 攝影: '影像媒體', 動畫: '影像媒體', 新媒體藝術: '影像媒體' };
const rows = d.cards.map(c => {
  const dl = Object.fromEntries([...c.desc.matchAll(/<dt>([\s\S]*?)<\/dt><dd[^>]*>([\s\S]*?)<\/dd>/g)].map(m => [text(m[1]), text(m[2])]));
  const uni = got(/<span class="ap-uni">([\s\S]*?)<\/span>/, c.desc), qs = text(got(/<span class="ap-qs">([\s\S]*?)<\/span>/, c.desc)), en = text(got(/<p class="ap-en">([\s\S]*?)<\/p>/, c.desc));
  if (!uni || !en || !dl['學費']) throw Error('Card data missing: ' + c.id);
  const zh = text(uni.replace(/<i>[\s\S]*?<\/i>/, '')), intro = got(/(<p class="ill-topic">[\s\S]*?<\/p>)/, c.desc), hl = got(/(<p class="ap-hl">[\s\S]*?<\/p>)/, c.desc);
  const tags = [...got(/<div class="ap-tags">([\s\S]*?)<\/div>/, c.desc).matchAll(/<span>([\s\S]*?)<\/span>/g)].map(m => m[1]).join('、');
  const body = `${tags ? `<p>${tags}</p>` : ''}${intro}<ul>${Object.entries(dl).map(([k, v]) => `<li><b>${esc(k)}：</b>${esc(v)}</li>`).join('')}</ul>${hl}`;
  return { id: c.id, country: c.country, name: d.countries.find(x => x.id === c.country).label, area: c.tab, facets: [...new Set(c.subjects.map(x => SUBJECT[x]))], dirs: c.directions, note: c.subjects.join(' ') + ' ' + c.title + ' ' + c.region,
    loc: (dl['城市'] || c.region).split('｜')[0], badge: /QS|專門/.test(qs) ? qs.replace('藝術專門院校', '藝術院校').replace('設計專門院校', '設計院校') : c.subjects[0], zh, en: text(got(/<i>([\s\S]*?)<\/i>/, uni)), prog: c.title + '｜' + en,
    fee: dl['學費'], rmb: fees.rmb[c.id], band: fees.band[c.id], anchor: c.anchor,
    rows: ['學費', '學制', '語言', '作品集', '截止'].filter(k => dl[k] && !(k !== '學費' && /^(見官網|以官網為準|見招生簡章)$/.test(dl[k]))).map(k => [k, dl[k]]),
    more: `<h4>${esc(zh)}｜${esc(c.title)}</h4><p>${esc(en)}</p>${body}${c.more}`,
    cta: { label: c.secondary.label, href: c.secondary.href, free: c.secondary.label === '免費代辦' } };
});
for (const k of Object.keys({ ...fees.rmb, ...fees.band })) if (!rows.some(r => r.id === k)) throw Error('Fee for unknown card: ' + k);
// 只提示生成當日起未過期的六個截止日；「上屆」「往年」不列
const today = new Date(), md = (today.getMonth() + 1) * 100 + today.getDate();
const dueKey = s => { const m = s.match(/(\d+)\/(\d+)$/); const v = m ? +m[1] * 100 + +m[2] : 9999; return v < md ? v + 1200 : v; };
const soonest = Object.values(d.deadlines).filter(s => !/上屆|往年/.test(s)).sort((x, y) => dueKey(x) - dueKey(y)).slice(0, 6);
const areas = tabs.map(t => ({ id: t.id, label: { uk: '英國', eu: '歐洲', am: '美洲', as: '亞洲', oc: '澳紐' }[t.id], desc: t.note }));
const directory = renderFoldDirectory({ title: '課程目錄', subtitle: `${rows.length} 項碩士，${rows.filter(x => x.rmb || x.band).length} 項已列學費`, areas, rows, prefix: 'area-', order: d.countries.map(x => x.id),
  facet: { label: '專業', options: ['純藝術', '當代藝術', '設計', '插畫', '影像媒體'].map(x => [x, x]) },
  second: { when: '插畫', label: '插畫方向', options: [...new Set(d.cards.flatMap(c => c.directions || []))] },
  tip: ['先看截止', soonest.join('、')], intro: { uk: a.illustrationIntro }, pickNote: '六種常見需求各舉一所，不是排名',
  picks: [
    { id: 'csm-mafa', tag: '名校', why: '純藝術名校，延長全日制分兩年讀，競爭較大。' },
    { id: 'polyu-mdes', tag: '離家近', why: '一年讀完，偏商業、服務及智能系統設計，不是純平面。' },
    { id: 'polimi-design', tag: '學費低', why: '公立理工，有傳達、產品、室內等方向；各組授課語言不同。' },
    { id: 'kisd-idr', tag: '免學費', why: '英語授課的設計研究，每學期只付學期費。' },
    { id: 'illus-goldsmiths', tag: '童書插畫', why: '一年制，寫故事和畫圖一起學，免代辦費。' },
    { id: 'anu', tag: '可減學分', why: '授課型，藝術或設計相關本科可減免學分，最快一年。' }
  ], foot: text(d.footer) + ` 人民幣按 2026-12-25 中間價換算，只作比較。` })
  .replace('<main class="cd fd" id="directory">', '<section class="cd fd" id="directory" aria-label="課程目錄">').replace('</main><script>', '</section><script>');
const resources = `<div class="art-resources">
<section id="sec-cmp" aria-labelledby="art-compare"><h2 id="art-compare">選校與學歷認可</h2>
${a.comparisons.map(c=>`<details id="${esc(c.id)}"${c.open ? ' open' : ''}><summary>${esc(c.label)}</summary><div>${c.intro || ''}${c.more}</div></details>`).join('\n')}</section>
<section id="sec-svc" aria-labelledby="art-services"><h2 id="art-services">OTC 申請服務</h2>
${a.services.map(c=>`<a id="${esc(c.id)}" href="${esc(c.primary.href)}">${esc(c.label)} <span aria-hidden="true">→</span></a>`).join('\n')}</section>
</div><a class="art-return" href="#directory">返回課程目錄 ↑</a>`;

// 英國一年花費（2027-01-01 核對 gov.uk）
const ukCost = `<section id="uk-cost" class="art-uk-cost" aria-labelledby="uk-cost-h"><h2 id="uk-cost-h">英國讀一年設計碩士要花多少</h2><ul>
<li><b>學費</b>一年制多數 £19,500–36,000；皇家藝術學院、牛津、UCL 斯萊德在 £40,000 以上</li>
<li><b>生活費</b>按簽證資金標準：倫敦每月 £1,570、倫敦以外 £1,203，計 9 個月（£14,130／£10,827）；實際住滿一年要多備幾個月</li>
<li><b>簽證</b>申請費 £558，醫療附加費學生每年 £776（按簽證長度收）</li>
<li><b>合計</b>約 £32,000–52,000，大約人民幣 30–50 萬；不含機票和作品集材料</li>
<li><b>畢業後</b>2027 年 1 月 1 日起申請畢業簽證，碩士可留 18 個月</li>
<li><b>代辦</b>皇家藝術學院、倫敦藝術大學等價格另議，多數英國院校免代辦費</li>
</ul><p><a class="art-uk-cta" href="${wa}">立即諮詢</a> <a href="https://www.gov.uk/student-visa" target="_blank" rel="noopener">英國政府學生簽證說明</a></p></section>`;
const body = hero + `<main class="art-directory">${crumb}${ukCost}${directory}${resources}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'art-masters-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '藝術碩士｜英歐美澳亞藝術與設計課程', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', '<style id="cd-pay">html body .cd .cd-btns a[href*="buy.stripe.com"],html body .cd .cd-btns a[href*="buy.stripe.com"]:visited{background:#b5272d!important;color:#fff!important;font-weight:700}</style>' + st.apcss + st.rulecss + '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f"><link rel="stylesheet" href="/assets/study-work-guide.css?v=20261219b"></head>')
  .replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/subject-planning/">')
  .replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習');
html = heroFacts(html, tabs.map(t => ({
  tab:t.id, value:t.label, note:t.note, count: counts[t.id] + ' 項'
})), counts).replace('aria-label="重點數字"','aria-label="按地區查看課程"')
  .replace('</head>',artCSS + '</head>');
const out = path.join(__dirname, '..', a.file);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'apply-pay-note.cjs'), out], { stdio: 'inherit' });
console.log('ok', a.route, d.cards.length, 'cards');
// Directory-only rebuilds preserve the curated search descriptions and existing URLs.
if (!process.argv.includes('--page-only')) require('./index-art-masters-uk-hk.cjs');
