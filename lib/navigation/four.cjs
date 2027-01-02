'use strict';
// 四大類上下級（2027-01-02 使用者確認）：只改麵包屑、返回按鈕和大類名稱，不動卡片與網址。
const fs = require('node:fs'), path = require('node:path');
const S = '/zh/services/', C = S + 'categories/';
const CAT = { study: '留學遊學', visa: '簽證移民', publishing: '出版傳媒', learning: '學習平台' };
const WORK = C + 'visa/#work-exchange';
const OLD = { study: '留學・?規劃', visa: '簽證交流|簽證・居留', publishing: '翻譯出版|翻譯・出版', learning: '課程教學' };
const WORKRE = /(?<!course)work(?!flow)|job|career|headhunt|au-pair|camp|swt|opt-|-opt|seasonal|sponsorship|skilled|aewv|postdoc|gijinkoku|dama|teaching|early-childhood|cert3|407|482|recruit|campus-written|interview-support|contract-signing|employment/;
const MOVERE = /visa|residen|migra|immigra|passport|citizen|schengen|permit|permanent|express-entry|pnp|runxue|benefit|id-card|paperwork/;
function assignments() {
  const src = fs.readFileSync(path.join(__dirname, '../../content/service-desk.cjs'), 'utf8');
  const map = {}; let cat = null, sec = null;
  for (const line of src.split('\n')) {
    let m;
    if ((m = line.match(/^\s{2}\["(study|visa|learning|careers|living|publishing|partners)",/))) { cat = m[1]; sec = null; }
    if ((m = line.match(/^\s{4}\["([a-z-]+)","/))) sec = m[1];
    if (cat && (m = line.match(/^\s{6}\["[^"]+","(\/zh\/[^"#?]+)"/))) map[m[1]] ||= { cat, sec };
  }
  const careers = require('../../content/career-navigation.cjs');
  for (const [url, up] of Object.entries(careers.parents || {})) if (url.startsWith('/zh/') && up.includes('/careers/')) map[url] ||= { cat: 'careers', sec: /intern/.test(up + url) ? 'internships' : 'coaching' };
  for (const [url, up] of Object.entries(careers.parents || {})) if (url.startsWith('/zh/') && up.includes('/learning/')) map[url] = { cat: 'learning' };
  return map;
}
function classify(route, a) {
  if (/arts-business-stay/.test(route)) return 'visa';
  if (!/internship/.test(route) && /tutoring|lesson-plans|-course\/|coaching\/|-english\/|english-speaking|academic-writing|study-support/.test(route) && !/job|interview|career/.test(route)) return 'learning';
  if (/internship|summer-research/.test(route)) return 'study';
  if (route.startsWith('/zh/immigration-alliance/')) return 'visa';
  if (a) {
    if (a.cat === 'living') return /property|lettings|real-estate/.test(route) ? null : 'study';
    if (a.cat === 'careers') return 'work';
    if (a.cat === 'partners' || a.sec === 'business') return null;
    if (a.cat === 'visa') return a.sec === 'work-exchange' || WORKRE.test(route) ? 'work' : 'visa';
    return a.cat;
  }
  if (/491|settlement|hong-kong-stream|study-to-pr|mobility/.test(route)) return 'visa';
  if (/blue-collar|carpenter|cabinetmaker|electrician|welder|caregiver|ausbildung|apprentice/.test(route) || WORKRE.test(route)) return 'work';
  if (MOVERE.test(route)) return 'visa';
  return 'study';
}
const OWNERS = require('./parent-map.json'); // 既有跨頁歸屬優先（含錨點）
const rename = s => s.replace(/(<a\b[^>]*href="\/zh\/services\/categories\/(study|visa|publishing|learning)\/[^"]*"[^>]*>(?:<strong>)?(?:← )?)([^<]*)/g,
  (m, a, id, t) => a + (new RegExp('^(' + OLD[id] + '|留學申請)$').test(t.trim()) && (t.trim() !== '留學申請' || id === 'study') ? CAT[id] : t));
const strip = s => s.replace(/<span\b[\s\S]*?<\/span>|<[^>]+>/g, '').trim();
module.exports = function four(root) {
  const map = assignments(), pages = new Map();
  const walk = dir => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name === 'index.html') {
        const route = '/' + path.relative(root, dir).split(path.sep).join('/') + '/';
        const html = fs.readFileSync(f, 'utf8');
        pages.set(route, { f, html, h1: strip(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '') });
      }
    }
  };
  walk(path.join(root, 'zh/services')); walk(path.join(root, 'zh/immigration-alliance'));
  const parent = new Map(), unknown = [];
  for (const [route, p] of pages) {
    if (route === S || route.startsWith(C) && route.split('/').length === 6) { if (route !== S) parent.set(route, S); continue; }
    if (OWNERS[route] && !OWNERS[route].startsWith(C + 'careers/')) { parent.set(route, OWNERS[route]); continue; }
    const cur = (p.html.match(/<a class="[^"]*(?:btn-back|oah-back)[^"]*" href="([^"#?]+)/) || p.html.match(/<a class="page-parent-link" href="([^"#?]+)/) || [])[1];
    // 已掛在某個具體上級頁下面的保留；潤學合集、八大類和服務總覽不算層級。
    if (cur && cur !== route && pages.has(cur) && cur !== S && cur !== S + 'runxue/' && !cur.startsWith(C)) { parent.set(route, cur); continue; }
    if (route.startsWith(C)) continue;
    const full = (p.html.match(/<a class="[^"]*(?:btn-back|oah-back)[^"]*" href="([^"]+)/) || p.html.match(/<a class="page-parent-link" href="([^"]+)/) || [])[1];
    const k = classify(route, map[route]);
    if (k === null) parent.set(route, S);
    else if (k) { const t = k === 'work' ? WORK : C + k + '/'; parent.set(route, full && full.includes('#') && full.split('#')[0] === t ? full : t); }
    else unknown.push(route);
  }
  const base = url => url.split('#')[0];
  const label = url => url === S ? '服務總覽' : url === WORK ? '打工工簽' : base(url).startsWith(C) && CAT[base(url).slice(C.length, -1)] || pages.get(base(url))?.h1;
  const up = url => url === WORK ? C + 'visa/' : url === S ? null : parent.get(base(url));
  let changed = 0;
  for (const [route, p] of pages) {
    let s = p.html;
    const me = parent.get(route);
    if (me) {
      const chain = [];
      for (let u = me, i = 0; u && i < 6 && u !== route; u = up(u), i++) chain.unshift(u);
      if (chain[0] !== S) chain.unshift(S);
      const name = route.startsWith(C) ? CAT[route.split('/')[4]] || p.h1 : p.h1;
      const crumb = chain.filter(label).map(u => '<a href="' + u + '">' + label(u) + '</a>').join(' / ') + ' / ' + name;
      let done = false;
      s = s.replace(/(<nav\b[^>]*aria-label="麵包屑"[^>]*>)([\s\S]*?)(<\/nav>)/, (m, a, inner, z) => {
        done = true;
        const extra = inner.match(/<span class="otc-location">[\s\S]*<\/span>/)?.[0] || '';
        return a + crumb + extra + z;
      });
      if (!done) s = s.replace(/<main\b[^>]*>/, m => m + '<nav aria-label="麵包屑" style="max-width:1180px;margin:10px auto;padding:0 20px;font-size:12px">' + crumb + '</nav>');
      s = s.replace(/(<a class="[^"]*(?:btn-back|oah-back)[^"]*" href=")[^"]*(" title=")[^"]*/g, (m, a, b) => a + me + b + '返回上級：' + label(me))
        .replace(/(<a class="page-parent-link" href=")[^"]*/g, (m, a) => a + me);
    }
    // 大類名稱
    s = rename(s);
    const own = route.match(/^\/zh\/services\/categories\/(study|visa|publishing|learning)\/$/)?.[1];
    if (own) s = s.replace(/<h1>[^<]*<\/h1>/, '<h1>' + CAT[own] + '</h1>').replace(/<title>[^<｜]*/, '<title>' + CAT[own]);
    if (own === 'visa') s = s.replaceAll('簽證居留', '簽證・定居').replaceAll('短期工作', '打工工簽')
      .replace(/data-tab="visa-applications">(\s*<div class="cd-top"><span class="cd-region">)簽證・定居(<\/span><\/div>\s*<h3>澳洲打工<)/, 'data-tab="work-exchange">$1打工工簽$2');
    if (s !== p.html) { fs.writeFileSync(p.f, s); changed++; }
  }
  // 其他欄目頁面上指向四大類的返回按鈕也用新名稱
  const rest = dir => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) rest(f);
      else if (e.name === 'index.html') {
        const s = fs.readFileSync(f, 'utf8');
        const out = rename(s.replace(/(href="\/zh\/services\/categories\/(study|visa|publishing|learning)\/[^"]*" title="返回上級：)[^"]*/g, (m, a, id) => a + CAT[id]));
        if (out !== s) fs.writeFileSync(f, out);
      }
    }
  };
  rest(path.join(root, 'zh'));
  return { pages: pages.size, changed, unknown, parent };
};
