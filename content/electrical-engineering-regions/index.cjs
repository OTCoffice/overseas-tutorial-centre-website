// 電機工程分區資料：schools.json（院校名錄）＋electrical-engineering.json 已核對詳卡 → 各國卡片
// schools.json 每行：[分組, 校名, 英文, 城市, 國家, QS 電機學科 2026, QS 綜合 2027, 本科[課程,學費,學制,雅思], 碩士[同左], 沒有逐校學費時的寫法, 1＝只列校名, {note,src,lang} 該校專用說明、來源及授課語言]；學費以 = 開頭表示官方數字，不加「約」
const base = require('../electrical-engineering.json'), meta = require('./meta.cjs'), data = require('./schools.json');
const BASE = '/zh/subject-planning/electrical-engineering/';
const QSU = 'https://www.topuniversities.com/university-subject-rankings/electrical-electronic-engineering';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = t => 'https://wa.me/447947991572?text=' + encodeURIComponent(t);
const ask = (zh, x) => wa(`你好，想申請${zh}｜電機工程${x || ''}\n申請本科還是碩士：\n現在學校及專業：\n成績（滿分制）：\n雅思／托福：`);
// 英國不免代辦費的院校
const ASK = /^(University of Oxford|University of Cambridge|Imperial College London|University College London|King's College London|University of Manchester|The University of Manchester|University of Edinburgh|University of Warwick)$/;
const old = base.directory.cards.filter(c => c.small), used = new Set();
const HOME = { hkb: 'hong-kong', hkm: 'hong-kong', uk: 'uk', au: 'australia-nz' };
function region(m) {
  const mine = old.filter(c => HOME[c.group] === m.slug), cards = [], schools = new Set(), names = []; let i = 0;
  const grp = n => { if (!names.includes(n)) names.push(n); return 'g' + (names.indexOf(n) + 1); };
  const put = (c, n) => { const g = grp(n); used.add(c.id); schools.add(c.title); cards.push({ ...c, tab: g, group: g }); };
  if (m.slug === 'hong-kong') { mine.filter(c => c.group === 'hkb').forEach(c => put(c, '香港本科')); mine.filter(c => c.group === 'hkm').forEach(c => put(c, '香港碩士')); }
  for (const [g0, zh, en, loc, , ee, qs, b, ms, fb, listed, own] of data[m.slug]) {
    const cur = mine.filter(c => c.title === zh);
    if (m.slug === 'hong-kong' && cur.length) continue;
    cur.forEach(c => put(c, g0));                       // 已核對的本科詳卡放前面
    const B = cur.length ? 0 : b, M = ms;
    if (cur.length && !M) continue;
    const g = grp(g0); schools.add(zh); i++;
    const L = [['本科', B], ['碩士', M]].filter(x => x[1]);
    const fees = L.filter(x => x[1][1]).map(([k, x]) => k + (x[1][0] === '=' ? ' ' + x[1].slice(1) : (/\d/.test(x[1]) ? '約 ' : '') + x[1]));
    const fee = fees.length ? fees.join('；') : fb || '以官網為準';
    const lens = L.filter(x => x[1][2]).map(([k, x]) => `${k} ${x[2]}`);
    const ie = L.filter(x => x[1][3]).map(([k, x]) => `${k}雅思 ${x[3]}`);
    const prog = L.length ? L.map(([k, x]) => `${k} ${x[0]}`).join('；') : '電機、電子工程，學位名稱看當年專業目錄';
    const rows = [...(ee ? [['學科榜', `電機第 ${ee}`]] : []), ['學費', fee], ['學制', lens.length ? lens.join('；') : m.len], ['授課', (own && own.lang) || m.lang], ['入學', (own && own.req) || m.req], ...(ie.length ? [['英文', ie.join('；')]] : [])];
    const free = m.pay === 'free' && !ASK.test(en), third = L.length > 0;
    const src = [['QS 電機與電子工程學科排名 2026（英文）', QSU], ...(own ? own.src : m.src.filter(x => x[1] !== QSU))];
    cards.push({ small: true, tab: g, group: g, id: `${m.slug}-${i}`, title: zh, en, loc, badge: qs ? 'QS 第 ' + qs : '', prog, rows, chips: [], desc: '',
      more: `<h4>${esc(zh)} ${esc(en)}</h4><p>${esc(prog)}</p><ul>${rows.map(([k, v]) => `<li>${k}：${esc(v)}</li>`).join('')}</ul>${own ? `<p>${esc(own.note)}</p>` : third ? '<p>課程名、學費、學制和英文分數取自公開課程名錄（第三方），學費按國際生標準。</p>' : listed ? '<p>這所學校設有電機、電子相關專業，課程和學費由 OTC 評估時逐項查清。</p>' : '<p>學校列在 QS 電機與電子工程學科榜，課程和學費由 OTC 評估時逐項查清。</p>'}<p>課程、學費和截止日每年會變，遞交前以學校當年公告為準。學校報名費、學費及簽證費另付。</p><p class="cd-source">OTC 整理，日期：2026-12-25。</p><ul>${src.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>`,
      secondary: { label: free ? '免費代辦' : '評估報價', href: ask(zh) } });
  }
  const groups = names.map((n, k) => ({ id: 'g' + (k + 1), label: n, desc: '', heroNote: '', anchor: 'sec-g' + (k + 1) }));
  return { ...m, name: m.zh + '電機', path: BASE + m.slug + '/', names, groups, cards, n: cards.length, schools: schools.size };
}
const regions = meta.map(region);
const lost = Object.keys(data).filter(k => !meta.some(m => m.slug === k)); if (lost.length) throw Error('名單沒有對應分頁：' + lost);
const left = old.filter(c => !used.has(c.id)); if (left.length) throw Error('詳卡沒有歸入分區：' + left.map(c => c.id));
module.exports = { regions, BASE, base, esc };
