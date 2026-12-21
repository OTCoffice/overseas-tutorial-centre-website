const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./japan-summer-research.json');
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["路線總覽", "大學項目", "研究機構", "海外暑研", "費用說明", "申請材料", "時間表", "服務內容", "常見問題"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '日本暑研', subtitle: '40 個暑研項目，逐項列截止、資助、報名費；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 理研、材料、報名費', groupTitle: '日本暑研',
    tabs, tipLabel: '先說清楚', tip: 'OTC 代辦費和學校報名費是兩筆錢：代辦費付給我們，報名費、參加費由你直接付給學校。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + "<section class=\"cv-intro\" id=\"doctoral-exchange\"><h2>醫學博士在讀｜低成本赴日研究</h2><p>已攻讀博士者不一定要另讀自費學位。先找原校國際處、導師及日本接收實驗室，確認能否在原博士學籍下安排研究交流，以及臨床輪轉、病例資料、倫理審查等限制。</p><h3>三種資助渠道</h3><ul><li><strong>JASSO 校際交流：</strong>8 天至一年，符合兩校交流安排、學籍及其他條件者可選拔申請，每月 80,000 日圓。例：三個月合資格交流，津貼合計 240,000 日圓；機票、住宿等仍按實際支出估算，不保證獲資助。</li><li><strong>MEXT 國費研究生：</strong>按國籍、學歷、研究計畫及當年使領館／院校推薦簡章確認；不等於在讀博士自動獲短期研究資助。2027 使領館推薦通常已在 2026 年春季招募，後續年度待官方公告。</li><li><strong>JSPS 標準博後：</strong>取得博士學位（須核對專業博士的學位資格）後可與接收研究者合作申請，資助期 12–24 個月。JSPS 短期 PE 及 PA 有特定國籍、居住或研究地限制，並非所有在中國就讀者均合資格。</li></ul><p>醫學研究交流不等於可在日本診治病人。選定研究方向後，要核對有無接收導師、英日語要求、研究資助、在留手續及原校准假。研究費、患者接觸或臨床資格另向院校確認。</p><p><small>核對 2026-12-21 ｜ <a href=\"https://www.jasso.go.jp/en/ryugaku/scholarship_j/ukeire.html\">JASSO 交流獎學金</a> · <a href=\"https://www.studyinjapan.go.jp/en/smap-stopj-applications-research.html\">MEXT 研究生</a> · <a href=\"https://www.jsps.go.jp/english/e-fellow/index.html\">JSPS 各項目</a> · <a href=\"https://www.jsps.go.jp/english/e-fellow/e-ippan/\">JSPS 標準博後</a></small></p></section>" + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + "</head>");
};
