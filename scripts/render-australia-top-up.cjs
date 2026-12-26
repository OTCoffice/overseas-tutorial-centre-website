// 澳洲升本單頁重建：只換卡片目錄、hero 色塊與頁面文字，其餘輸出保留。
// 用法：node scripts/render-australia-top-up.cjs
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { renderCardDirectory } = require('../content/card-directory.cjs');
const a = JSON.parse(fs.readFileSync(path.join(root, 'content/australia-top-up.json'), 'utf8'));
const file = path.join(root, a.file);
let h = fs.readFileSync(file, 'utf8');
const D = a.directory;
// 本科轉入小卡：期程欄改為兩年預算
const dir = renderCardDirectory(D).replace(/<article\b[^>]*id="bt-u\d+"[\s\S]*?<\/article>/g, x => x.replace('<dt>期程</dt>', '<dt>兩年</dt>'));
const main = h.indexOf('<main class="cd" id="directory">'); if (main < 0) throw Error('directory not found');
const s = h.lastIndexOf('<style', main), tail = '<script src="/assets/cd-detail.js?v=20261226c" defer></script>', e = h.indexOf(tail, main) + tail.length;
if (s < 0 || e < tail.length) throw Error('directory bounds not found');
h = h.slice(0, s) + dir.trim() + h.slice(e);
const n = {}; D.cards.forEach(c => n[c.group] = (n[c.group] || 0) + 1);
const tiles = D.groups.map(g => `<a href="#${g.anchor}"><strong class="hf-value">${g.label}<span class="hf-count">（${n[g.id]} 項）</span></strong><span class="hf-note">${g.heroNote}</span><span class="hf-more">查看 →</span></a>`).join('');
const once = (re, to) => { if (!re.test(h)) throw Error('not found ' + re); h = h.replace(re, to); };
once(/(<aside class="service-hero-panel[^>]*id="hero-facts"[^>]*>)[\s\S]*?<\/aside>/, (_, o) => o + tiles + '</aside>');
once(/(<h1>澳洲升本<\/h1><h2>)[^<]*/, (_, o) => o + a.sub);
once(/(<p class="hero-sub">)[^<]*/, (_, o) => o + a.summaryZh);
once(/<title>[^<]*<\/title>/, `<title>${a.titleZh}</title>`);
fs.writeFileSync(file, h); console.log('ok', a.file, D.cards.length);
