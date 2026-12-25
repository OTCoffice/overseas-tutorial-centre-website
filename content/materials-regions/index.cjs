// 材料留學分區資料：asia／europe／north-america／world.txt＋materials.json 已核對詳卡 → 各國卡片
// txt：@分區 #小標 =校名|英文|城市 -課程|英文課程名|學費|學制|語言或成績補充|標籤；req 可寫「成績:…;英文:…;截止:…」拆成多行，最後一欄放官網頁；*id＝沿用 materials.json 詳卡；£數字、$數字＝公開課程名錄（第三方）
const fs = require('fs'), path = require('path');
const base = require('../materials.json'), QS = require('./qs.json'), meta = require('./meta.cjs');
const BASE = '/zh/subject-planning/materials/', T = '以官網為準';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const old = Object.fromEntries(base.directory.cards.filter(c => c.small).map(c => [c.id, c])), used = new Set();
const wa = t => 'https://wa.me/447947991572?text=' + encodeURIComponent(t);
const ASK = /^(Imperial College London|University College London|University of Cambridge|University of Oxford|The University of Manchester|University of Warwick|The University of Edinburgh|Royal College of Art)$/;
const lists = {}; let L, grp, sch;
for (const f of ['asia', 'europe', 'north-america', 'world']) for (const raw of fs.readFileSync(path.join(__dirname, f + '.txt'), 'utf8').split('\n')) {
  const l = raw.trim(), k = l[0], v = l.slice(1); if (!l) continue;
  if (k === '@') L = lists[v] = [];
  else if (k === '#') grp = v;
  else if (k === '=') { const [zh, en, loc] = v.split('|'); sch = { zh, en, loc }; }
  else if (k === '*') L.push({ grp, old: v });
  else if (k === '-') { const [prog, pen, fee, len, req, tag, url] = v.split('|'); L.push({ grp, ...sch, prog, pen, fee, len, req, tag, url }); }
  else throw Error('格式不明：' + l);
}
const money = f => { const n = +f.slice(1); return (f[0] === '$' ? '約 US$' : '約 £') + n.toLocaleString('en-US') + '／年（第三方）'; };
function region(m) {
  const mine = lists[m.slug]; if (!mine) throw Error('缺名單 ' + m.slug);
  const names = [...new Set(mine.map(r => r.grp))], cards = [], schools = new Set(); let i = 0;
  for (const r of mine) {
    const g = 'g' + (names.indexOf(r.grp) + 1);
    if (r.old) { const c = old[r.old]; if (!c) throw Error('找不到詳卡 ' + r.old); used.add(r.old); schools.add(c.title); cards.push({ ...c, tab: g, group: g, secondary: { ...c.secondary, href: wa(`你好，想申請${c.title}｜${c.prog.split(/ [A-Z(]/)[0]}\n本科學校及專業：\nGPA（滿分制）：\n雅思／托福：`) } }); continue; }
    schools.add(r.zh); i++;
    const third = /^[£$]\d+$/.test(r.fee || ''), fee = third ? money(r.fee) : r.fee || m.fee || T;
    const free = r.grp === '愛爾蘭' || (m.pay === 'free' && !ASK.test(r.en));
    const lang = /^(英語授課|德語為主)$/.test(r.tag || '') ? r.tag.replace('授課', '') : (m.langs || {})[r.grp] || m.lang;
    const research = /（研究）/.test(r.prog);
    const badge = QS[r.en] ? 'QS 第 ' + QS[r.en] : /^(英語授課|德語為主)$/.test(r.tag || '') ? '' : r.tag || '';
    const prog = `${r.prog} ${r.pen}`;
    const rows = [['學費', fee], ['學制', r.len || (m.lens || {})[r.grp] || m.len], ['授課', lang], ...(/^成績:/.test(r.req || '') ? r.req.split(';').map(x => { const k = x.indexOf(':'); return [x.slice(0, k), x.slice(k + 1)]; }) : [['背景', research ? '相關學士，先找導師' : m.req], ...(r.req ? [['要求', r.req]] : [])]), ...(QS[r.en] && r.tag && r.tag !== '英語授課' ? [['類型', r.tag]] : [])];
    cards.push({ small: true, tab: g, group: g, id: `${m.slug}-${i}`, title: r.zh, en: r.en, loc: r.loc, badge, prog, rows, chips: [], desc: '',
      more: `<h4>${esc(r.zh)} ${esc(r.en)}</h4><p>${esc(prog)}</p><ul>${rows.map(([k, v]) => `<li>${k}：${esc(v)}</li>`).join('')}</ul>${third ? '<p>學費取自公開課程名錄，多按匯率折算，遞交前以學校當年公告為準。</p>' : ''}<p>課程名稱、開設情況和截止日每年會變，申請前由 OTC 逐項核對。學校報名費、學費及簽證費另付。</p><p class="cd-source">${r.url ? (third ? '成績和英文已按學校官網核對' : '已按學校官網核對') : 'OTC 整理'}，日期：2026-12-25。</p>${r.url ? `<ul><li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.zh)}官網頁</a></li></ul>` : m.src.length ? `<ul>${m.src.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>` : ''}`,
      secondary: { label: free ? '免費代辦' : '評估報價', href: wa(`你好，想申請${r.zh}｜${r.prog}\n本科學校及專業：\nGPA（滿分制）：\n雅思／托福：`) } });
  }
  const groups = names.map((n, k) => ({ id: 'g' + (k + 1), label: n, desc: '', heroNote: '', anchor: 'sec-g' + (k + 1) }));
  return { ...m, name: m.name || m.zh + '材料', path: BASE + m.slug + '/', names, groups, cards, n: cards.length, schools: schools.size, ens: [...new Set(cards.map(c => c.en))] };
}
const regions = meta.map(region);
const left = Object.keys(old).filter(id => !used.has(id)); if (left.length) throw Error('詳卡沒有歸入分區：' + left);
module.exports = { regions, BASE, base, esc };
