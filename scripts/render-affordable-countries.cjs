// 平價留學總頁＋各國專區：node scripts/render-affordable-countries.cjs（可重複執行；資料在 content/affordable-countries/）
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..'), run = (...a) => execFileSync(process.execPath, a, { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
const { countries, page } = require('../content/affordable-countries/index.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const hub = require('../content/affordable-study-abroad.cjs'), hubData = require('../content/affordable-study-abroad.json');
const file = r => path.join(root, r, 'index.html'), write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
run('scripts/render-affordable-study.cjs');
hub(); write(file(hubData.path), heroFacts(fs.readFileSync(file(hubData.path), 'utf8'), hub.facts, {}));
const rows = [];
for (const c of countries) {
  const { html, a } = page(c);
  if (!fs.existsSync(path.join(root, a.shareImageZh))) throw Error('Missing cover ' + a.shareImageZh);
  write(file(c.path), html);
  rows.push({ type: 'Page', title: a.titleZh, url: c.path, desc: a.summaryZh });
}
const sf = file('zh/search'), sh = fs.readFileSync(sf, 'utf8'), re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/, m = sh.match(re);
const data = JSON.parse(m[2]);
for (const r of rows) { const i = data.findIndex(x => x.url === r.url); if (i < 0) data.push(r); else data[i] = { ...data[i], ...r }; }
fs.writeFileSync(sf, sh.replace(re, (_, s, b, e) => s + JSON.stringify(data).replace(/</g, '\\u003c') + e));
const mf = path.join(root, 'sitemap.xml'); let map = fs.readFileSync(mf, 'utf8');
for (const r of rows) if (!map.includes('com' + r.url + '</loc>')) map = map.replace('</urlset>', `  <url><loc>https://overseasuk.com${r.url}</loc></url>\n</urlset>`);
fs.writeFileSync(mf, map);
const df = file('zh/site-directory'); let d = fs.readFileSync(df, 'utf8');
const mark = '<ul class="directory-list">';
for (const c of countries) if (!d.includes(`href="${c.path}"`)) d = d.replace(mark, mark + `<li data-directory-row><a href="${c.path}">${c.zh}平價留學</a><small>中文內容</small></li>`);
fs.writeFileSync(df, d);
run('scripts/apply-page-hero.cjs', 'affordable-study-abroad');
console.log(countries.length + ' countries', countries.reduce((n, c) => n + c.schools.length, 0) + ' schools');
