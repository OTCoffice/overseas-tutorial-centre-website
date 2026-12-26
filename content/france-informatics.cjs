// 法國資訊：地理資訊、管理資訊（MIAGE）、數位人文、人工智能碩士目錄。資料改 content/france-informatics.json；渲染 node scripts/render-france-informatics.cjs
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { heroFacts } = require('./hero-facts.cjs');
const { renderFoldDirectory } = require('./fold-directory.cjs');
const st = require('./card-page-styles.cjs');
const data = require('./france-informatics.json');
const GRAY = fs.readFileSync(path.join(__dirname, 'cd-graybar.css.html'), 'utf8');
const route = '/zh/subject-planning/france-informatics/';
const rows = data.rows, N = rows.length, S = new Set(rows.map(r => r.zh)).size;
const image = '/assets/social/france-informatics-share-20261226.png?v=20261226-2';
const title = `法國資訊碩士｜地理資訊、自然地理、人工智能、MIAGE、數位人文 ${S} 所院校 ${N} 個課程｜海外督導 OTC`;
const desc = `法國 ${S} 所院校 ${N} 個碩士：地理資訊、自然地理、人工智能、管理資訊（MIAGE）、數位人文。列名額、申請人數、學費、學制和入學要求，附 2027 年申請日期。`;
const areas = [
  { id: 'geo', label: '地理資訊', desc: '地圖、遙感和空間數據，地理本科最對口' },
  { id: 'phy', label: '自然地理', desc: '環境、災害、水文、氣候和海岸' },
  { id: 'ai', label: '人工智能', desc: '含機器學習和數據科學，數學和編程要求最高' },
  { id: 'mis', label: '管理資訊', desc: '即 MIAGE，計算機加企業管理' },
  { id: 'dh', label: '數位人文', desc: '人文社科本科轉數據和數位技術' }
];
const pick = (zh, k) => { const r = rows.filter(x => x.zh === zh && x.prog.includes(k)).sort((x, y) => y.facets.includes('ft') - x.facets.includes('ft'))[0]; if (!r) throw Error('pick ' + zh + k); return r.id; };
const picks = [
  { id: pick('巴黎西岱大學', 'Carthagéo'), tag: '地理對口', why: '收地理本科，法語 B2 可報；名額少，要準備筆試。' },
  { id: pick('斯特拉斯堡大學', 'OTG'), tag: '巴黎以外', why: '偏衛星影像和地球觀測，不想擠巴黎可以看。' },
  { id: pick('蒙彼利埃保羅瓦萊里大學', '天然災害'), tag: '天災風險', why: '學天然災害和風險管理，想留在地理、不走規劃的可以看。' },
  { id: pick('洛林大學', '管理資訊｜MIAGE'), tag: '名額較多', why: '想讀 MIAGE、又不執著巴黎，可作穩一點的選擇。' },
  { id: pick('巴黎文理研究大學', '計算人文'), tag: '文科轉數據', why: '碩一不要求學過數位人文，人文社科本科可以報。' },
  { id: pick('巴黎文理研究大學', '人工智能與社會'), tag: '英語授課', why: '申請期比全國平台早，2 月 24 日就截止。' }
];
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我想申請法國碩士。\n本科學校及專業：\n均分（滿分制）：\n法語／英語成績：\n想讀的方向：\n現在在法國還是國內：');
const guide = [
  ['choose', '五個怎麼選', '<ul><li><b>地理資訊：</b>學地圖、遙感、空間資料庫和編程。地理、規劃、環境本科最好銜接。</li><li><b>自然地理：</b>學環境、天然災害、水文、氣候和海岸，不是城市規劃，也不是人文地理。想留在地理專業的先看這裡。</li><li><b>管理資訊：</b>MIAGE 是法國獨有的名稱，一半計算機、一半企業管理。優先收計算機和 MIASHS 本科。</li><li><b>數位人文：</b>用數據方法研究歷史、文學、文化，也有偏出版和傳播的課程。</li><li><b>人工智能：</b>數學和編程要求最高。文科背景先看巴黎文理的人工智能與社會，它收人文社科本科，但要有編程基礎。</li></ul>'],
  ['apply', '2027 申請期', '<ul><li><b>全國平台：</b>2 月 1 日公布課程，2 月 8 日至 3 月 23 日遞交，6 月 3 日起出結果，6 月 17 日至 7 月 15 日補錄。</li><li><b>巴黎文理人工智能與社會：</b>1 月 14 日至 2 月 24 日，在校方網站申請。</li><li><b>巴黎薩克雷部分課程：</b>校內平台 1 月 15 日至 3 月 16 日，按申請人身份決定走哪個平台。</li><li><b>人在國內：</b>走法國留學服務中心的網上系統，日期按中國官網。</li></ul><p><a href="/zh/services/affordable-france-public-masters/">法國公立碩士申請步驟</a></p>'],
  ['prep', '預科成績', '<p>全國平台要求填報高中畢業後每一年的學習，並附成績單，碩士預科年也要填。本科不對口的人，預科裡的數學和編程成績是最直接的證明；考得差，其他學校也看得到。</p>'],
  ['fees', '學費怎麼算', '<ul><li>公立大學碩士對非歐盟學生的標準學費是每年 €3,950（2026／27），法國和歐盟學生是 €255。</li><li>各校可以減免，但有名額上限：2026／27 為 30%，2027／28 為 25%。巴黎西岱和索邦 2026／27 年減到 €255，2027 年入學要看新公布，預算先按 €3,950 算。</li><li>另交學生生活費 €105。學徒制由企業和培訓經費承擔學費，但要先找到企業簽約。</li></ul>'],
  ['odds', '名額和人數', '<p>卡片上的名額和申請人數是全國平台 2025 年數據，只看競爭程度，不等於錄取率：一個人可以同時報很多課程。2027 年名額以 2 月 1 日平台公布為準。</p>'],
  ['materials', '申請材料', '<p>法文簡歷、每個課程一封動機信、本科和在讀年級的成績單、學位證明、法語或英語成績。部分課程另要推薦信、課程大綱或筆試。</p><p><a href="/zh/services/personal-statement-support/">動機信與文書</a>｜<a href="/zh/services/french-tutoring/">法語輔導</a></p>'],
  ['services', '委託申請', '<p>我們按成績、語言和預算排學校，修改動機信和簡歷，填寫平台並跟進補件。評估後報價，不保證錄取。</p>']
];
const G = 'html:root body:is(body,#otc-compact-layout) .vcg';
const gcss = `<style id="vc-guide">${G}{max-width:1180px;margin:0 auto 32px;padding:0 20px}${G} h2{font-size:15px!important;margin:8px 0 8px!important;padding:0!important;border:0!important;color:#1b263d}${G} details{border:1px solid #e4dcc8;border-radius:7px;background:#fff;margin:0 0 6px;scroll-margin-top:90px}${G} summary{padding:9px 12px;font-size:13.5px!important;font-weight:700;color:#1b263d;cursor:pointer}${G} details>div{padding:2px 14px 10px;font-size:13px!important;line-height:1.75;color:#364152;max-width:80ch}${G} :is(p,li){font-size:13px!important;line-height:1.75;margin:0 0 5px!important}${G} ul{margin:0 0 6px!important;padding-left:20px!important}${G} a{color:#74333a}.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}@media(max-width:600px){${G}{padding:0 12px}}</style>`;
const must = (s, a, b) => { if (!s.includes(a)) throw Error('fold text missing: ' + a); return s.replaceAll(a, b); };
function directory() {
  let d = renderFoldDirectory({ title: '課程目錄', subtitle: `${S} 所院校，${N} 個碩士`, areas, picks, rows, pickNote: '六種常見情況各舉一個，不是排名',
    facet: { label: '讀法', options: [['ft', '全日制'], ['alt', '學徒制'], ['pro', '在職進修']] },
    order: areas.flatMap(a => ['idf', 'ara', 'occ', 'pac', 'bre', 'pdl', 'ges', 'hdf', 'naq', 'nor', 'cvl', 'bfc', 'cor', 'out'].map(r => a.id + '-' + r)),
    foot: `核對日期 ${data.checked}。管理資訊按全國平台 39 個 MIAGE 課程全列，數位人文按平台名單 25 個課程全列。地理資訊另加地理、環境碩士裡名稱帶地理資訊、遙感或製圖的方向。自然地理按法國地理學會學生聯盟名錄和全國平台名單，收環境、災害、水文、氣候、海岸、山地方向，不收城市規劃、廢棄物和企業責任類。人工智能只收計算機類碩士中名稱帶人工智能、機器學習或數據的課程，另加巴黎文理和薩克雷各一個。QS 為 2027 世界大學綜合排名，多芬納按所屬的巴黎文理列出。` });
  // 本頁按專業和大區分組，第四個篩選改為競爭程度
  d = must(d, 'role="group" aria-label="地區"><b>地區</b>', 'role="group" aria-label="專業"><b>專業</b>');
  d = must(d, '<label for="fd-fee">每年學費</label>', '<label for="fd-fee">競爭程度</label>');
  d = must(d, '<option value="1">人民幣 5 萬內</option><option value="2">5–15 萬</option><option value="3">15–25 萬</option><option value="4">25 萬以上</option>', '<option value="1">10 人內爭 1 位</option><option value="2">10–25 人</option><option value="3">25–50 人</option><option value="4">50 人以上</option>');
  d = must(d, '項未查到學費，未列入。', '項未查到申請人數，未列入。');
  d = must(d, "' 個國家和地區'", "' 個專業大區'");
  d = must(d, '點國家看課程。', '點大區看課程。');
  d = must(d, '或直接點國家。', '或直接點大區。');
  for (const key of new Set(rows.map(r => r.country))) {
    const v = rows.filter(r => r.country === key && r.ratio).map(r => r.ratio), a = Math.round(Math.min(...v)), b = Math.round(Math.max(...v));
    const t = !v.length ? '名額看平台' : a === b ? `約 ${a} 人爭 1 位` : `${a}–${b} 人爭 1 位`;
    const i = d.indexOf(`id="catalogue-${key}"`), k = '<span class="fd-r">學費看簡章</span>', j = d.indexOf(k, i);
    if (i < 0 || j < 0 || j - i > 400) throw Error('range slot ' + key);
    d = d.slice(0, j) + `<span class="fd-r">${t}</span>` + d.slice(j + k.length);
  }
  return d;
}
function render() {
  const hero = `<section class="page-hero services-hero" data-share-image="${image}" data-share-width="1200" data-share-height="600" aria-label="法國資訊"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 學科規劃</div><h1>法國資訊</h1><h2>地理資訊・自然地理・人工智能・管理資訊・數位人文</h2><p class="hero-sub">${S} 所院校、${N} 個碩士。先選專業和讀法，再點大區看名額、學費和入學要求。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
  const body = hero + `<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/subject-planning/" class="page-parent-link">學科規劃</a> / 法國資訊</nav>${directory()}<section class="vcg" id="guide"><h2>申請須知</h2>${guide.map(([id, h, t]) => `<details id="${id}"><summary>${h}</summary><div>${t}</div></details>`).join('')}<span id="contact"></span></section>`;
  let html = pageShell({ title, current: 'services', lang: 'zh-Hant', locale: 'zh', path: route, description: desc, image, imageWidth: 1200, imageHeight: 600, imageAlt: '法國資訊', body });
  if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', () => GRAY + '</head>');
  html = html.replace('</head>', () => st.css + gcss + '</head>');
  const n = id => rows.filter(r => r.area === id).length;
  const note = { geo: '地理本科最對口', phy: '環境災害水文', mis: '計算機加管理', dh: '文科轉數據', ai: '數學編程要求高' };
  return heroFacts(html, areas.map(a => ({ tab: a.id, count: `${n(a.id)} 項`, value: a.label, note: note[a.id] })), {});
}
module.exports = { route, title, desc, render };
