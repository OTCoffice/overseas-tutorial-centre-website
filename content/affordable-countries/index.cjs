// 平價留學國家專區：資料組裝與單頁渲染。清單改 europe.txt／world.txt／meta.cjs，再跑 node scripts/render-affordable-countries.cjs
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../card-directory.cjs');
const { heroFacts } = require('../hero-facts.cjs');
const S = require('../card-page-styles.cjs');
const meta = require('./meta.cjs');
const BASE = '/zh/services/affordable-study-abroad/';
const strip = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');

const lists = {};
let cur, grp;
for (const line of (read('europe.txt') + '\n' + read('world.txt')).split('\n')) {
  const l = line.trim();
  if (!l) continue;
  if (l[0] === '@') { lists[cur = l.slice(1)] = []; continue; }
  if (l[0] === '#') { grp = l.slice(1); continue; }
  const [zh, en, loc, href, prog, fee, req] = l.split('|');
  lists[cur].push({ grp, zh, en, loc, href, prog, fee, req });
}
// 德國：沿用德國院校庫，只收免學費及巴符州等低收費公立校
lists.germany = require('../germany-universities.json').records
  .filter(r => r.type !== 'private' && r.id !== 'tum')
  .map(r => ({ grp: { tu9: '工業大學', uni: '綜合大學', haw: '應用科大', art: '藝術院校' }[r.type], zh: r.zh, en: r.en, loc: r.loc, href: r.href, prog: r.prog, fee: r.fee, req: r.req, tag: r.qsLabel }));
