// 低齡留學：中小學學校資料庫（2026-12-09）
// 資料：content/young-learners-db.json（一校一筆，欄位見 PROPS）；視圖：VIEWS（篩選＋分組＋排序），前端切換，不重複卡片。
const a = require('./young-learners.json');
const db = require('./young-learners-db.json');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const PROPS = [
  ['zh', '中文校名', '文字', '國王學院'], ['en', '英文校名', '文字', 'King’s College'], ['country', '國家', '單選', '英國／紐西蘭／加拿大…'],
  ['city', '城市', '文字', '奧克蘭 Auckland'], ['area', '地區', '文字', '英格蘭東南部'], ['type', '類別', '單選', '私校／公校／整合校'],
  ['alliance', '所屬聯盟', '單選', '私校聯盟／公校聯盟'], ['band', '價格檔', '單選', '貴校／平校'], ['fee', '年學費', '金額', 'NZ$77,500／年'],
  ['feeGBP', '折合英鎊', '數字', '排序用，約數'], ['feeNote', '學費說明', '文字', '年份、是否含寄宿、來源'], ['grades', '年級', '文字', 'Year 9–13'],
  ['stage', '學段', '多選', '小學／初中／高中'], ['board', '住宿', '多選', '寄宿／走讀／寄宿家庭'], ['gender', '男女校', '單選', '男校／女校／混校'],
  ['curr', '課程', '多選', 'A-Level／IB／NCEA／AP'], ['faith', '宗教背景', '單選', '天主教／聖公會…'], ['cat', '原分類', '單選', '寄宿學校／公立學院…'],
  ['highlight', '特色', '文字', '一句話介紹'], ['url', '官網', '連結', '官方說明'], ['checked', '核對日期', '日期', '2026-12-09']
];
const ORDER = { country: ['英國', '美國', '澳洲', '紐西蘭', '加拿大', '新加坡', '芬蘭'], area: ['倫敦', '英格蘭東南部', '英格蘭西南部', '英格蘭東部', '英格蘭中部', '英格蘭北部', '蘇格蘭', '威爾士', '新英格蘭', '中大西洋', '南部', '中西部', '西部', '新州', '維州', '昆州', '西澳', '南澳', '首都領地', '塔州', '北領地'], type: ['私校', '整合校', '公校'], band: ['貴校', '平校'],
  gender: ['男校', '女校'], cat: ['小學預備', '走讀中學', '寄宿學校', '高中國際', '公立寄宿'] };
const VIEWS = [
  ['全部學校', `全部 ${db.records.length} 所，按國家分組`, '', 'country'],
  ['私校聯盟', '所有私校，按國家分組', 'type=私校', 'country'],
  ['公校聯盟', '公立及教會整合學校，按國家分組', 'type=公校|整合校', 'country'],
  ['貴校', '年學費約 £25,000 以上，按國家分組', 'band=貴校', 'country'],
  ['平校', '年學費約 £25,000 以下，按國家分組', 'band=平校', 'country'],
  ['寄宿學校', '校內有宿舍，按國家分組', 'board:寄宿', 'country'],
  ['IB課程', '提供 IB 國際文憑', 'curr~IB', 'country'],
  ['A-Level', 'A-Level 或劍橋國際課程', 'curr~A-Level|劍橋', 'country'],
  ['男女校', '男校、女校分開看', 'gender=男校|女校', 'gender'],
  ['教會學校', '按宗教背景分組', 'faith~.', 'faith'],
  ['英國地區', '英國學校按地區分組', 'country=英國', 'area'],
  ['美國地區', '美國寄宿高中按地區分組', 'country=美國&type=私校', 'area'],
  ['澳洲各州', '澳洲學校按州分組', 'country=澳洲', 'area'],
  ['英國私校', '英國私校按學校類型分組', 'country=英國&type=私校', 'cat'],
  ['紐國中學', '紐西蘭按公校、整合、私校分組', 'country=紐西蘭', 'type'],
  ['按學費', '已核對學費的學校，由高到低', 'fee~.', 'band']
];
const recs = db.records;
const test = (r, q) => !q || q.split('&').every(c => {
  const m = c.match(/^(\w+)([=~:])(.+)$/); const v = r[m[1]]; const opts = m[3].split('|');
  if (m[2] === '=') return opts.includes(v);
  if (m[2] === ':') return opts.some(o => (Array.isArray(v) ? v : [v]).includes(o));
  const arr = Array.isArray(v) ? v : [v || ''];
  return opts.some(o => o === '.' ? arr.some(x => x) : arr.some(x => String(x).includes(o)));
});
const count = q => recs.filter(r => test(r, q)).length;

