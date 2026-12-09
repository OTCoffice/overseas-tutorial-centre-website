const fs = require('fs'), path = require('path');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content/art-masters-uk-hk.json'), 'utf8'));
// 搜尋、全站目錄、sitemap（單頁定向更新）
const root = path.resolve(__dirname, '..');
const entry = { type: 'Page', title: a.titleZh, url: a.route, desc: a.summaryZh };
for (const f of ['zh/search/index.html', 'search/index.html']) {
  const p = path.join(root, f), h = fs.readFileSync(p, 'utf8');
  const re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/, m = h.match(re);
  if (!m) throw Error('search data missing ' + f);
  const rows = JSON.parse(m[2]), i = rows.findIndex(r => r.url === a.route);
  if (i < 0) rows.unshift(entry); else rows[i] = { ...rows[i], ...entry };
  fs.writeFileSync(p, h.replace(re, (_, s, b, e) => s + JSON.stringify(rows).replace(/</g, '\\u003c') + e));
}
const dir = path.join(root, 'zh/site-directory/index.html'); let dd = fs.readFileSync(dir, 'utf8');
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">藝術碩士</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
