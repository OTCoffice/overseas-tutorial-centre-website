// 移民資訊總入口：以 content/immigration-info.json 重建正文卡片目錄，並更新 hero 四格（保留 head、導航、hero 及頁尾）
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/immigration-info.json'), 'utf8'));
const file = path.join(__dirname, '..', data.file);
let html = fs.readFileSync(file, 'utf8');
const ms = html.indexOf('<main'), me = html.indexOf('</main>', ms) + 7;
if (ms < 0 || me < 7) throw Error('main not found');
let tail = html.slice(me);
// 舊版篩選腳本（otc-directory）及上次渲染的卡片腳本
tail = tail.replace(/^\s*<script>\s*\(\(\)=>\{let f="全部";[\s\S]*?<\/script>/, '').replace(/^\s*<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script><script src="\/assets\/cd-detail\.js[^"]*" defer><\/script>/, '');
let head = html.slice(0, ms).replace(/<style>\s*\.cd\{max-width:1120px[\s\S]*?<\/style>$/, '');
// 「詳情」彈窗：取專頁的簡介及重點數字（專頁已核對的內容），不重複卡片文案
const HF = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/hero-facts.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
for (const c of data.directory.cards) {
  const href = c.secondary && c.secondary.href;
  if (!href || !href.startsWith('/')) continue;
  const f = path.join(__dirname, '..', href.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(f)) throw Error('missing page ' + href);
  const t = fs.readFileSync(f, 'utf8');
  const d = (t.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const name = ((t.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<span\b[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').trim();
  const facts = HF[href.replace(/\/$/, '')] || HF[href] || [];
  let more = '';
  if (d && !/^Overseas Tutorial Centre Ltd|^海外督導 OTC 中文官網/.test(unesc(d))) more += `<p>${esc(unesc(d))}</p>`;
  if (facts.length) more += `<ul>${facts.map(x => `<li><b>${esc(x.label ?? x.value)}：</b>${esc(x.label ? x.value : x.count)}${x.note ? `（${esc(x.note)}）` : ''}</li>`).join('')}</ul>`;
  if (!more) continue;
  more += `<p><small>來源：OTC 專頁《${esc(name)}》整理${c.primary ? '；官方原文見「官方說明」' : ''}。專頁列有核對日期，申請前以官方最新公布為準。</small></p>`;
  c.more = more;
}
html = head + renderCardDirectory(data.directory) + tail;
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, data.directory.cards.length, 'cards');