const TYPECLS = { '私校': 'pri', '公校': 'pub', '整合校': 'int' };
function card(r) {
  const tags = [r.gender, r.board.includes('寄宿') ? '可寄宿' : r.board[0], r.curr.slice(0, 2).join('・')].filter(Boolean);
  const loc = [r.cc, r.city + (r.cityEn ? ' ' + r.cityEn : '')].join(' · ');
  const feeHtml = r.fee ? `<dd class="yl-fee">${esc(r.fee)}</dd>` : `<dd class="yl-na">見詳情</dd>`;
  const rows = [['年級', r.grades || r.stage.join('・')], ['學段', r.stage.join('・')]].filter((x, i) => i === 0 || r.grades);
  const more = `<p class="cd-source">來源：${r.url && r.url.startsWith('http') ? esc(new URL(r.url).hostname) : 'OTC 專頁'}｜核對：${esc(r.checked)}</p>` +
    `<p>${esc(r.zh)}（${esc(r.en)}），${esc(r.country)}${esc(r.area && r.area !== r.city ? '・' + r.area : '')}・${esc(r.city)}。${esc(r.type)}，${esc(r.gender)}。</p>` +
    `<p>學費：${esc(r.fee || '未列金額')}。${esc(r.feeNote)}。價格檔：${esc(r.band)}。</p>` +
    `<p>年級：${esc(r.grades || '以學校為準')}；學段：${esc(r.stage.join('、'))}；住宿：${esc(r.board.join('、'))}；課程：${esc(r.curr.join('、'))}${r.faith ? '；宗教背景：' + esc(r.faith) : ''}。</p>` +
    (r.highlight ? `<p>${esc(r.highlight)}</p>` : '');
  const ds = { country: r.country, type: r.type, band: r.band, board: r.board.join(' '), curr: r.curr.join(' '), gender: r.gender, faith: r.faith, cat: r.cat, area: r.area, fee: r.feeGBP || '' };
  return `<article class="cd-card yl-c yl-${TYPECLS[r.type]}" id="${esc(r.id)}" ${Object.entries(ds).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}>` +
    `<div class="yl-top"><span class="yl-loc">${esc(loc)}</span><span class="yl-type">${esc(r.type)}</span></div>` +
    `<h3 class="yl-zh">${esc(r.zh)}</h3><p class="yl-en">${esc(r.en)}</p>` +
    `<div class="yl-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` +
    `<div class="yl-g"><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}<dt>年學費</dt>${feeHtml}<dt>價格檔</dt><dd class="yl-band yl-${r.band === '貴校' ? 'hi' : 'lo'}">${esc(r.band)}</dd>${r.faith ? `<dt>宗教</dt><dd>${esc(r.faith)}</dd>` : ''}</dl></div>` +
    (r.highlight ? `<p class="yl-hl">${esc(r.highlight)}</p>` : '') +
    `<div class="cd-btns">${r.url ? `<a class="cd-p" href="${esc(r.url)}"${r.url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${r.url.includes('cricos.') ? 'CRICOS' : r.url.startsWith('http') ? '官方說明' : '查看專頁'}</a>` : ''}</div>` +
    `<template class="cd-more">${more}</template></article>`;
}
// server-side default view: 全部學校 by country
function grouped() {
  return ORDER.country.map(c => {
    const list = recs.filter(r => r.country === c); if (!list.length) return '';
    return `<section class="yl-sec" data-g="${esc(c)}"><div class="yl-sh"><h3>${esc(c)}</h3><span class="yl-sd"></span><span class="yl-sn">${list.length} 所</span></div><div class="yl-grid">${list.map(card).join('')}</div></section>`;
  }).join('');
}
const CSS = `<style id="yl-css">
html:root body:is(body,#otc-compact-layout) .yl{max-width:1180px;margin:0 auto;padding:18px 16px 8px}
html:root body:is(body,#otc-compact-layout) .yl h2{font-size:18px!important;margin:0 0 4px!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .yl .yl-intro{font-size:12.5px;color:#5b6472;margin:0 0 12px;line-height:1.7}
.yl .yl-views{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.yl .yl-views .cd-tab{font:inherit;font-size:12px;padding:5px 11px;border:1px solid #d9d2bf;background:#fbf9f4;color:#1b263d;border-radius:999px;cursor:pointer;white-space:nowrap}
.yl .yl-views .cd-tab b{font-weight:400;color:#8a7a52;margin-left:4px;font-size:11px}
.yl .yl-views .cd-tab[aria-pressed=true]{background:#1b263d;border-color:#1b263d;color:#fff}
.yl .yl-views .cd-tab[aria-pressed=true] b{color:#e8d9a8}
.yl .yl-tool{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 6px;font-size:12px;color:#5b6472}
.yl .yl-tool input{width:220px;max-width:100%;height:30px;padding:4px 8px;font-size:12px;border:1px solid #cfd5dd;border-radius:5px}
@media(max-width:600px){.yl .yl-tool input:focus{font-size:16px}}
.yl .yl-vdesc{color:#74333a;font-weight:600}
.yl .yl-sec{margin:18px 0 4px}
.yl .yl-sh{display:flex;align-items:baseline;gap:8px;position:relative;padding-bottom:7px;margin-bottom:10px}
.yl .yl-sh:after{content:"";position:absolute;left:0;bottom:0;width:36px;height:1px;background:#ae9340}
html:root body:is(body,#otc-compact-layout) .yl .yl-sh h3{font-size:14px!important;margin:0!important;color:#1b263d;font-weight:700}
.yl .yl-sd{font-size:12px;color:#7a8290}.yl .yl-sn{margin-left:auto;font-size:11.5px;color:#8a7a52}
.yl .yl-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
@media(max-width:1000px){.yl .yl-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:760px){.yl .yl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.yl .yl-grid{grid-template-columns:1fr}}
.yl .yl-c{display:flex;flex-direction:column;background:#fff;border:1px solid #e3e0d6;border-top:2px solid #74333a;border-radius:6px;padding:10px 11px 10px;min-width:0}
.yl .yl-c.yl-pub{border-top-color:#1e6b6b}.yl .yl-c.yl-int{border-top-color:#ae9340}
.yl .yl-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px}
.yl .yl-loc{font-size:10.5px;color:#7a8290;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yl .yl-type{flex:none;font-size:10.5px;font-weight:600;color:#fff;background:#74333a;border-radius:3px;padding:1px 6px}
.yl .yl-pub .yl-type{background:#1e6b6b}.yl .yl-int .yl-type{background:#ae9340}
html:root body:is(body,#otc-compact-layout) .yl .yl-zh{font-size:13.5px!important;line-height:1.35!important;margin:0!important;color:#1b263d;font-weight:700}
.yl .yl-en{font-family:Georgia,serif;font-size:11px;color:#74333a;margin:1px 0 6px;line-height:1.35}
.yl .yl-tags{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:7px}
.yl .yl-tags span{font-size:10.5px;background:#f3efe4;color:#5a4d2e;border-radius:3px;padding:1px 6px}
.yl .yl-g{background:#fbf9f4;border:1px solid #ece5d3;border-radius:5px;padding:6px 8px;margin-bottom:7px}
.yl .yl-g dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:11.5px;line-height:1.5}
.yl .yl-g dt{color:#8a8f99}.yl .yl-g dd{margin:0;color:#1b263d;text-align:right}
.yl .yl-g .yl-fee{color:#74333a;font-weight:700}.yl .yl-g .yl-na{color:#9aa0a8}
.yl .yl-g .yl-band{font-weight:700}.yl .yl-g .yl-hi{color:#74333a}.yl .yl-g .yl-lo{color:#2f6b4f}
.yl .yl-hl{font-size:11.5px;color:#5b6472;line-height:1.6;margin:0 0 8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.yl .yl-empty{display:none;font-size:13px;color:#7a8290;padding:20px 0}
.yl details.yl-props{margin:22px 0 6px;border:1px solid #e3e0d6;border-radius:6px;background:#fbf9f4;padding:8px 12px;font-size:12px}
.yl details.yl-props summary{cursor:pointer;font-weight:700;color:#1b263d}
.yl .yl-pt{width:100%;border-collapse:collapse;margin-top:8px}.yl .yl-pt td,.yl .yl-pt th{border-bottom:1px solid #ece5d3;padding:4px 6px;text-align:left;font-size:11.5px}
.yl .yl-pt th{color:#8a7a52;font-weight:600}
</style>`;
const GRAYBAR = `<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>`;
const JS = `<script>(()=>{const V=${JSON.stringify(VIEWS)},O=${JSON.stringify(ORDER)};
const root=document.getElementById('directory');if(!root)return;const board=root.querySelector('.yl-board'),cards=[...root.querySelectorAll('.yl-c')],q=root.querySelector('.yl-q'),cnt=root.querySelector('.yl-cnt'),vd=root.querySelector('.yl-vdesc'),empty=root.querySelector('.yl-empty');
const val=(c,k)=>k==='board'||k==='curr'?c.dataset[k].split(' '):[c.dataset[k]||''];
const test=(c,s)=>!s||s.split('&').every(x=>{const m=x.match(/^(\\w+)([=~:])(.+)$/),o=m[3].split('|'),v=val(c,m[1]);return m[2]==='='?o.includes(v[0]):m[2]===':'?o.some(p=>v.includes(p)):o.some(p=>p==='.'?v.some(Boolean):v.some(y=>y.includes(p)))});
let cur=V[0];
function draw(){const term=(q.value||'').trim().toLowerCase();const list=cards.filter(c=>test(c,cur[2])&&(!term||c.textContent.toLowerCase().includes(term)));
const k=cur[3];if(cur[0]==='按學費')list.sort((a,b)=>(+b.dataset.fee||0)-(+a.dataset.fee||0));
const keys=[...new Set(list.map(c=>c.dataset[k]))].sort((a,b)=>{const o=O[k]||[];return (o.indexOf(a)<0?99:o.indexOf(a))-(o.indexOf(b)<0?99:o.indexOf(b))||a.localeCompare(b)});
cards.forEach(c=>c.remove());board.innerHTML='';
keys.forEach(g=>{const m=list.filter(c=>c.dataset[k]===g);const sec=document.createElement('section');sec.className='yl-sec';
const sub=[...new Set(m.map(c=>c.dataset.country))];const ty=['私校','整合校','公校'].map(t=>[t,m.filter(c=>c.dataset.type===t).length]).filter(x=>x[1]).map(x=>x[0]+' '+x[1]).join('・');
sec.innerHTML='<div class="yl-sh"><h3></h3><span class="yl-sd"></span><span class="yl-sn">'+m.length+' 所</span></div><div class="yl-grid"></div>';
sec.querySelector('h3').textContent=g||'其他';sec.querySelector('.yl-sd').textContent=k==='country'||k==='area'?ty:sub.join('・');
const grid=sec.querySelector('.yl-grid');m.forEach(c=>grid.appendChild(c));board.appendChild(sec)});
cnt.textContent='共 '+list.length+' 所';vd.textContent=cur[1];empty.style.display=list.length?'none':'block'}
root.querySelectorAll('.cd-tab').forEach(b=>b.addEventListener('click',()=>{cur=V.find(v=>v[0]===b.dataset.tab);root.querySelectorAll('.cd-tab').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();history.replaceState(null,'','#'+encodeURIComponent(cur[0]))}));
q.addEventListener('input',draw);
const go=s=>{const h=decodeURIComponent(location.hash.slice(1));const hb=[...root.querySelectorAll('.cd-tab')].find(b=>b.dataset.tab===h);if(hb){hb.click();if(s)root.scrollIntoView({behavior:'smooth',block:'start'})}};if(!location.hash)draw();go(0);addEventListener('hashchange',()=>go(1));})();</script>`;

module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const views = VIEWS.map((v, i) => `<button type="button" class="cd-tab" data-tab="${esc(v[0])}" aria-pressed="${i === 0}">${esc(v[0])}<b>${count(v[2])}</b></button>`).join('');
  const props = `<details class="yl-props" id="fields"><summary>資料欄位（${PROPS.length} 個）</summary><table class="yl-pt"><thead><tr><th>欄位</th><th>類型</th><th>例子</th></tr></thead><tbody>${PROPS.map(p => `<tr><td>${esc(p[1])}</td><td>${esc(p[2])}</td><td>${esc(p[3])}</td></tr>`).join('')}</tbody></table><p class="yl-intro">匯率只作排序（NZ$1≈£${db.rates['NZ$']}、CA$1≈£${db.rates['CA$']}）；貴校／平校以年學費約 £25,000 為界，未列金額的學校按同類學校區間歸檔。</p></details>`;
  const dir = `<section class="cd yl" id="directory"><h2>學校資料庫</h2><p class="yl-intro">${esc(a.intro)}</p>` +
    `<div class="yl-views" role="toolbar" aria-label="視圖">${views}</div>` +
    `<div class="yl-tool"><input class="yl-q" type="search" placeholder="搜尋 校名、城市、IB" aria-label="搜尋學校"><span class="yl-cnt">共 ${recs.length} 所</span><span class="yl-vdesc">${esc(VIEWS[0][1])}</span></div>` +
    `<div class="yl-board">${grouped()}</div><p class="yl-empty">沒有符合的學校，換個關鍵詞或視圖。</p>${props}</section>`;
  html = html.slice(0, start) + dir + html.slice(end);
  if (!html.includes('cd-detail.js')) html = html.replace('</body>', '<script src="/assets/cd-detail.js?v=20261130b" defer></script></body>');
  return html.replace('</head>', CSS + GRAYBAR + '</head>').replace('</body>', JS + '</body>');
};
