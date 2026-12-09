// 語校聯盟總入口：把國家清單換成卡片目錄（content/language-school-alliance-hub.json），保留 hero、服務說明、費用、流程與政府入口。
// 可重複執行；render-global-language-directory.cjs 生成總入口後會自動呼叫。
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'content/language-school-alliance-hub.json'), 'utf8'));
const file = path.join(root, data.file);
let html = fs.readFileSync(file, 'utf8');

// 找出 <section id="countries"> 的完整範圍（含內層 section）
function sectionRange(s, start) {
  const re = /<section\b|<\/section>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(s))) { depth += m[0] === '</section>' ? -1 : 1; if (!depth) return [start, re.lastIndex]; }
  throw Error('unbalanced section');
}
const dir = '<section id="countries">' + renderCardDirectory(data.directory) + '</section>';
let s = html.indexOf('<section id="countries">');
if (s < 0) throw Error('countries section not found');
const [a, b] = sectionRange(html, s);
html = html.slice(0, a) + dir + html.slice(b);

// 舊國家搜尋腳本、正文內的舊題圖
html = html.replace(/<script>(?:(?!<\/script>)[\s\S])*country-search[\s\S]*?<\/script>/g, '');
html = html.replace(/<figure style="margin:20px 0;max-width:340px"><img src="\/assets\/language-alliance-20260930\.png"[^>]*><\/figure>/, '');

// 頁頭不堆重複框：去掉 hero 下的快捷四格；費用與聯絡不放側欄（費用見正文，聯絡在共用頁腳），目錄改全寬
html = html.replace(/<nav class="band service-review-strip language-alliance-strip"[\s\S]*?<\/nav>/, '');
html = html.replace(/(<div class="layout")(>[\s\S]*?)<aside><h2>免費代辦<\/h2>[\s\S]*?<\/aside>/, '$1 style="display:block"$2');

// 上級頁：服務總台「簽證交流」頁的遊學交流分組
const PARENT = '/zh/services/categories/study/#study-exchange', PNAME = '留學申請';
html = html.replace('上一層：<a href="/zh/">中文首頁</a>', `上一層：<a href="${PARENT}">${PNAME}</a>`)
  .replace('<a class="obb-back" href="/zh/" data-otc-back>', `<a class="obb-back" href="${PARENT}" data-otc-back>`)
  .replace('<a class="page-parent-link" href="/zh/">返回中文首頁</a>', `<a class="page-parent-link" href="${PARENT}">返回${PNAME}</a>`);

const GRAY = fs.readFileSync(path.join(root, 'content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');

const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
try { html = heroFacts(html, hf, counts); } catch (e) { console.warn('hero facts skipped:', e.message); }
fs.writeFileSync(file, html);
console.log('ok', data.route, data.directory.cards.length, 'cards');
