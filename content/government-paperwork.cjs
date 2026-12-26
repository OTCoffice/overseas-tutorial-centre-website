const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./government-paperwork.json');
const W = '/zh/services/government-paperwork/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / ', '<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="/zh/services/categories/publishing/">翻譯出版</a> / ');
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/categories/publishing/">');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['英國辦事', '港澳辦事', '台灣辦事', '大陸辦事', '北美辦事', '澳紐辦事', '亞洲辦事', '歐洲辦事', '其他地區', '學歷文件'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '政務代辦', subtitle: '代辦費評估報價；卡上另列官方規費。按地區篩選，或搜尋國家名。',
    searchPlaceholder: '搜尋 新加坡、駕照、海牙', groupTitle: '政務代辦',
    tabs, tipLabel: '先說清楚', tip: 'OTC 是私人機構，不是政府部門。官方規費另付，發證由官方決定；須本人登入、驗證或到場的步驟由本人完成。',
    groups: [
      { id: 'uk', label: '英國', desc: '入職良民證、駕照、國民保險', anchor: 'gp-uk' },
      { id: 'hk', label: '香港', desc: '出生證、改名、單身證明', anchor: 'gp-hk' },
      { id: 'mo', label: '澳門', desc: '刑事紀錄證明書', anchor: 'gp-mo' },
      { id: 'tw', label: '台灣', desc: '良民證、戶謄、外交驗證', anchor: 'gp-tw' },
      { id: 'cn', label: '大陸', desc: '護照、公證、附加證明、學信', anchor: 'gp-cn' },
      { id: 'us', label: '美國', desc: '無犯罪、海牙、社安號碼、駕照', anchor: 'gp-us' },
      { id: 'ca', label: '加拿大', desc: '無犯罪、海牙、社保號碼、駕照', anchor: 'gp-ca' },
      { id: 'au', label: '澳洲', desc: '無犯罪、海牙、稅號、駕照', anchor: 'gp-au' },
      { id: 'nz', label: '紐西蘭', desc: '無犯罪、海牙、稅號、駕照', anchor: 'gp-nz' },
      { id: 'sg', label: '新加坡', desc: '良民證、海牙、出生證、駕照', anchor: 'gp-sg' },
      { id: 'as', label: '亞洲各國', desc: '日韓、馬泰越菲、印度', anchor: 'gp-as' },
      { id: 'ie', label: '愛爾蘭', desc: '無犯罪、海牙、個人號碼、駕照', anchor: 'gp-ie' },
      { id: 'we', label: '西歐', desc: '德法荷比、瑞士、奧地利', anchor: 'gp-we' },
      { id: 'se', label: '南歐', desc: '西班牙、意大利、葡萄牙', anchor: 'gp-se' },
      { id: 'ne', label: '北歐', desc: '瑞典、丹麥、芬蘭、挪威', anchor: 'gp-ne' },
      { id: 'ce', label: '中歐', desc: '波蘭、捷克', anchor: 'gp-ce' },
      { id: 'me', label: '中東', desc: '阿聯酋、卡達、土耳其', anchor: 'gp-me' },
      { id: 'af', label: '非洲', desc: '南非、埃及', anchor: 'gp-af' },
      { id: 'la', label: '拉美', desc: '巴西、智利、墨西哥', anchor: 'gp-la' },
      { id: 'ww', label: '全球通用', desc: '海牙締約國、其他國家', anchor: 'gp-ww' },
      { id: 'doc', label: '學歷文件', desc: '補發、學歷評估', anchor: 'gp-doc' }
    ],
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  html = html.replace('<p>海外督導 OTC｜海圖規劃・留學諮詢</p>', '');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先選項目</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const pay = '<style id="cd-pay">html body .cd .cd-btns a.cd-s[href*="buy.stripe.com"],html body .cd .cd-btns a.cd-s[href*="buy.stripe.com"]:visited{background:#b5272d!important;color:#fff!important;font-weight:700}html body .cd .cd-btns a.cd-s[href*="buy.stripe.com"]:hover{background:#74333a!important;color:#fff!important}</style>';
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + dir2 + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + pay + "</head>");
};
