const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { heroFacts } = require('./hero-facts.cjs');
const { renderFoldDirectory } = require('./fold-directory.cjs');
const data = require('./visual-communication.json');
const st = require('./card-page-styles.cjs');
const GRAY = fs.readFileSync(path.join(__dirname, 'cd-graybar.css.html'), 'utf8');
const route = '/zh/subject-planning/visual-communication/';
const rows = data.rows, N = rows.length, C = new Set(rows.map(r => r.country)).size, S = new Set(rows.map(r => r.country + r.zh)).size, K = rows.filter(r => r.fee !== '以官網為準').length;
const image = '/assets/social/zh-subject-planning-visual-communication-share-20261224.png?v=20261224-us-style';
const title = '視覺傳達與平面設計留學｜28 國地區本科碩士學費、作品集與院校名單｜海外督導 OTC';
const desc = `${C} 個國家和地區、${S} 所院校、${N} 項視覺傳達、平面及品牌設計課程，其中 ${K} 項列出學費。可按本科或碩士、地區、每年學費篩選。`;
const areas = [
  { id: 'uk', label: '英國愛爾蘭', desc: '碩士多為一年，除 UAL、皇家藝術學院、愛丁堡外免代辦費' },
  { id: 'na', label: '美國加拿大', desc: '美國學費最高，加拿大較低' },
  { id: 'eu', label: '歐洲各國', desc: '學費最省，留意授課語言' },
  { id: 'as', label: '亞洲院校', desc: '離家近；日韓多用當地語言授課' },
  { id: 'oc', label: '澳洲紐國', desc: '全部免代辦費' }
];
const picks = [
  { id: 'vc-uk-3', tag: '名校', why: '傳媒學院的平面強項，一年讀完，競爭較大。' },
  { id: 'vc-uk-16', tag: '免代辦費', why: '平面與視傳方向清楚，一年制，適合本科對口的人。' },
  { id: 'vc-hk-68', tag: '離家近', why: '偏商業、服務及智能系統設計，不是純平面；適合有工作經驗、想轉策略的人。' },
  { id: 'vc-it-110', tag: '學費低', why: '公立理工，傳達設計方向；各組授課語言不同，選組時看清。' },
  { id: 'vc-ee-201', tag: '最省錢', why: '英語授課的平面設計碩士，預算有限可以先看。' },
  { id: 'vc-au-57', tag: '兩年制', why: '品牌、字體與策略設計；相關背景可申請減免學分。' }
];
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我想了解視覺傳達留學。學歷／年級：\n目的地及入學年份：\n全年或全程預算：\n成績、語言及作品集：');
const guide = [
  ['routes', '升學階段', '<ul><li><b>本科：</b>按高中課程、成績與語言選直入本科或預科，並核對作品集、面試和先修要求。</li><li><b>插班：</b>要看已修學分、能抵多少、剩幾年；插幾年級由學校定。</li><li><b>碩士：</b>設計本科按作品方向延伸；跨專業要逐校核對背景和作品要求。</li></ul>'],
  ['directions', '專業方向', '<ul><li><b>視傳與品牌：</b>字體、版式、標誌、包裝、編輯與資訊設計。作品要看得出受眾和應用系統。</li><li><b>交互設計：</b>加入用戶訪談、流程、介面原型與測試；會軟件只是基礎。</li><li><b>數字媒體：</b>影像、動態圖形和互動創作，重選題和實驗。</li><li><b>品牌策略：</b>偏廣告、傳播與研究，寫作比重高，不能只靠平面作品。</li></ul>'],
  ['fees', '費用算法', '<p>全程預算＝學費×實際學制＋住宿生活＋申請、簽證、保險、交通和作品製作。獎學金與兼職收入不要算進保證資金。一年制不一定比兩年制便宜，要用同一入學年度、完整學制來比。</p>'],
  ['materials', '申請材料', '<p>成績單、畢業或在讀證明、語言成績、履歷、個人陳述、推薦信和作品集。日本研究生可能另要研究計畫、找導師和入學考試。格式與截止日逐校確認。</p>'],
  ['portfolio', '作品準備', '<p>每個項目講清楚問題、受眾、研究、草圖、測試、取捨和成品。品牌項目展示應用系統；交互項目加入流程與原型。團隊作品寫明自己做了哪部分。</p><p><a href="/zh/services/art-portfolio-coaching/#graphic-design">平面與視傳作品集輔導</a>｜<a href="/zh/services/design-application-coaching/">設計選校與申請</a>｜<a href="/zh/services/art-masters-uk-hk/">藝術碩士</a>｜<a href="/zh/services/hong-kong-design-masters/">香港設計碩士</a></p>'],
  ['process', '辦理流程', '<ol><li>提供學歷、成績、語言、作品與預算。</li><li>比較課程、要求、學制與費用，定選校名單。</li><li>安排作品、文書及語言。</li><li>遞交申請，跟進補件和面試。</li></ol><p>標「免費代辦」的院校，學生不用付代辦費；其他評估後報價。學費、院校申請費和簽證費另計，不保證錄取。</p>']
];
const gcss = '<style id="vc-guide">html:root body:is(body,#otc-compact-layout) .vcg{max-width:1180px;margin:0 auto 32px;padding:0 20px}html:root body:is(body,#otc-compact-layout) .vcg h2{font-size:15px!important;margin:8px 0 8px!important;padding:0!important;border:0!important;color:#1b263d}html:root body:is(body,#otc-compact-layout) .vcg details{border:1px solid #e4dcc8;border-radius:7px;background:#fff;margin:0 0 6px;scroll-margin-top:90px}html:root body:is(body,#otc-compact-layout) .vcg summary{padding:9px 12px;font-size:13.5px!important;font-weight:700;color:#1b263d;cursor:pointer}html:root body:is(body,#otc-compact-layout) .vcg details>div{padding:2px 14px 10px;font-size:13px!important;line-height:1.75;color:#364152;max-width:80ch}html:root body:is(body,#otc-compact-layout) .vcg :is(p,li){font-size:13px!important;line-height:1.75;margin:0 0 5px!important}html:root body:is(body,#otc-compact-layout) .vcg :is(ul,ol){margin:0 0 6px!important;padding-left:20px!important}html:root body:is(body,#otc-compact-layout) .vcg a{color:#74333a}.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}@media(max-width:600px){html:root body:is(body,#otc-compact-layout) .vcg{padding:0 12px}}</style>';
function render() {
  const hero = `<section class="page-hero services-hero" data-share-image="${image}" data-share-width="1200" data-share-height="600" aria-label="視覺傳達"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 學科規劃</div><h1>視覺傳達</h1><h2>平面、品牌與傳達設計</h2><p class="hero-sub">${C} 個國家和地區、${S} 所院校。先選本科或碩士、地區和每年學費，再點國家看課程。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
  const dir = renderFoldDirectory({ title: '課程目錄', subtitle: `${N} 項課程，${K} 項已列學費`, areas, picks, rows, pickNote: '六種常見需求各舉一所，不是排名', order: ['uk', 'ie', 'us', 'ca', 'it', 'de', 'nl', 'be', 'fr', 'es', 'pt', 'ch', 'fi', 'se', 'dk', 'no', 'ee', 'hk', 'tw', 'sg', 'my', 'th', 'jp', 'kr', 'cn', 'in', 'au', 'nz'],
    foot: `學費核對日期 ${data.checked}，人民幣按 2026-12-25 中間價換算，只作比較。每行國家的學費範圍只計已查到的課程。課程目錄整理於 2026-10-01，不是全球完整名單；同一院校不同學位分列，是否收國際生及當期截止日按官網確認。` });
  const body = hero + `<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / 視覺傳達</nav>${dir}<section class="vcg" id="guide"><h2>申請須知</h2>${guide.map(([id, h, t]) => `<details id="${id}"><summary>${h}</summary><div>${t}</div></details>`).join('')}<span id="contact"></span></section>`;
  let html = pageShell({ title, current: 'services', lang: 'zh-Hant', locale: 'zh', path: route, description: desc, image, imageWidth: 1200, imageHeight: 600, imageAlt: '視覺傳達', body });
  if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', () => GRAY + '</head>');
  html = html.replace('</head>', () => st.css + gcss + '</head>');
  const n = id => rows.filter(r => r.area === id).length;
  return heroFacts(html, areas.map(a => ({ tab: a.id, count: `${n(a.id)} 項`, value: a.label, note: { uk: '碩士多為一年', na: '美國學費最高', eu: '學費最省的一區', as: '離家近，日韓看語言', oc: '全部免代辦費' }[a.id] })), {});
}
module.exports = { route, title, desc, render };
