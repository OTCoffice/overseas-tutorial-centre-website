// 全站頁面：補統一 hero（原本沒有 hero 的頁）＋頂部「返回上頁」條（2026-12-04 使用者要求：每個頁面都要有 hero，並清楚標記返回上一頁）
// 用法：node scripts/apply-page-hero.cjs [路徑片段] [--dry]
// 可重複執行；任何頁面重建後要再跑一次（generate-site.js 結尾已登記）。
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const FILTER = args.find(a => !a.startsWith('--')) || '';

const SKIP_DIRS = new Set(['node_modules', 'screenshots', 'tests', 'docs', 'content', 'scripts', 'assets', 'lib', 'db', 'api', '.git']);
// 頁面自有特製題頭（地球儀、歐洲路線、慶熙大學橫幅、主頁），或屬應用頁，不另加 hero
const HERO_SKIP = new Set(['/', '/zh/', '/en/', '/zh/global-guide/', '/zh/services/europe-mobility-pathways/',
  '/countries/south-korea/kyung-hee-university/', '/lms-review/']);
const BACK_SKIP = new Set(['/', '/zh/', '/en/']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const HERO_RE = /class="[^"]*\b(hero|service-native-header|page-hero)[\w-]*\b/;

function walk(dir, out) {
  for (const n of fs.readdirSync(dir)) {
    if (SKIP_DIRS.has(n)) continue;
    const p = path.join(dir, n);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (n === 'index.html') out.push(p);
  }
  return out;
}
const routeOf = f => '/' + path.relative(ROOT, path.dirname(f)).split(path.sep).join('/').replace(/^\.$/, '') + (path.dirname(f) === ROOT ? '' : '/');
const stripTags = s => s.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const bodyOf = t => t.slice(t.indexOf('<body')).replace(/<(style|script|template)\b[^>]*>[\s\S]*?<\/\1>/g, '');

// 找出 [from,to) 內的直接子元素
function children(html, from, to) {
  const re = /<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>|<(\/?)([a-zA-Z][\w-]*)\b[^>]*?(\/?)>/g;
  re.lastIndex = from;
  const out = []; let depth = 0; let cur = null; let m;
  while ((m = re.exec(html)) && m.index < to) {
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) { if (depth === 0) out.push({ tag: m[1].toLowerCase(), s: m.index, e: re.lastIndex, raw: true }); continue; }
    const tag = m[3].toLowerCase(); const close = m[2] === '/'; const selfc = m[4] === '/' || VOID.has(tag);
    if (close) { depth--; if (depth === 0 && cur) { cur.e = re.lastIndex; out.push(cur); cur = null; } if (depth < 0) break; continue; }
    if (depth === 0) { if (selfc) { out.push({ tag, s: m.index, e: re.lastIndex, openEnd: re.lastIndex }); continue; } cur = { tag, s: m.index, openEnd: re.lastIndex }; }
    if (!selfc) depth++;
  }
  return out;
}
function elementEnd(html, s) { const c = children(html, s, html.length); return c.length ? c[0].e : -1; }
const attr = (open, name) => { const m = open.match(new RegExp('\\s' + name + '="([^"]*)"')); return m ? m[1] : ''; };

// ---- 共用樣式及腳本 ----
const CSS = '<link rel="stylesheet" id="otc-page-hero-css" href="/assets/otc-page-hero.css?v=20261204f">';
const JS = `<script id="otc-back-js">document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-otc-back]');if(!a)return;try{var r=document.referrer;if(r&&new URL(r).origin===location.origin&&r!==location.href&&history.length>1){e.preventDefault();history.back();}}catch(_){}});</script>`;

