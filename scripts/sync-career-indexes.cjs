// Keep the live directory, both search data sets and sitemap in sync without rebuilding the site.
const fs = require('node:fs');
const path = require('node:path');
const { parents, learning, careers, jobs, countries, careerRows, learningRows, regions } = require('../content/career-navigation.cjs');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, html) => fs.writeFileSync(path.join(root, file), html);
const topics = [
  [learning, '課程教學', '學科輔導、語言考試與資格課程。'],
  [careers, '求職與實習', '求職實習資訊按需求分類，包含海外求職、海外實習、求職輔導與職業資格。'],
  [jobs, '海外求職', '按國家及地區找工作，查看招聘網站、工作權、履歷與面試資訊。'],
  [careers + '#internships', '海外實習', '查找實習項目、申請條件與實習機會。'],
  [careers + '#coaching', '求職輔導', '準備英文履歷、求職信及面試。'],
  [careers + '#qualifications', '職業資格', '查看專業資格、認證與資歷認可。'],
];
const sections = new Map(topics.slice(1).map(([url, label]) => [url, label]));
const labels = new Map(careerRows.flatMap(([, , rows]) => rows.map(([name, url]) => [url, name])));
for (const country of countries) {
  for (const [label, url] of country.links) {
    if (parents[url] === jobs) labels.set(url, label.startsWith(country.name) ? label : country.name + '｜' + label);
  }
}
const members = [];
for (const [url, parent] of Object.entries(parents)) {
  if (!sections.has(parent) || sections.has(url)) continue;
  const html = read(url + 'index.html');
  const title = labels.get(url) || html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '').trim();
  if (!title) throw new Error('Missing directory title: ' + url);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || sections.get(parent);
  members.push({ url, title, desc, parent });
}
const row = (url, label, group) =>
  `<li data-directory-row><a href="${url}">${label}</a><small>${group}</small></li>`;
const file = 'zh/site-directory/index.html';
let dir = read(file);
const moved = new Set([...Object.keys(parents), ...sections.keys()]);
const destinations = countries.map(({ id, name, region, links }) => [
  jobs + '#' + id, name + '求職', regions[region] + ' · 在' + name + '找工作 · ' + links.map(([label]) => label).slice(0, 4).join('、')
]);
// Existing services insert rows in the first list. Leave the learning list first.
dir = dir.replace('<p><a href="/zh/services/german-course/">德語課程｜AI 語音練習</a></p>', '');
dir = dir.replace(/<li data-directory-row\b[^>]*><a href="([^"]+)"[^>]*>[\s\S]*?<\/li>/g,
  (html, url) => moved.has(url) ? '' : html.replace('<small>課程求職</small>', '<small>課程教學</small>'));
if (!dir.includes('href="#careers"')) dir = dir.replace('<a href="#tools">', '<a href="#careers">求職與實習</a><a href="#tools">');
if (!dir.includes('id="careers"')) dir = dir.replace('<section id="tools">', '<section id="careers"><h2>求職與實習</h2><ul class="directory-list"></ul></section><section id="tools">');
const insert = (id, rows) => {
  const start = new RegExp('(<section id="' + id + '"><h2[^>]*>[^<]+</h2><ul class="directory-list">)');
  if (!start.test(dir)) throw new Error('Missing directory section: ' + id);
  dir = dir.replace(start, prefix => prefix + rows.join(''));
};
insert('learning', [row(learning, '課程教學', '學科輔導、語言考試與資格課程'),
  ...learningRows.flatMap(([, group, items]) => items.map(([label, url]) => row(url, label, group)))]);
const rows = [row(careers, '求職與實習', '按需求'), row(jobs, '海外求職', '按國家及地區')];
for (const [url, label] of sections) {
  if (url.includes('#')) rows.push(row(url, label, '按需求'));
  for (const m of members.filter(m => m.parent === url)) rows.push(row(m.url, m.title, label));
}
insert('careers', rows);
write(file, dir);

const records = [['/zh/services/', '服務總台', '查找留學、簽證、課程教學、求職與實習等服務。'], ...topics,
  ...learningRows.map(([id, label, services]) => [learning + '#' + id, label, services.map(([name]) => name).join('、')])];
for (const file of ['search/index.html', 'zh/search/index.html']) {
  const html = read(file);
  const re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/;
  const data = JSON.parse(html.match(re)[2]);
  const type = file.startsWith('zh/') ? '中文資料' : 'Page';
  const entries = new Map(records.map(([url, title, desc]) => [url, { type, title, url, desc }]));
  const kept = data.filter(x => !entries.has(x.url) && !x.url.startsWith(jobs + '#'));
  const known = new Set(kept.map(x => x.url));
  const summaries = new Map([...learningRows, ...careerRows].flatMap(([, , items]) => items.map(([title, url, desc]) => [url, { title, desc }])));
  for (const item of kept) {
    if (item.url === '/zh/teaching/') Object.assign(item, summaries.get(item.url));
    if (!parents[item.url] || !item.title.includes('陪跑')) continue;
    if (summaries.has(item.url)) Object.assign(item, summaries.get(item.url));
    else if (item.url === '/zh/services/japan-employment-preparation/') {
      item.title = '日本就業';
      item.desc = '留學生內定取捨、應屆身份、畢業後在留簽證、補招渠道與面試，附特定技能路線。';
    }
  }
  for (const { url, title, desc } of members) {
    if (!known.has(url)) kept.push({ type, title, url, desc });
  }
  // Preserve the dedicated Australian guide as the first match for 澳洲求職.
  for (const [url, title, desc] of destinations) {
    if (!members.some(m => m.title === title)) kept.push({ type, title, url, desc });
    else kept.push({ type, title: title.slice(0, -2) + '找工作', url, desc });
  }
  const json = JSON.stringify([...entries.values(), ...kept]).replace(/</g, '\\u003c');
  write(file, html.replace(re, (_, start, body, end) => start + json + end));
}

let xml = read('sitemap.xml');
for (const url of Object.keys(parents)) {
  const loc = '<loc>https://overseasuk.com' + url + '</loc>';
  if (!url.includes('#') && !xml.includes(loc)) xml = xml.replace('</urlset>', '  <url>' + loc + '</url>\n</urlset>');
}
write('sitemap.xml', xml);
