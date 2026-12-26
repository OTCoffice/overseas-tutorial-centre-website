// 運動休閒分區資料：schools.txt（@分頁／#分組／校名|英文|城市|課程|級別|來源碼|逐校學費，可不填）＋sports-leisure.json 已核對詳卡 → 各國卡片
const fs = require('fs'), path = require('path');
const base = require('../sports-leisure.json'), meta = require('./meta.cjs'), S = require('./sources.cjs');
const BASE = '/zh/subject-planning/sports-leisure/';
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8').trim().split('\n');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const key = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/^the /, '').replace(/[^a-z0-9]/g, '');
const wa = t => 'https://wa.me/447947991572?text=' + encodeURIComponent(t);
const ask = zh => wa(`你好，想申請${zh}｜運動休閒\n申請本科還是碩士：\n現在學校及年級：\n成績（滿分制）：\n雅思／托福：`);
// 英國不免代辦費的院校
const ASK = /^(University College London|King's College London|The University of Edinburgh)$/;
// QS 運動學科 2026；QS 綜合 2027 取自電機工程名錄
const sport = new Map(read('qs-sport.txt').map(l => l.split('|')).map(([r, n]) => [key(n), r])), hit = new Set();
const uni = new Map(); for (const v of Object.values(require('../electrical-engineering-regions/schools.json'))) for (const r of v) if (r[6]) uni.set(key(r[2]), r[6]);
for (const [a, b] of [['University of Newcastle, Australia', 'The University of Newcastle, Australia']]) if (uni.has(key(a))) uni.set(key(b), uni.get(key(a)));
const sr = en => { const k = key(en), v = sport.get(k); if (v) hit.add(k); return v; };
const data = {}; let cur, grp;
for (const l of read('schools.txt')) { if (l[0] === '@') data[cur = l.slice(1)] = []; else if (l[0] === '#') grp = l.slice(1); else data[cur].push([grp, ...l.split('|')]); }
const HOME = { tw: 'taiwan', hk: 'hong-kong', uk: 'uk', au: 'australia-nz', ca: 'canada' };
const OLDG = { north: '北東離島', south: '中南部', hk: '香港', uk: '重點課程', au: '重點課程', nz: '重點課程', ca: '重點課程' };
const old = base.directory.cards.filter(c => c.small), used = new Set();
const pick = (f, g) => typeof f === 'string' ? f : f[g] || f['*'];
function region(m) {
  const cards = [], names = [], schools = new Set(), seen = new Set(); let i = 0;
  const g = n => { if (!names.includes(n)) names.push(n); return 'g' + (names.indexOf(n) + 1); };
  for (const c of old.filter(c => HOME[c.tab] === m.slug)) {
    const id = g(OLDG[c.group]), r = sr(c.en); used.add(c.id); schools.add(c.title); seen.add(key(c.en));
    cards.push({ ...c, tab: id, group: id, rows: r ? [['學科榜', `運動第 ${r}`], ...c.rows] : c.rows });
  }
  for (const [g0, zh, en, loc, prog0, lv, code, own] of data[m.slug]) {
    if (seen.has(key(en))) throw Error(`重複：${m.slug} ${en}`); seen.add(key(en)); schools.add(zh);
    const id = g(g0), r = sr(en), q = uni.get(key(en)), src = [...(r ? ['Q'] : []), ...code].map(k => S[k]);
    if (!src.length || src.includes(undefined)) throw Error('沒有收錄依據：' + en);
    // N＝學校或官方課程頁，只在澳紐分頁才連澳洲課程庫
    const links = src.filter(x => x !== S.N || m.slug === 'australia-nz');
    const prog = prog0 || '運動相關學科，學位名稱看當年專業目錄';
    const rows = [...(r ? [['學科榜', `運動第 ${r}`]] : []), ['學費', own || pick(m.fee, g0)], ['學制', m.len], ...(lv ? [['級別', lv]] : []), ['授課', m.lang], ['入學', m.req], ['依據', src.map(x => x[2]).join('、')]];
    const free = m.pay === 'free' && !ASK.test(en);
    cards.push({ small: true, tab: id, group: id, id: `${m.slug}-${++i}`, title: zh, en, loc, badge: q ? 'QS 第 ' + q : '', prog, rows, chips: [], desc: '',
      more: `<h4>${esc(zh)} ${esc(en)}</h4><p>${esc(prog)}</p><ul>${rows.map(([k, v]) => `<li>${k}：${esc(v)}</li>`).join('')}</ul>${prog0 ? '<p>課程名按右列名單整理，學位名稱和專攻以學校當年公告為準。</p>'.replace('右列', '下列') : '<p>學校列在 QS 運動相關學科榜，是否開本科、讀哪個專業，由 OTC 評估時逐項查清。</p>'}<p>${own ? '學費是這所學校 2026 年度首年繳費（第三方整理），第二年起沒有入學金；學制、入學是當地一般情況' : '學費、學制、入學是當地一般情況，不是這所學校的報價'}；申請前逐校核對。學校報名費、學費及簽證費另付。</p><p class="cd-source">OTC 整理，日期：2026-12-25。</p>${links.length ? `<ul>${links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>` : ''}`,
      secondary: { label: free ? '免費代辦' : '評估報價', href: ask(zh) } });
  }
  return { ...m, name: m.zh + '運動', path: BASE + m.slug + '/', names, cards, n: cards.length, schools: schools.size,
    groups: names.map((n, k) => ({ id: 'g' + (k + 1), label: n, desc: '', heroNote: '', anchor: 'sec-g' + (k + 1) })) };
}
const regions = meta.map(region);
const lost = Object.keys(data).filter(k => !meta.some(m => m.slug === k)); if (lost.length) throw Error('名單沒有對應分頁：' + lost);
const left = old.filter(c => !used.has(c.id)); if (left.length) throw Error('詳卡沒有歸入分區：' + left.map(c => c.id));
const miss = [...sport.keys()].filter(k => !hit.has(k)); if (miss.length) throw Error('學科榜院校沒有收錄：' + miss);
module.exports = { regions, BASE, base, esc };
