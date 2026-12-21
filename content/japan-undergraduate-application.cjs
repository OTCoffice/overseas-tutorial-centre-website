const { renderCardDirectory } = require('./card-directory.cjs');
const { heroFacts } = require('./hero-facts.cjs');
const a = require('./japan-undergraduate-application.json');
const W = '/zh/services/japan-undergraduate-application/#topic-4';
// hero 右側四格：重點數字，點擊切到對應頁籤（2026-12-03）
const FACTS = [
  { tab: '申請路線', label: '入學時間', value: '4 月', note: '多用前一年 6 月或 11 月 EJU' },
  { tab: 'EJU', label: 'EJU', value: '6・11 月', note: '2027 年：6 月 20 日、11 月 14 日' },
  { tab: '校內考', label: '出願時間', value: '10–12 月', note: '入學前一年秋冬出願' },
  { tab: '學費預算', label: '首年預算', value: '81.78 萬日圓', note: '國立標準學費＋入學金，未含生活費' },
  { tab: '美術院校', label: '美術院校', value: '東京 6 所', note: 'EJU 分數線與截止日' },
  { tab: '獎學金', label: '獎學金', value: '每月 48,000', note: 'JASSO 學習獎勵費（日圓）' }
];
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['申請路線', 'EJU', '校內考', '美術院校', '學費預算', '獎學金', '委託服務', '常見問題'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '本科申請目錄', subtitle: '申請路線、EJU、校內考、東京美術院校、學費與獎學金；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 EJU、美術、入學金', groupTitle: '考試與費用',
    tabs, tipLabel: '先說清楚', tip: '錄取由大學決定；OTC 不代考、不偽造材料，不保證錄取。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const { apcss, rulecss } = require('./card-page-styles.cjs');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const out = (html.slice(0, start) + intro + "<section class=\"cv-intro\" id=\"commuter-pass\"><h2>入學手續與通學定期券</h2><p>日本通學定期券（通学定期券）是認可學校學生往返住家與學校的優惠車票，不是任意選線的市區通票。JR 東日本規定限住家最近車站至學校最近車站、通學證明所列區間，不可自行延長或拆分。</p><p><strong>路線選擇：</strong>JR 東日本可按乘車距離較短、定期票價較低，或未明顯繞路的路線發售；不能單為打工、補習或購物而選擇額外路段。若另一條線換乘後抵達學校最近車站、步行時間較短，把兩個真實通學方案交教務處確認，依獲認可的路線填寫，不只看是否經過新宿、池袋。</p><p><strong>價格比較：</strong>以同一認可區間查普通單程票與一個月通學定期券。例：假設單程 ¥250、月票 ¥7,500，往返一天 ¥500，15 個通學日打平；實際月份、票價及轉乘公司不同，應查對應鐵路公司。有效票區間內的上下車依購票條款，區間外另付費。</p><p><strong>辦理：</strong>入學後向教務取得通學證明書或符合購票規格的學生證；JR 通學定期券可從開始使用日前 14 日購買。跨鐵路公司的連絡定期券是否可購，須另查發售範圍。<a href=\"https://www.jreast.co.jp/railway/teiki/school.html/\">JR 東日本通學定期券</a>｜<a href=\"https://jreastfaq.jreast.co.jp/faq/show/1008?category_id=16&amp;site_domain=default\">JR 東日本路線規則</a>｜<a href=\"https://www.jreast.co.jp/mobilesuica/use/commute/student/flow.html\">Mobile Suica 辦理方式</a>。</p><p>資料核對：2026 年 12 月 21 日。實際發售路線由校方及鐵路公司確認。</p></section>" + dir2 + html.slice(end)).replace("</head>", css + graybar + apcss + rulecss + "</head>");
  const counts = {}; cards.forEach(c => { counts[c.tab] = (counts[c.tab] || 0) + 1; });
  return heroFacts(out, FACTS, counts);
};
