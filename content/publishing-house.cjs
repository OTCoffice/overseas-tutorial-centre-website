// 海外書局頁 /zh/publishing/（2026-12-09）：書單卡片目錄，按書系分頁籤、書系內分小節。
// 用法：node scripts/render-publishing-house.cjs  （外殼取自 zh/index.html 的導航與頁腳）
// 書目資料：Payhip 公開商店（2026-12-09 核對 37 項）＋ KDP 上架通知（中國印象、朝鮮及其鄰邦、日本未踏之路、美國宗教面面觀）。
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('./card-directory.cjs');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const COVER = id => `https://payhip.com/cdn-cgi/image/format=auto,width=240/https://pe56d.s3.amazonaws.com/${id}`;
const PAYHIP = id => `https://payhip.com/b/${id}`;
const AMZ = asin => `https://www.amazon.co.uk/dp/${asin}`;
const AMZS = t => `https://www.amazon.co.uk/s?k=${encodeURIComponent(t)}&i=digital-text`;

// [tab, group, 書名, 作者, 原題, payhipId, 封面檔, ASIN|'search'|'', 價格, 格式, 介紹頁]
const BIRD = '伊莎貝拉・露西・博德';
const B = [
  ['far', 'asia', '長江流域及其腹地', BIRD, 'The Yangtze Valley and Beyond, 1899', 'UQm8c', 'o_1k6qf691aht2j9p18gedjh1q2r1p.jpg', 'B0HQCNDB3R', '£4.99', 'Kindle・EPUB・PDF', '/zh/publishing/yangtze-valley-beyond/'],
  ['far', 'asia', '中國印象', BIRD, 'Chinese Pictures, 1900', '', '', 'search', '', 'Kindle'],
  ['far', 'asia', '西藏紀行', BIRD, 'Among the Tibetans, 1894', 'zMub8', 'o_1k6qet4ve15dofs116n10cbdvv1k.jpg', 'B0HQQ3HX6V', '£2.99', 'Kindle・EPUB'],
  ['far', 'asia', '朝鮮及其鄰邦', BIRD, 'Korea and Her Neighbours, 1898', '', '', 'search', '', 'Kindle'],
  ['far', 'asia', '日本未踏之路', BIRD, 'Unbeaten Tracks in Japan, 1880', '', '', 'search', '', 'Kindle'],
  ['far', 'asia', '波斯與庫爾德斯坦之旅', BIRD, 'Journeys in Persia and Kurdistan, 1891', 'uHTYM', 'o_1k842195pfe879ga8k16v8d1f.jpg', 'B0HR7C33T8', '£4.99', 'Kindle・EPUB・PDF'],
  ['far', 'america', '英國女子美洲紀行', BIRD, 'The Englishwoman in America, 1856', 'T3IUb', 'o_1k7sknlhd50716ac1toesj5o8b1a.jpg', 'B0HSCQMZ28', '£4.99', 'Kindle・EPUB'],
  ['far', 'america', '美國宗教面面觀', BIRD, 'The Aspects of Religion in the United States of America, 1859', 'wEm1A', 'o_1k7utggvg1ftc17ll1o7p1s6k1dgi1f.png', 'search', '£2.99', 'Kindle・EPUB'],
  ['far', 'america', '夏威夷群島', BIRD, 'The Hawaiian Archipelago, 1875', 'KkMOz', 'o_1k841t3jcbj5dfvid81acuj9f1f.jpg', 'B0HSCY6NYX', '£4.99', 'Kindle・EPUB・PDF'],
  ['far', 'bird-sel', '博德拾遺：旅行、社會與宗教', BIRD, '博德短篇旅行、社會與宗教文章選', '32yOP', 'o_1k7uk2g4oducqup1g44ie2143v1k.jpg', '', '£4.99', 'EPUB'],
  ['lit', 'wells', '自傳實驗', 'H. G. 威爾斯', 'Experiment in Autobiography, 1934', 'wGpku', 'o_1k4h4uiv89stne81mp3qe4ob015.jpeg', 'B0HMLYNRM8', '£5.00', 'Kindle・EPUB・PDF', '/zh/publishing/wells-autobiography/'],
  ['lit', 'wells', '愛與劉易舍姆先生', 'H. G. 威爾斯', 'Love and Mr Lewisham, 1900', 'DzU3L', 'o_1k597o3471ibp9kb18821ph0167i1f.jpg', 'B0HNJV83JR', '£2.99', 'Kindle・EPUB'],
  ['lit', 'wells', '基普斯：一個單純靈魂的故事', 'H. G. 威爾斯', 'Kipps, 1905', 'GEQn6', 'o_1k55qi9knqdc16uq17kcnsk1tfq1f.png', '', '£2.99', 'EPUB'],
  ['lit', 'wells', '托諾—邦蓋', 'H. G. 威爾斯', 'Tono-Bungay, 1909', 'P8ik3', 'o_1k574q70mlkts5s10gi1i7apu61a.png', '', '£2.99', 'EPUB'],
  ['lit', 'wells', '波利先生的歷史', 'H. G. 威爾斯', 'The History of Mr Polly, 1910', 'bAZIg', 'o_1k5757n151rdg1phli6o41iud1f.jpg', '', '£2.99', 'EPUB'],
  ['lit', 'memoir', '個人紀事', '約瑟夫・康拉德', 'A Personal Record, 1912', 'DYb8c', 'o_1k55rjcar8669i051q1k4budh1f.jpg', 'B0HN96X9Q6', '£4.99', 'Kindle・EPUB', '/zh/publishing/conrad-personal-record/'],
  ['lit', 'memoir', '回憶與冒險', '阿瑟・柯南・道爾', 'Memories and Adventures, 1924', 'nHzFK', 'o_1k4t55b2cmst1j6sa2hh911g4315.png', 'B0HN96TJKP', '£3.99', 'Kindle・EPUB'],
  ['lit', 'memoir', '我的母親：瑪格麗特・奧吉爾維', 'J. M. 巴里', 'Margaret Ogilvy, 1896', 'cO9QA', 'o_1k55ruj4k1opi16vvasunaq1obl1f.png', '', '£2.99', 'EPUB'],
  ['lit', 'women', '黃色壁紙及其他', '夏洛特・珀金斯・吉爾曼', '房間、家與女性的自由：二十篇選集', 'sh1SF', 'o_1k5mohkqciinuvf17gf1m15fgj1a.png', '', '£3.99', 'EPUB'],
  ['lit', 'women', '黃色壁紙（單篇譯本）', '夏洛特・珀金斯・吉爾曼', 'The Yellow Wallpaper, 1892', '2EBaq', 'o_1k55rlnv11agjeia1k6kt8b17nf1f.jpg', 'B0HMMDST8C', '£0.99', 'Kindle・EPUB'],
  ['edu', 'esp', '藝術・策展與創意實踐專業英語', 'OTC 教研組', 'Professional English for Art, Curation and Creative Practice — 合集', 'Do0Hw', 'o_1juc51lr111mm955v5i5qtkkq1a.png', '', '£149.00', '數字合集'],
  ['edu', 'esp', '英國法律英語強化課程・九卷合集', 'OTC 教研組', 'UK Legal English Intensive Course — Nine-Volume Library', 'eMRfE', 'o_1jtt9d9j511l1e9edq86vjhbq1a.png', '', '£19.00', '數字合集'],
  ['edu', 'esp', '英國法律英語強化課程・學生版', 'OTC 教研組', 'UK Legal English Intensive Course — Learner Edition', 'W4YUo', 'o_1jtt9988iore1cr61g00pmp1el61a.png', '106664408X', '£19.00', '平裝・電子版'],
  ['edu', 'esp', '英國法律英語強化課程・教師版', 'OTC 教研組', 'UK Legal English Intensive Course — Instructor Edition', 'aW9ce', 'o_1jtt9bm8s1bac59h1tnulb1h861a.png', '', '£19.00', '電子版'],
  ['edu', 'biz', '創業：從構思到市場', 'OTC 學習指南', 'Business Start-up: Conception to Market', 'AB0Jr', 'o_1joq5i0401sct186vqicb32cc1a.png', '', '£7.99', '學習指南'],
  ['edu', 'biz', '管理會計與決策', 'OTC 學習指南', 'Management Accounting and Decision Making', 'WFhxv', 'o_1joq5dpk415noqiv1uu9u4tun51a.png', '', '£7.99', '學習指南'],
  ['edu', 'biz', '經理人商業法', 'OTC 學習指南', 'Business Law for Managers', 'H9TaZ', 'o_1joq56pjp13tp1blqir61hi8iks1a.png', '', '£7.99', '學習指南'],
  ['edu', 'biz', '人力資源管理', 'OTC 學習指南', 'The Management of Human Resources', 'RKy7i', 'o_1joq4bl7bp1l1g1gbds1ggf1nm51a.png', '', '£7.99', '學習指南'],
  ['edu', 'biz', '策略原理與概念', 'OTC 學習指南', 'Principles and Concepts of Strategy', 'Lj2zl', 'o_1joq45hld1kjf1bq61s5k15vl5nd1a.png', '', '£7.99', '學習指南'],
  ['edu', 'biz', '經理人市場營銷', 'OTC 學習指南', 'Marketing for Managers', 'J1oEx', 'o_1jopil0udnih1lk41ub41ob71pb81a.png', '', '£7.99', '學習指南'],
  ['edu', 'found', '預科週練習冊', 'OTC 學習指南', 'Foundation / Pathway Weekly Supplementary Practice Workbook', 'bvwOz', 'o_1jolpfkke14v6c7shho4o23d1h.png', '', '£7.99', '練習冊'],
  ['edu', 'found', '三級預科 HES 雙語學習指南', 'OTC 學習指南', 'Level 3 Foundation HES: Independent Bilingual Study Guide', '1Xw0z', 'o_1jolobnj81g0n1t5t1o93s6p1b5d1a.png', '', '£7.99', '雙語指南'],
  ['exam', 'licence', '英國 SIA 保安牌照完全指南', '海外書局', '門衛／保安牌照考試與申請', 'EKF9g', 'o_1jo4bab821bq5kmc14lh13n8i6d1f.jpg', '', '£2.99', '電子書'],
  ['exam', 'licence', '英國 CSCS 建築業資格卡完全指南', '海外書局', '建築工地資格卡考試與申請', 'Era7S', 'o_1jl1dmub1s51198c108laac1jcj1l.jpg', '', '£2.99', '電子書'],
  ['exam', 'licence', '2026 英國 CE 駕照完全指南', '海外書局', '重型貨車 C+E 駕照考取流程', 'rNqDj', 'o_1jkvs51mjs2t19or1bnv1j1r1pl81a.jpg', '', '£2.99', '電子書'],
  ['exam', 'apps', 'OTC 英文四項初步診斷', '海外書局', 'OTC English Check＋中英雙語指南', 'u6XDG', 'o_1k2i6qocr1k8l10fjsph1teiv1o1a.png', '', '免費', '測試＋指南'],
  ['exam', 'apps', '澳洲入籍考試練習：指南＋App', '海外書局', 'Australian Citizenship Test Practice Guide + App', 'ET6VY', 'o_1jp7g9mnp1h241nop3lh1n7a36q1a.png', '', '£5.00', '指南＋App'],
  ['exam', 'apps', '澳洲入籍考試練習 App', '海外書局', 'Australian Citizenship Test Practice App', 'R5sQO', 'o_1jp58u3shb9g1lu61l34feu1tqn1a.png', '', '£4.99', 'App'],
  ['exam', 'apps', 'IH 分級面試練習 App', '海外書局', 'IH Placement Interview Practice App', 'qABUa', 'o_1joqibprd1abj6c15c11fba1mo61a.png', '', '£5.00', 'App'],
  ['exam', 'apps', 'CE 考牌練習 App', '海外書局', 'C+E 理論考試練習', 'pyGR6', 'o_1jkvvooh92966pc13nlv45icq1a.jpg', '', '£0.99', 'App'],
];
const TABS = [['far', '遠東文庫'], ['lit', '文學譯本'], ['edu', '專業教材'], ['exam', '考牌練習']];
const GROUPS = [
  ['asia', '亞洲', '中國、西藏、朝鮮、日本、波斯'], ['america', '美洲太平洋', '美國、加拿大、夏威夷'], ['bird-sel', '選集', '博德短篇文章'],
  ['wells', '威爾斯作品', '社會小說與自傳'], ['memoir', '作家回憶', '康拉德、柯南・道爾、巴里'], ['women', '女性文學', '吉爾曼'],
  ['esp', '專業英語', '藝術策展、英國法律'], ['biz', '商管指南', 'OTHM 商業管理單元'], ['found', '預科學習', 'Foundation／Pathway'],
  ['licence', '考牌指南', '英國職業牌照'], ['apps', '練習工具', '測試與練習 App'],
];
const SERIES = { far: '遠東文庫', lit: '文學譯本', edu: '專業教材', exam: '考牌練習' };