// ---- 上級頁面 ----
const h1Cache = new Map();
function pageTitle(route, lang) {
  const label = require('../content/career-links.cjs').labels[route];
  if (label) return label;
  if (route === '/zh/') return '中文首頁';
  if (route === '/') return lang === 'en' ? 'Home' : '首頁';
  if (route === '/en/') return 'Home';
  if (h1Cache.has(route)) return h1Cache.get(route);
  let title = '';
  const f = path.join(ROOT, route, 'index.html');
  if (fs.existsSync(f)) {
    const t = fs.readFileSync(f, 'utf8');
    const m = bodyOf(t).match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    if (m) title = stripTags(m[1].replace(/<span\b[\s\S]*?<\/span>/g, ''));
    if (!title) { const tm = t.match(/<title>([^<|｜]*)/); if (tm) title = tm[1].trim(); }
  }
  h1Cache.set(route, title || route);
  return h1Cache.get(route);
}
function parentRoute(route, html) {
  const owner = require('../content/career-navigation.cjs').parents[route];
  if (owner) return owner;
  // 上級連結可帶 #錨點（如 /zh/services/categories/visa/#visa-applications），取路徑部分
  const m = html.match(/class="page-parent-link"[^>]*href="([^"#?]+)(?:[#?][^"]*)?"/) || html.match(/href="([^"#?]+)(?:[#?][^"]*)?"[^>]*class="page-parent-link"/);
  if (m && m[1].startsWith('/') && m[1] !== route) return m[1];
  const parts = route.split('/').filter(Boolean);
  while (parts.length > 1) { parts.pop(); const r = '/' + parts.join('/') + '/'; if (fs.existsSync(path.join(ROOT, r, 'index.html'))) return r; }
  return route.startsWith('/zh/') ? '/zh/' : '/';
}
const esc = s => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function backbar(route, html, lang) {
  const parent = parentRoute(route, html);
  const zh = lang !== 'en';
  const name = pageTitle(parent, lang);
  return `<nav class="otc-backbar" aria-label="${zh ? '返回上一頁' : 'Back'}"><div class="obb-in"><a class="obb-back" href="${parent}" data-otc-back>← ${zh ? '返回上頁' : 'Back'}</a><span class="obb-up">${zh ? '上一層：' : 'Up: '}<a href="${parent}">${esc(name)}</a></span></div></nav>`;
}


// hero 內三個按鈕：立即諮詢｜返回上級｜全站目錄（2026-12-04 使用者確認）
function heroButtons(html, route, lang) {
  const zh = lang !== 'en';
  const parent = parentRoute(route, html);
  const pname = pageTitle(parent, lang);
  const backA = (cls) => `<a class="${cls}" href="${parent}" title="${zh ? '返回上級：' : 'Up: '}${esc(pname)}">← ${zh ? '返回上級' : 'Back'}</a>`;
  const dirA = (cls) => `<a class="${cls}" href="${zh ? '/zh/site-directory/' : '/site-directory/'}">${zh ? '全站目錄' : 'Site index'}</a>`;
  let done = false;
  // 標準服務頁 hero
  html = html.replace(/(<section class="page-hero services-hero"[\s\S]*?<div class="actions">)([\s\S]*?)(<\/div>)/, (m, a, inner, c) => {
    const links = inner.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || [];
    if (a.includes('data-hero-size="compact"') &&
        links.some(link => link.includes('btn-primary')) &&
        links.some(link => link.includes('btn-back') && attr(link, 'href') === parent) &&
        links.some(link => attr(link, 'href') === '/zh/site-directory/')) {
      done = true;
      return m;
    }
    const as = links.filter(x => !/btn-back/.test(x));
    const prim = as.find(x => /btn-primary/.test(x)); const dir = as.find(x => /全站目錄|site-directory/.test(x));
    const rest = as.filter(x => x !== prim && x !== dir);
    done = true;
    return a + (prim || '') + backA('btn btn-secondary btn-back') + (dir || dirA('btn btn-secondary')) + rest.join('') + c;
  });
  // 自動補的 hero
  html = html.replace(/(<div class="oah-actions">)([\s\S]*?)(<\/div>)(<p class="oah-links">[\s\S]*?<\/p>)?/, (m, a, inner, c, links) => {
    const as = (inner.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || []).filter(x => !/oah-back|oah-dir/.test(x));
    const prim = as.find(x => /oah-primary/.test(x));
    const extras = as.filter(x => x !== prim).concat(links ? (links.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || []) : []).map(x => x.replace(/ class="[^"]*"/, ''));
    done = true;
    return a + (prim || '') + backA('oah-btn oah-back') + dirA('oah-btn oah-dir') + c + (extras.length ? `<p class="oah-links">${extras.join('<span>·</span>')}</p>` : '');
  });
  return { html, done };
}
// ---- hero ----
function buildHero(html, route) {
  const b = html.indexOf('<body');
  const ms = html.indexOf('<main', b); if (ms < 0) return null;
  const me = elementEnd(html, ms); if (me < 0) return null;
  const mainOpenEnd = html.indexOf('>', ms) + 1;
  const kids = children(html, mainOpenEnd, me).filter(k => !k.raw);
  const h1Pos = html.indexOf('<h1', mainOpenEnd); if (h1Pos < 0 || h1Pos > me) return null;
  const ci = kids.findIndex(k => k.s <= h1Pos && h1Pos < k.e); if (ci < 0) return null;
  const block = kids[ci];
  const remove = [];
  let kicker = '', subs = [], descs = [], links = [];
  const h1End = elementEnd(html, h1Pos);
  const h1Open = html.slice(h1Pos, html.indexOf('>', h1Pos) + 1);
  let h1Inner = html.slice(html.indexOf('>', h1Pos) + 1, h1End - 5);
  const sp = h1Inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/);
  if (sp) { subs.push(sp[1].trim()); h1Inner = h1Inner.replace(sp[0], '').trim(); }
  const takeParts = (seg) => { // seg 內的 p／div／a 元素
    const res = []; const re = /<(p|div|a)\b[^>]*>([\s\S]*?)<\/\1>/g; let m;
    while ((m = re.exec(seg))) res.push({ tag: m[1], open: m[0].slice(0, m[0].indexOf('>') + 1), inner: m[2], full: m[0] });
    return res;
  };
  const isBack = s => /←|返回|麵包|breadcrumb/.test(s) || /<a[^>]*>[^<]*<\/a>\s*\/\s*<a/.test(s);
  if (block.tag === 'h1') {
    // h1 直接放在 main：吸收其前的眉題／返回連結（文字合共不超過 200 字）
    const pre = kids.slice(0, ci);
    if (stripTags(pre.map(k => html.slice(k.s, k.e)).join(' ')).length <= 200) {
      for (const k of pre) { const seg = html.slice(k.s, k.e); if (!isBack(seg) && stripTags(seg)) kicker = stripTags(seg); remove.push(k); }
    }
  } else {
    if (block.e - block.s > 4000) return null; // 題頭區塊異常大，不自動處理
    const before = html.slice(block.openEnd, h1Pos), after = html.slice(h1End, block.e - (`</${block.tag}>`).length);
    for (const p of takeParts(before)) { const tx = stripTags(p.inner); if (tx && !isBack(p.full) && !/<(p|div)\b/.test(p.inner)) kicker = tx; }
    let rest = after;
    for (const p of takeParts(after).filter(p => p.tag === 'p')) { (subs.length ? descs : subs).push(p.inner.trim()); rest = rest.replace(p.full, ''); }
    const aRe = /<a\b[^>]*>[\s\S]*?<\/a>/g; let m;
    while ((m = aRe.exec(rest))) links.push(m[0]);
    remove.push(block);
    const pre = kids.slice(0, ci);
    if (pre.length && stripTags(pre.map(k => html.slice(k.s, k.e)).join(' ')).length <= 120 && pre.every(k => isBack(html.slice(k.s, k.e)) || /eyebrow|kicker|muted/.test(html.slice(k.s, k.openEnd)))) {
      for (const k of pre) { const seg = html.slice(k.s, k.e); if (!isBack(seg) && stripTags(seg)) kicker = kicker || stripTags(seg); remove.push(k); }
    }
    const nx = kids[ci + 1];
    if (nx && nx.tag === 'p' && /intro|lead/.test(html.slice(nx.s, nx.openEnd))) {
      descs.push(html.slice(nx.openEnd, nx.e - 4).trim()); remove.push(nx);
    }
  }
  if (subs.length > 1) { descs = subs.slice(1).concat(descs); subs = subs.slice(0, 1); }
  const btns = links.slice(0, 3).map(a => {
    const href = attr(a, 'href'); if (!href) return '';
    const tgt = /target="_blank"/.test(a) ? ' target="_blank" rel="noopener"' : '';
    return `<a class="oah-btn" href="${href}"${tgt}>${stripTags(a)}</a>`;
  }).join('');
  const zh = !/<html[^>]*lang="en/i.test(html);
  const hero = `<section class="otc-auto-hero" aria-label="${esc(stripTags(h1Inner))}"><div class="oah-in">` +
    `<p class="oah-kicker">${esc(kicker || (zh ? 'OTC · 海外督導' : 'Overseas Tutorial Centre'))}</p>` +
    `${h1Open}${h1Inner}</h1>` +
    (subs[0] ? `<p class="oah-sub">${subs[0]}</p>` : '') +
    descs.filter(Boolean).slice(0, 2).map(d => `<p class="oah-desc">${d}</p>`).join('') +
    `<div class="oah-actions"><a class="oah-btn oah-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">${zh ? '立即諮詢' : 'Contact us'}</a>${btns}</div>` +
    `</div><div class="oah-stripes" aria-hidden="true"><i></i><i></i></div></section>`;
  // 由後往前刪除，h1 若直接在 main 也一併刪
  let out = html;
  for (const k of remove.concat(block.tag === 'h1' ? [block] : []).sort((a, b) => b.s - a.s)) out = out.slice(0, k.s) + out.slice(k.e);
  out = out.slice(0, ms) + hero + out.slice(ms);
  return out;
}

const stats = { hero: 0, back: 0, heroFail: [], files: 0 };
for (const f of walk(ROOT, [])) {
  const route = routeOf(f);
  if (FILTER && !route.includes(FILTER)) continue;
  let html = fs.readFileSync(f, 'utf8');
  const orig = html;
  if (!/<header class="site-header"/.test(html)) continue;
  const lang = /<html[^>]*lang="en/i.test(html) ? 'en' : 'zh';
  // 清除舊注入（可重複執行）
  html = html.replace(/<nav class="otc-backbar"[\s\S]*?<\/nav>/g, '').replace(/<style id="otc-page-hero-css">[\s\S]*?<\/style>\n?/g, '').replace(/<link rel="stylesheet" id="otc-page-hero-css"[^>]*>\n?/g, '').replace(/<script id="otc-back-js">[\s\S]*?<\/script>\n?/g, '');
  const body = bodyOf(html);
  const nH1 = (body.match(/<h1\b/g) || []).length;
  if (!HERO_SKIP.has(route) && !HERO_RE.test(body) && !/class="otc-auto-hero"/.test(body) && nH1 === 1) {
    const r = buildHero(html, route);
    if (r) { html = r; stats.hero++; } else stats.heroFail.push(route);
  }
  let heroBack = false;
  if (!BACK_SKIP.has(route)) { const r = heroButtons(html, route, lang); html = r.html; heroBack = r.done; }
  const hs = html.indexOf('<header class="site-header"');
  const he = elementEnd(html, hs);
  const ms = html.indexOf('<main', hs);
  const topSeg = html.slice(he, ms > 0 ? ms : he + 3000);
  const hasTopBack = /class="page-parent-link"/.test(topSeg) && !/<section class="otc-auto-hero"/.test(topSeg.slice(0, topSeg.indexOf('page-parent-link')));
  const needsBack = !BACK_SKIP.has(route) && !hasTopBack && !heroBack;
  if (needsBack) { html = html.slice(0, he) + backbar(route, html, lang) + html.slice(he); stats.back++; }
  if (!BACK_SKIP.has(route)) {
    html = html.replace('</head>', CSS + '\n</head>');
    if (needsBack) html = html.replace(/<\/body>/, JS + '\n</body>');
  }
  html = require('../content/career-links.cjs').apply(html, route);
  if (html !== orig) { stats.files++; if (!DRY) fs.writeFileSync(f, html); }
}
console.log(JSON.stringify({ ...stats, heroFail: stats.heroFail }, null, 1));