// 意大利：沿用意大利大學目錄，不收私立
lists.italy = require('../italy-universities.json').cards.filter(c => c[0] !== '私立大學').map(c => {
  const d = c[3], u = d.match(/ap-uni"?>([^<]*)<i>([^<]*)/), dd = k => strip((d.match(new RegExp(k + '</dt><dd[^>]*>(.*?)</dd>')) || [])[1] || '');
  const fee = dd('學費');
  return { grp: c[0], zh: u[1].trim(), en: u[2].trim(), loc: dd('城市') || c[2], href: (c[4].primary || {}).href, prog: strip((d.match(/<\/div><p>(.*?)<\/p>/) || [])[1] || ''),
    fee: fee.length > 46 ? fee.split(/[（；]/)[0] : fee, page: c[4].secondary && /^\/zh\//.test(c[4].secondary.href) ? c[4].secondary.href : '' };
}).filter(r => r.href);
// 西班牙：沿用西班牙留學的公立官方碩士
const andalusia = /格拉納達|塞維利亞|馬拉加|科爾多瓦|加的斯|阿爾梅里亞|哈恩|韋爾瓦|巴勃羅/, seen = new Set();
lists.spain = require('../spain-study.json').programmes.filter(r => r.badge === '公立' && r.zh && r.fee && !seen.has(r.zh) && seen.add(r.zh)).map(r => ({
  grp: andalusia.test(r.zh) ? '安達盧西亞' : /馬德里|阿爾卡拉|胡安卡洛斯/.test(r.zh + r.region) ? '馬德里區' : /加泰|塔拉戈納|赫羅納|萊里達/.test(r.region + r.zh) ? '加泰地區' : /瓦倫西亞|阿利坎特|卡斯特利翁|埃爾切/.test(r.region) ? '瓦倫西亞' : '其他地區',
  zh: r.zh, en: r.enName, loc: r.region, href: r.url, prog: r.intro, fee: r.fee, req: r.background + '；' + r.language }));
// 馬來西亞：沿用馬來西亞院校目錄的公立大學
const myZh = { UM: '馬來亞大學', UKM: '馬來西亞國民大學', UPM: '馬來西亞博特拉大學', USM: '馬來西亞理科大學', UTM: '馬來西亞理工大學', IIUM: '馬來西亞國際伊斯蘭大學', UUM: '馬來西亞北方大學', UNIMAS: '馬來西亞砂拉越大學', UMS: '馬來西亞沙巴大學', UPSI: '蘇丹依德理斯教育大學', UiTM: '瑪拉工藝大學', USIM: '馬來西亞伊斯蘭科學大學', UMT: '馬來西亞登嘉樓大學', UTHM: '馬來西亞敦胡先翁大學', UTeM: '馬來西亞馬六甲技術大學', UMPSA: '馬來西亞彭亨大學', UniMAP: '馬來西亞玻璃市大學', UniSZA: '蘇丹再納阿比丁大學', UMK: '馬來西亞吉蘭丹大學' };
const myFee = { UiTM: '以官網為準（國際生多讀研究生課程）', UM: '全程：英語文學 RM 60,900、馬來研究 RM 76,300、電腦 RM 89,200（2025/26）', UKM: '理科本科約 RM 10,600–10,800／學期（2024/25）', UPM: '約 RM 12,000–24,000／年（第三方）', USM: '文科本科全程約 US$9,600；電機約 US$18,000', UTM: '全程：管理 RM 52,428、理科 RM 68,264、工程 RM 81,196',
  IIUM: '四年全程 RM 71,665 起；工程 RM 111,965（第三方）', UUM: '約 RM 8,400–10,000／年（第三方）', UNIMAS: '全程 RM 50,000–55,000（2025/26 社科商科）', UMS: '四年全程：文科 RM 23,605、理科 RM 29,701、工程 RM 36,869（校方表，年份未註）', UPSI: '多媒體本科全程 RM 44,000（2026）', USIM: '全程 RM 30,810–55,060（醫牙除外）', UMT: '約 RM 8,560／年（第三方）',
  UTHM: '應用科學全程約 RM 28,073（三年）、RM 36,053（四年），含稅（2025/26）', UTeM: '工程 RM 4,000、電腦及科技管理 RM 3,500／學期（校方表，年份未註）', UMPSA: '全程：電腦、管理 RM 77,795；工程 RM 83,795（2025/26）', UniMAP: '工程 RM 4,520／年＋註冊費 RM 3,380（2022 表）', UniSZA: '約 RM 5,000–6,500／學期（2024，醫科除外）', UMK: '八學期全程：社科 RM 24,585、理科 RM 27,465（校方表，年份未註）' };
lists.malaysia = require('../malaysia-study-directory.json').cards.filter(c => c[0] === '公立大學').map(c => {
  const m = c[3].match(/<p>(.*?)（(\w+)）。(.*?)<\/p>/);
  if (!m || !myZh[m[2]]) return null;
  if (!myFee[m[2]]) throw Error('缺學費 ' + m[2]);
  return { grp: ['UM', 'UKM', 'UPM', 'USM', 'UTM'].includes(m[2]) ? '研究大學' : /TeM|THM|MAP|MPSA/.test(m[2]) ? '工程大學' : '綜合專門', zh: myZh[m[2]], en: `${m[1]} (${m[2]})`, loc: c[2].split(' · ')[1], href: c[4].primary.href, prog: m[3], fee: myFee[m[2]] };
}).filter(Boolean);

const PAY = { gen: ['評估報價', 'https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A'], de: ['評估報價', 'https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A'], es: ['評估報價', 'https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A'], us: ['評估報價', 'https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A'] };
const pay = (m, r, i) => m.pay === 'free'
  ? { label: '免費代辦', href: 'https://wa.me/447947991572?text=' + encodeURIComponent(`你好，我想申請${r.zh}（${m.zh}），請協助代辦。`) }
  : { label: PAY[m.pay][0], href: PAY[m.pay][1] };
const old = require('../affordable-study-abroad.json').picks;
const dl = rows => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

// 2026-12-23 線上檢查：原網址打不開，改連已驗證的首頁（空值＝不顯示官網連結）
const HREF_FIX = {
  'www.stuba.sk/english.html': 'https://www.stuba.sk/',
  'www.uni-goettingen.de/en/': 'https://www.uni-goettingen.de/',
  'www.ovgu.de/en/': 'https://www.ovgu.de/',
  'www.frankfurt-university.de/en/': 'https://www.frankfurt-university.de/',
  'www.aku.sk/en/': 'https://www.aku.sk/',
  'www.uam.es/uam/estudios/master': 'https://www.uam.es/',
  'bogazici.edu.tr/en-US/Index': 'https://bogazici.edu.tr/',
  'www.univ-grenoble-alpes.fr/english/': 'https://www.univ-grenoble-alpes.fr/',
  'www.u-pec.fr/en': 'https://www.u-pec.fr/',
  'ue.wroc.pl/en/': 'https://ue.wroc.pl/',
  'asp.waw.pl/en/': 'https://asp.waw.pl/',
  'www.kochi-u.ac.jp/english/': 'https://www.kochi-u.ac.jp/',
  'www.univ-ovidius.ro/en/': 'https://www.univ-ovidius.ro/',
  'www.uvt.ro/en/': 'https://www.uvt.ro/',
  'www.ubi.pt/en/': 'https://www.ubi.pt/',
  'www.tuiasi.ro/en/': 'https://www.tuiasi.ro/',
  'www.ipp.pt/en': 'https://www.ipp.pt/',
  'www.smc.edu/international/': 'https://www.smc.edu/',
  'www.venta.lv/en': 'https://www.venta.lv/',
  'www.lbhi.is/english': 'https://www.lbhi.is/',
  'www.vu.edu.au/vu-polytechnic': 'https://www.vu.edu.au/',
  'www.su.ac.th/en/': 'https://www.su.ac.th/',
  'www.cmu.ac.th/en/': 'https://www.cmu.ac.th/',
  'www.umprum.cz/web/en': 'https://www.umprum.cz/',
  'www.poliba.it/en': 'https://www.poliba.it/',
  'www.kangwon.ac.kr/english/index.do': 'https://www.kangwon.ac.kr/',
  'nma.bg/en/': 'https://nma.bg/',
  'gazi-university.gazi.edu.tr/': 'https://gazi.edu.tr/',
  'en.ankara.edu.tr/': 'https://www.ankara.edu.tr/',
  'en.uoc.gr/': 'https://www.uoc.gr/',
  'www-e.ntust.edu.tw/': 'https://www.ntust.edu.tw/',
  'inter.msu.ac.th/': 'https://www.msu.ac.th/',
  'portal3.ipb.pt/index.php/en/': 'https://www.ipb.pt/',
  'en.psu.ac.th/': ''
};
const used = new Set();
for (const l of Object.values(lists)) for (const r of l) { const k = String(r.href).replace(/^https?:\/\//, '').split('?')[0]; if (k in HREF_FIX) { r.href = HREF_FIX[k]; used.add(k); } }
for (const k of Object.keys(HREF_FIX)) if (!used.has(k)) console.warn('HREF_FIX 未命中', k);

const countries = meta.map(m => ({ ...m, name: m.zh + '專區', path: BASE + m.slug + '/', kind: m.kind || '公立大學', schools: lists[m.slug] }));
for (const c of countries) if (!c.schools?.length) throw Error('No schools: ' + c.slug);

function page(m) {
  const groups = [], cards = [], n = m.schools.length;
  const add = (id, label, desc, tab, list) => { if (list.length) { groups.push({ id, label, desc, anchor: 'sec-' + id, tab }); list.forEach(c => cards.push({ ...c, tab, group: id })); } };
  add('rule', '收費門檻', '先看清收不收錢、要什麼語言', '收費門檻', [
    { title: '學費規則', region: '', chips: [], desc: `<p class="ap-top"><span class="ap-uni">學費 <i>Tuition</i></span><span class="ap-v ${m.v[0]}">${m.v[1]}</span></p><p class="ap-en">Tuition in ${m.en}</p><div class="ap-tags"><span>${m.range}</span></div><div class="ap-g"><b>怎麼收</b>${dl(m.feeRows).replaceAll('<dd>', '<dd class="ap-fee">')}</div><p class="ap-hl"><b>重點：</b>${m.hl}</p>`,
      ...(m.src.length ? { primary: { label: '官方說明', href: m.src[0][1] }, more: `<p>${m.feeRows.map(r => r.join('：')).join('。')}。</p><ul>${m.src.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t} ↗</a></li>`).join('')}</ul><p><small>OTC 中文摘要，核對：2026-12-23。以官方最新公布為準。</small></p>` } : {}) },
    { title: '申請門檻', region: '', chips: [], desc: `<p class="ap-top"><span class="ap-uni">申請 <i>Entry</i></span><span class="ap-v tbd">按課程</span></p><p class="ap-en">Language and entry</p><div class="ap-tags"><span>${m.lang}</span></div><div class="ap-g"><b>先核對</b>${dl([['學制', m.len], ['要求', m.req], ...m.reqRows.filter(r => r[0] !== '語言').slice(0, 2)])}</div><p class="ap-hl"><b>重點：</b>${(m.reqRows.find(r => r[0] === '語言') || m.reqRows[0])[1]}。</p>` },
    { title: '怎麼選校', region: '', chips: [], desc: `<p class="ap-top"><span class="ap-uni">選校 <i>Shortlist</i></span><span class="ap-v ok">免費評估</span></p><p class="ap-en">Build a shortlist</p><div class="ap-tags"><span>${n} 所院校</span></div><div class="ap-g"><b>三步挑</b>${dl([['看專業', '先按強項收窄到五六所'], ['算總賬', '學費加房租、保險、簽證一起算'], ['留後路', '名校配一兩所穩妥的']])}</div><p class="ap-hl"><b>重點：</b>把學歷、均分、語言和預算發來，我們先免費看能投哪幾所。</p>` }
  ]);
  add('pick', '精選院校', '學費和要求逐項列明', '精選院校', m.pick.map(t => { const c = old.find(x => x.title === t); if (!c) throw Error('pick ' + t); const { id, ...rest } = c; return rest; }));
  const names = [...new Set(m.schools.map(r => r.grp))];
  names.forEach((g, gi) => {
    const list = m.schools.filter(r => r.grp === g);
    add('g' + (gi + 1), g, list.slice(0, 3).map(r => r.zh).join('、') + (list.length > 3 ? '等' : ''), g, list.map(r => {
      const i = m.schools.indexOf(r);
      return { mini: true, id: `${m.slug}-${i + 1}`, zh: r.zh, en: r.en, loc: r.loc, prog: r.prog, fee: r.fee || m.fee, len: m.len, req: r.req || m.req, tag: r.tag && /^QS/.test(r.tag) ? r.tag : g, href: r.page || r.href, hrefLabel: r.page ? '院校專頁' : '官網 ↗', xlink: pay(m, r, i) };
    }));
  });
  add('link', '相關專頁', `站內已有的${m.zh}資料`, '相關專頁', m.links.map(([t, href, d]) => ({ title: t, region: m.zh, chips: [], desc: `<p>${d}</p>`, primary: { label: '查看專頁', href } })));
  const tabs = [...new Set(groups.map(g => g.tab))].map(t => ({ id: t, label: t }));
  if (tabs.length > 9) throw Error('tabs ' + m.slug);

  const paid = m.pay !== 'free', price = paid ? PAY[m.pay][0].replace('代辦 ', '') : '';
  const cover = `/assets/social/affordable-${m.slug}-share-${m.shareDate || '20261223'}.png`;
  const a = { slug: 'affordable-' + m.slug, path: m.path, name: m.name, sub: `${m.zh}平價留學 · ${n} 所院校`, titleZh: `${m.zh}平價留學｜${n} 所${m.kind}學費、專業與申請｜海外督導 OTC`,
    summary: `${m.range}。${m.hl}`, summaryZh: `${m.zh}平價留學專區：${n} 所院校的學費、學制、入學要求、強項專業，附收費規則與申請代辦。${m.hl}`,
    audience: '', items: [], materials: '最高學歷及成績單、語言成績、想讀專業、每年預算、計劃入學時間。', related: BASE, relatedName: '平價留學', relatedLinks: m.links.slice(0, 3).map(l => [l[1], l[0]]),
    feeScope: paid ? `申請代辦${price}，含選校核對、填表、文書整理和遞交；選校評估免費。付款前請先下載閱讀<a href="/downloads/otc-confidentiality-undertaking.pdf" download>《資料保密承諾》</a>，填妥簽名後回傳 office@overseasuk.com。` : `${m.zh}院校申請由 OTC 免費代辦，選校、填表和遞交不收服務費。`,
    thirdPartyCosts: '學校報名費、翻譯公證、學歷認證、保險和簽證費由學生另付。', outcomes: '錄取由學校決定，簽證由移民部門審批，OTC 不作保證。',
    shareImageZh: cover, socialImageVersion: 'v=20261223-1' };
  let html = require('../professional-service-page.cjs')(a);
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', `<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="${BASE}">平價留學</a> / `)
    .replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1')
    .replaceAll('height="630"', 'height="600"').replace(/(og:image:height" content=")630/, '$1600')
    .replace(/<section class="band service-review-strip">[\s\S]*?<\/section>/, '');
  const dir = renderCardDirectory({ title: `${m.zh}院校`, subtitle: `收錄 ${n} 所院校；學費按院校或全國規定列出，按專業有差別。`, groups, searchPlaceholder: '搜尋 校名、城市、專業', groupTitle: m.name, tabs,
    tipLabel: '看卡說明', tip: `「以官網為準」表示要按專業逐課核對，告訴我們專業，我們幫你查清再報。${paid ? `點「${price}」聯絡 OTC，免費評估後書面報價；付款前請先看<a href="/zh/confidentiality/">資料保密承諾</a>。` : '點「免費代辦」直接聯絡我們申請。'}`, cards })
    .replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>')
    .replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (_, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const peers = countries.filter(c => c.area === m.area && c.slug !== m.slug).map(c => `<a href="${c.path}">${c.zh}</a>`).join(' · ');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-3">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  html = html.slice(0, start) + dir + `<section class="aff-peers"><p><b>同區國家：</b>${peers}</p></section>` + html.slice(end);
  html = html.replace('</head>', S.css + S.graybar + S.apcss + S.rulecss + STYLE + '</head>');
  const notes = { 收費門檻: m.range, 精選院校: '逐項列明', 相關專頁: '站內資料' };
  html = heroFacts(html, tabs.map(t => { const g = groups.find(x => x.tab === t.id); return { href: '#' + g.anchor, value: t.label, count: cards.filter(c => c.tab === t.id).length + ' 項', note: notes[t.id] || '院校名單' }; }), {});
  return { html, a, n };
}
const STYLE = `<style id="aff-country">
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important;font-weight:700!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.actions .btn,#hero-facts.hf-compact>a,#hero-facts.hf-compact .hf-value,#hero-facts.hf-compact .hf-count,#hero-facts.hf-compact .hf-note){font-family:system-ui,"Noto Sans CJK TC","PingFang TC",sans-serif!important;font-size:12px!important;line-height:1.6!important;font-weight:400!important;letter-spacing:0!important}
@media(max-width:700px){
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-size:22px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions,html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact{display:flex!important;flex-flow:row wrap!important;justify-content:flex-start!important;gap:4px!important;padding:0!important;margin:6px 0 0!important;min-width:0!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions .btn,html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{display:inline-flex!important;flex:0 0 auto!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;width:max-content!important;height:22px!important;min-width:0!important;min-height:0!important;padding:0 5px!important;margin:0!important;white-space:nowrap!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a{padding-left:7px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a::before{top:50%!important;transform:translateY(-50%)!important}
html:root body.professional-page:is(body,#otc-compact-layout) .services-hero .service-hero-layout #hero-facts.hf-compact>a :is(.hf-note,.hf-more){display:none!important}
}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a.cdm-x{background:#b5272d;color:#fff!important;border-radius:3px;padding:3px 8px;order:3;margin-left:0}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a.cdm-x:hover{background:#74333a}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a:not(.cdm-x){margin-left:auto}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini{display:flex!important;flex-direction:column}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot{margin-top:auto;padding-top:5px}
html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}
html:root body:is(body,#otc-compact-layout) .aff-peers{border:0!important;padding:4px 20px 12px!important;font-size:13px;line-height:2}
.aff-peers a{color:#74333a}
@media(max-width:600px){html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot{flex-wrap:wrap}html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-facts{grid-template-columns:1fr!important;gap:0!important}}
</style>`;
module.exports = { countries, page, BASE };