function bookCard([tab, group, title, author, orig, pid, img, asin, price, fmt, page]) {
  const cover = img
    ? `<img class="bk-cover" src="${COVER(img)}" alt="《${esc(title)}》封面" width="240" height="360" loading="lazy">`
    : `<span class="bk-cover bk-ph" aria-hidden="true"><b>${esc(title)}</b><i>海外書局</i></span>`;
  const amazon = asin === 'search' ? { label: 'Kindle →', href: AMZS(title) } : asin ? { label: 'Amazon →', href: AMZ(asin) } : null;
  const pay = pid ? { label: 'Payhip →', href: PAYHIP(pid) } : null;
  const [p, s] = pay && amazon ? [amazon, pay] : [amazon || pay, null];
  return {
    tab, group, region: SERIES[tab], title,
    chips: [fmt, price].filter(Boolean),
    desc: `<span class="bk">${cover}<span class="bk-meta"><span class="bk-au">${esc(author)}${tab === 'far' || tab === 'lit' ? ' 著' : ''}</span><span class="bk-orig">${esc(orig)}</span>${page ? `<a class="bk-page" href="${page}">書籍介紹 →</a>` : ''}</span></span>`,
    primary: p, secondary: s,
  };
}

const CSS = `<style id="press-books">
html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-tab="far"]{--t:#1b263d;--tl:#2c4a7a;background:#f3f6fb;border-color:#d8e0ec;border-top:3px solid #1b263d}
html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-tab="lit"]{--t:#74333a;--tl:#a0453f;background:#fbf3f0;border-color:#efd9d3;border-top:3px solid #74333a}
html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-tab="edu"]{--t:#1e6b6b;--tl:#1e7a74;background:#eef6f5;border-color:#cfe4e1;border-top:3px solid #1e6b6b}
html:root body:is(body,#otc-compact-layout) .cd .cd-card[data-tab="exam"]{--t:#8a6a1c;--tl:#8a6a1c;background:#fbf6e8;border-color:#ecdfbd;border-top:3px solid #ae9340}
html:root body:is(body,#otc-compact-layout) .cd .cd-card .cd-region{color:var(--tl);font-weight:600}
html:root body:is(body,#otc-compact-layout) .cd .cd-card h3{color:var(--t)!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-card .cd-chips span{background:#fff}
html:root body:is(body,#otc-compact-layout) .cd .bk{display:flex;gap:12px;align-items:flex-start}
html:root body:is(body,#otc-compact-layout) .cd .bk-cover{flex:0 0 72px;width:72px;height:108px;object-fit:cover;border-radius:3px;box-shadow:0 3px 8px rgba(27,38,61,.2);background:#e8dece}
html:root body:is(body,#otc-compact-layout) .cd .bk-ph{display:flex;flex-direction:column;justify-content:space-between;padding:8px 6px;box-sizing:border-box;background:linear-gradient(160deg,#1b263d,#2c3e5c);border-left:4px solid #ae9340;color:#f5e8c8}
html:root body:is(body,#otc-compact-layout) .cd .bk-ph b{font-size:12px;line-height:1.35;font-family:"Noto Serif TC",serif;font-weight:700}
html:root body:is(body,#otc-compact-layout) .cd .bk-ph i{font-style:normal;font-size:9px;letter-spacing:.1em;color:#c8952a}
html:root body:is(body,#otc-compact-layout) .cd .bk-meta{display:flex;flex-direction:column;gap:4px;min-width:0;font-size:12px;line-height:1.55}
html:root body:is(body,#otc-compact-layout) .cd .bk-au{color:#1b263d;font-weight:600}
html:root body:is(body,#otc-compact-layout) .cd .bk-orig{color:#6b6459;font-style:italic}
html:root body:is(body,#otc-compact-layout) .cd .bk-page{color:var(--tl);font-weight:600;text-decoration:none}
html:root body:is(body,#otc-compact-layout) .cd .cd-btns .cd-p,html:root body:is(body,#otc-compact-layout) .cd .cd-btns .cd-s{color:var(--t)!important;font-weight:600}
html:root body:is(body,#otc-compact-layout) .cd .cd-tab[data-tab]:not([data-tab="all"])::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;vertical-align:1px;background:#1b263d}
html:root body:is(body,#otc-compact-layout) .cd .cd-tab[data-tab="lit"]::before{background:#74333a}html:root body:is(body,#otc-compact-layout) .cd .cd-tab[data-tab="edu"]::before{background:#1e6b6b}html:root body:is(body,#otc-compact-layout) .cd .cd-tab[data-tab="exam"]::before{background:#ae9340}
.press-more{max-width:1080px;margin:0 auto 34px;padding:0 20px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;box-sizing:border-box}
html:root body:is(body,#otc-compact-layout) .press-more section{padding:16px 18px;border-radius:8px;background:#f6efe2;border-left:3px solid #74333a}
html:root body:is(body,#otc-compact-layout) .press-more section+section{border-left-color:#1e6b6b;background:#eef6f5}
html:root body:is(body,#otc-compact-layout) .press-more h2{font-size:16px!important;margin:0 0 6px!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .press-more p{font-size:13px!important;line-height:1.8;margin:0 0 8px!important;color:#463f38}
html:root body:is(body,#otc-compact-layout) .press-more a{color:#74333a;font-weight:600}
@media(max-width:700px){.press-more{grid-template-columns:1fr;padding:0 16px}}
</style>`;

