const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-407-training.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/visa/#visa-applications">簽證居留</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/visa/#visa-applications">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['在校生', '在職者', '考註冊', '想做護工', '擔保方'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '分人群看', subtitle: '按身份點頁籤，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 護工、提名、英文', groupTitle: '分人群看',
    tabs, tipLabel: '先說清楚', tip: '407 不直接給永居；不包僱主、不包簽證，收擔保費的項目先別付款。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');

  const F = (n, t, k, x) => `<li><i>${n}</i><b>${t}</b><strong>${k}</strong><span>${x}</span></li>`;
  const flow = `<section class="v407" id="flow"><style>html body .v407{max-width:1120px;margin:0 auto;padding:4px 20px}html body .v407 h2{font-size:18px;margin:14px 0 8px}html body .v407 ol{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;list-style:none;padding:0;margin:0}html body .v407 li{border:1px solid #e4dcc8;background:#fbf9f4;border-radius:6px;padding:10px;font-size:12px;line-height:1.6;display:flex;flex-direction:column;gap:3px}html body .v407 li i{align-self:flex-start;background:#1b263d;color:#fff;font-style:normal;font-size:11px;padding:0 6px;border-bottom:2px solid #ae9340}html body .v407 li strong{color:#74333a;font-size:14px}@media(max-width:900px){html body .v407 ol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){html body .v407 ol{grid-template-columns:1fr}}</style>
<h2>辦理流程</h2><ol>${F('01','擔保資格','機構先獲批','臨時活動擔保人資格；聯邦政府機構另有規定。')}${F('02','培訓提名','逐人提名','附培訓計劃，獲批後才能遞簽。')}${F('03','境外遞簽','人在澳洲境外','功能性英文、健康、品行、足額健康保險。')}${F('04','下簽入境','最長兩年','按培訓計劃受訓，變動要申報。')}</ol>
<h2>官方費用</h2><ol>${F('01','簽證費','535 澳元','主申請人；成年家屬同額，18 歲以下 135 澳元。')}${F('02','擔保資格','420 澳元','由擔保方支付。')}${F('03','培訓提名','170 澳元','由擔保方支付。')}${F('04','另備','保險與體檢','翻譯公證、語言考試、機票和生活費另計。')}</ol><p style="font-size:12px;margin:8px 0 0">代辦費：評估報價，開始前書面列明內容和時間。簽證由內政部審批。</p></section>`;
  const plan = `<section class="v407 care" id="care-plan"><style>html body .v407 .care-sub{font-size:14px;margin:14px 0 6px;color:#1b263d}html body .v407 .care-note{font-size:12px;line-height:1.7;margin:6px 0}html body .v407 .care-wrap{overflow-x:auto}html body .v407 table{width:100%;min-width:520px;border-collapse:collapse;font-size:12px;background:#fff}html body .v407 th,html body .v407 td{border:1px solid #e4dcc8;padding:5px 8px;text-align:right}html body .v407 th:first-child,html body .v407 td:first-child{text-align:left}html body .v407 thead th{background:#1b263d;color:#f3e6c3}html body .v407 tfoot td{background:#f9f1dc;font-weight:700;color:#74333a}html body .v407 .care-ask{display:inline-block;background:#1b263d;color:#fff;border-radius:4px;padding:6px 14px;font-size:12px;text-decoration:none}</style>
<h2>護理規劃</h2><p class="care-note">適合：國內專科護理、康養、健康管理類在讀或畢業生，想去澳洲做養老護理，雅思 5 分上下。走學生簽證讀《個人支持三級證書》（CHC33021），不走 407。</p>
<ol>${F('01','補英語','雅思 5 起步','直接申學生簽證要 6.0；5.5 配 10 週、5.0 配 20 週語言班。越高花錢越少。')}${F('02','選課程','TAFE 半年','公立半年制 6,300 澳元；部分私立一年制約 9,000 至 14,000 澳元。查清國際生課程代碼。')}${F('03','讀加實習','至少 120 小時','學期中每兩週最多打工 48 小時，收入不能當簽證資金。')}${F('04','找擔保','持協議僱主','養老行業勞工協議或地區協議；不保證有僱主。')}</ol>
<h3 class="care-sub">費用清單（澳元，單身一人，公立半年制）</h3><div class="care-wrap"><table><thead><tr><th>項目</th><th>雅思 6.0</th><th>雅思 5.5</th><th>雅思 5.0</th></tr></thead><tbody>
<tr><td>在澳時間（約）</td><td>6 個月</td><td>8 至 9 個月</td><td>11 個月</td></tr>
<tr><td>語言班學費</td><td>0</td><td>3,710</td><td>6,800</td></tr>
<tr><td>三級證書學費</td><td>6,300</td><td>6,300</td><td>6,300</td></tr>
<tr><td>學生簽證費</td><td>2,500</td><td>2,500</td><td>2,500</td></tr>
<tr><td>學生健康保險（估）</td><td>400</td><td>600</td><td>750</td></tr>
<tr><td>生活費（簽證標準按時長折算）</td><td>14,900</td><td>20,600</td><td>27,200</td></tr>
<tr><td>往返機票（估）</td><td>1,500</td><td>1,500</td><td>1,500</td></tr>
<tr><td>考試、體檢、公證、教材、實習服（估）</td><td>1,000</td><td>1,000</td><td>1,000</td></tr>
</tbody><tfoot><tr><td>合計（澳元）</td><td>26,600</td><td>36,210</td><td>46,050</td></tr><tr><td>約合人民幣</td><td>12.2 萬</td><td>16.7 萬</td><td>21.2 萬</td></tr></tfoot></table></div>
<p class="care-note">按 1 澳元約 4.6 元人民幣估算，匯率會變。學費取昆士蘭 TAFE 2027 年價目，材料費及報名費另計。生活費按每 12 個月 29,710 澳元折算。OTC 代辦費評估報價，開始前書面列明。</p>
<h3 class="care-sub">讀完之後</h3><ol>${F('01','畢業工簽','一般沒有','三級證書通常不能申請 485 畢業工作簽證。')}${F('02','僱主擔保','雅思 5.0','勞工協議：聽說 5.0、讀寫 4.5；澳洲證書免技能評估。擔保費由僱主付。')}${F('03','永久居留','滿 2 年全職','186 協議類別另要雅思 5.5；不是必然拿到。')}${F('04','沒找到僱主','按期回國','出發前把這個結果和費用一起想清楚。')}</ol>
<h3 class="care-sub">動身前核對</h3><p class="care-note">① 專科讀完再讀三級證書屬於降級就讀，簽證的真實學生審查要講得出理由（從健康管理轉一線護理的職業規劃）。② 語言班選能直接升讀的雅思備考或學術英語班，普通英語班不一定能直升。③ 報「全包價」的項目，要書面分列學費、簽證費、保險、生活費是否包含，寫明退款條件；「保就業」「保拿回成本」不要信。④ 成績單、在讀或畢業證明、雅思、護照、護理實習經歷先備齊。</p>
<p class="care-note">官方來源（核對 2027-01-02）：<a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500">學生簽證 ↗</a>｜<a href="https://tafeqld.edu.au/international/courses/international-pricelist">昆士蘭 TAFE 國際生價目 ↗</a>｜<a href="https://www.health.gov.au/sites/default/files/2023-08/aged-care-industry-labour-agreement-webinar-slides.pdf">養老行業勞工協議說明 ↗</a></p>
<p><a class="care-ask" href="mailto:office@overseasuk.com?subject=%E8%AD%B7%E7%90%86%E8%A6%8F%E5%8A%83%E8%AB%AE%E8%A9%A2">立即諮詢</a></p></section>`;
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p><p><a href="#care-plan">護理專科學生看這裡：學生簽證路線和費用清單 ↓</a></p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + plan + flow + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
