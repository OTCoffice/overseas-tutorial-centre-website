// 互惠生頁：以 content/au-pair-directory.json 重建正文卡片目錄（按地區分區），hero 色塊與分區一一對應（保留 head、導航、hero 及頁尾）
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/au-pair-directory.json'), 'utf8'));
const file = path.join(__dirname, '..', data.file);
let html = fs.readFileSync(file, 'utf8');
const ms = html.indexOf('<main'), me = html.indexOf('</main>', ms) + 7;
if (ms < 0 || me < 7) throw Error('main not found');
let tail = html.slice(me).replace(/^\s*<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script><script src="\/assets\/cd-detail\.js[^"]*" defer><\/script>/, '');
let head = html.slice(0, ms).replace(/<style>\s*\.cd\{max-width:1120px[\s\S]*?<\/style>$/, '')
  .replace(/<nav class="band service-review-strip">[\s\S]*?<\/nav>/, '');
html = head + renderCardDirectory(data.directory) + tail;
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, data.directory.cards.length, 'cards');