module.exports = () => {
  const home = fs.readFileSync(path.join(ROOT, 'zh/index.html'), 'utf8');
  const header = home.slice(home.indexOf('<header class="site-header">'), home.indexOf('</header>') + 9)
    .replace('<a href="/zh/publishing/">海外書局</a>', '<a href="/zh/publishing/" aria-current="page">海外書局</a>')
    .replace(/u=https%3A%2F%2Foverseasuk\.com%2F(?=")/, 'u=https%3A%2F%2Foverseasuk.com%2Fzh%2Fpublishing%2F');
  const URL = 'https://overseasuk.com/zh/publishing/', ENC = encodeURIComponent(URL);
  const TITLE = '海外書局｜Overseas Publishing House', ENCT = encodeURIComponent(TITLE);
  const u = home.indexOf('<div class="page-utility-bar" data-page-share>');
  const utility = home.slice(u, home.indexOf('<style>', u)).trim()
    .replace('<a class="page-parent-link" href="/">返回首頁</a>', '<a class="page-parent-link" href="/">← 返回首頁</a>')
    .replace(/https%3A%2F%2Foverseasuk\.com%2F(?![a-zA-Z%])/g, ENC)
    .replace(/%E6%B5%B7%E5%A4%96%E7%9D%A3%E5%B0%8E%EF%BD%9C%E9%9B%99%E8%AA%9E%E4%B8%96%E7%95%8C/g, ENCT)
    .replace(/https:\/\/overseasuk\.com\/(?=["&])/g, URL);
  let footer = utility + '\n' + home.slice(home.indexOf('<footer class="site-footer">'));
  footer = footer.replace(/<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script>/, '').replace(/<script>\(\(\)=>\{const p=document\.getElementById\('hero-facts'\)[\s\S]*?<\/script>/, '');
  const cards = B.map(bookCard);
  const dir = renderCardDirectory({
    title: '書單', subtitle: '按書系分頁籤，書系內再分小節；每本書可直達 Amazon Kindle 或 Payhip 購買。',
    searchPlaceholder: '搜尋書名、作者', groupTitle: '全部書目',
    tabs: TABS.map(([id, label]) => ({ id, label })),
    groups: GROUPS.map(([id, label, desc]) => ({ id, label, desc })),
    cards,
    footer: '價格以英國站為準，各地區售價及供貨以商品頁顯示為準。《中國印象》《朝鮮及其鄰邦》《日本未踏之路》已上架 Kindle，按鈕連到 Amazon 書名搜尋。',
  });
  const nFar = cards.filter(c => c.tab === 'far').length, nLit = cards.filter(c => c.tab === 'lit').length;
  const hero = `<section class="page-hero services-hero" aria-label="海外書局"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導旗下出版社</div><h1>海外書局</h1><h2>Overseas Publishing House</h2><p class="hero-sub">出版遠東文庫旅行文獻、外國文學譯本、專業英語教材及考牌指南；留學導報亦由書局編輯出版。電子書上架 Amazon Kindle 及 Payhip。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a><a class="btn btn-secondary" href="/" title="首頁">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p class="oah-links"><a href="/past-papers/">大學題庫</a> · <a href="https://payhip.com/OverseasPublishing" target="_blank" rel="noopener">Payhip 書店 ↗</a></p></div><aside class="service-hero-panel hf-compact" aria-label="重點數字"></aside></div></div></section>`;
  const more = `<div class="press-more"><section id="herald"><h2>留學導報</h2><p>書局下屬的教育欄目，刊登院校、申請、政策及留學生活文章。</p><a href="/zh/insights/">閱讀導報 →</a></section><section id="licensing"><h2>版權合作</h2><p>譯本、教材的翻譯授權、轉載、團購及合作出版，請電郵出版部，註明書名與用途。</p><a href="mailto:office@overseasuk.com?subject=%E7%89%88%E6%AC%8A%E5%90%88%E4%BD%9C">office@overseasuk.com →</a></section></div>`;
  const head = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${TITLE}</title><meta name="description" content="海外督導旗下出版社：遠東文庫 ${nFar} 種、文學譯本 ${nLit} 種，另有專業英語教材、學習指南及考牌指南；Amazon Kindle 及 Payhip 上架。"><link rel="canonical" href="${URL}"><meta property="og:type" content="website"><meta property="og:title" content="${TITLE}"><meta property="og:description" content="遠東文庫、文學譯本、專業教材與考牌指南書單。"><meta property="og:url" content="${URL}"><meta property="og:image" content="https://overseasuk.com/assets/social/publishing-house-share-20261209.png?v=20261209"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="600"><meta property="og:image:alt" content="海外書局 Overseas Publishing House"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${TITLE}"><meta name="twitter:description" content="遠東文庫、文學譯本、專業教材與考牌指南書單。"><meta name="twitter:image" content="https://overseasuk.com/assets/social/publishing-house-share-20261209.png?v=20261209"><meta name="twitter:image:alt" content="海外書局 Overseas Publishing House"><link rel="stylesheet" href="/styles.css?v=zh-mobile-workbench-20260602f"><link rel="stylesheet" href="/assets/otc-page-hero.css?v=20261204f" id="otc-page-hero-css">${CSS}</head><body>`;
  return head + header + hero + dir + more + footer;
};
