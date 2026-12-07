// 日本語校頁：分區卡片目錄＋精選院校課程卡（ap 格式）＋小卡；node scripts/render-japan-language-directory.cjs
const fs = require('fs'), path = require('path');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const { apcss, apHead, rulecss } = require('../content/card-page-styles.cjs');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content/japan-language-directory.json'), 'utf8'));
const file = path.join(__dirname, '..', data.file);
let html = fs.readFileSync(file, 'utf8');
const ms = html.indexOf('<main'), me = html.indexOf('</main>', ms) + 7;
if (ms < 0 || me < 7) throw Error('main not found');
let tail = html.slice(me).replace(/^\s*<script>\(\(\)=>\{const r=document\.querySelector\('\.cd'\)[\s\S]*?<\/script><script src="\/assets\/cd-detail\.js[^"]*" defer><\/script>/, '');
let head = html.slice(0, ms).replace(/<style>\s*\.cd\{max-width:1120px[\s\S]*?<\/style>$/, '')
  .replace(/<nav class="band service-review-strip">[\s\S]*?<\/nav>/, '');
html = head + apHead(renderCardDirectory(data.directory)) + tail;
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace(/<style id="ap-facts">[\s\S]*?<\/style>|<style id="rule-card">[\s\S]*?<\/style>/g, '');
html = html.replace('</head>', apcss + rulecss + '</head>');
const counts = {};
for (const c of data.directory.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
const hf = data.directory.groups.map(g => ({ count: `${data.directory.cards.filter(c => c.group === g.id).length} 項`, value: g.label, note: g.heroNote, href: '#' + g.anchor }));
html = heroFacts(html, hf, counts);
fs.writeFileSync(file, html);
console.log('ok', data.route, data.directory.cards.length, 'cards');
