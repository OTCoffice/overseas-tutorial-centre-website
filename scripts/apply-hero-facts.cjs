// 按 content/hero-facts.json 把服務頁 hero 四格改為重點數字（可重複執行；頁面重建後要再跑）
const fs = require('fs'), path = require('path');
const { heroFacts } = require('../content/hero-facts.cjs');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/hero-facts.json'), 'utf8'));
const only = process.argv.slice(2);
for (const [route, facts] of Object.entries(map)) {
  if (only.length && !only.some(o => route.includes(o))) continue;
  const file = path.join(__dirname, '..', route.replace(/^\//, ''), 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const counts = {};
  for (const m of html.matchAll(/<article class="cd-card[^"]*"[^>]*data-tab="([^"]+)"/g)) counts[m[1]] = (counts[m[1]] || 0) + 1;
  for (const f of facts) if (f.tab && !counts[f.tab]) throw Error(`${route}: tab ${f.tab} not found`);
  fs.writeFileSync(file, heroFacts(html, facts, counts));
  console.log('ok', route);
}
