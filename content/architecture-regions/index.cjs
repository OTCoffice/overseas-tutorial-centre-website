// 建築留學分區資料：meta.cjs＋四份名單＋architecture.json 已核對詳卡 → 各區卡片
const fs = require('fs'), path = require('path');
const meta = require('./meta.cjs'), base = require('../architecture.json'), FEES = { ...require('./fees.cjs'), ...require('./fees-usa.cjs'), ...require('./fees-anz-ca.cjs'), ...require('./fees-kr-my.cjs') }, usedFee = new Set();
const BASE = '/zh/subject-planning/architecture/';
const old = base.directory.cards.filter(c => c.small), used = new Set();
const NAAB = 'https://naab.org/accredited-programs', RUK = 'https://www.riba.org/learn/become-an-architect/validated-schools-uk', RIN = 'https://www.riba.org/education-cpd-and-careers/riba-validation/international-validated-schools', LAM = 'https://lam.gov.my/node/564';
const CODE = {
  12: ['建築學本科、碩士', 'RIBA 一、二階段'], 1: ['建築學本科', 'RIBA 第一階段'], 2: ['建築學碩士', 'RIBA 第二階段'],
  L12: ['建築學本科、碩士', 'LAM 一、二級'], L1: ['建築學本科', 'LAM 一級'], LR: ['建築學本科、碩士', 'LAM＋RIBA'] };
const CODE_SRC = { 12: 1, 1: 1, 2: 1, L12: 2, L1: 2, LR: 2 };
const lists = {}; let cur, grp;
for (const f of ['asia', 'europe', 'usa', 'world']) for (const raw of fs.readFileSync(path.join(__dirname, f + '.txt'), 'utf8').split('\n')) {
  const l = raw.trim(); if (!l) continue;
  if (l[0] === '@') { lists[cur = l.slice(1)] = []; continue; }
  if (l[0] === '#') { grp = l.slice(1); continue; }
  const [zh, en, loc, host, prog, fee, tag] = l.split('|'); lists[cur].push({ grp, zh, en, loc, host, prog, fee, tag });
}
// 香港全部沿用已核對詳卡
lists['hong-kong'] = [['hkd', '設計類'], ['hkm', '管理類']].flatMap(([g, label]) => old.filter(c => c.group === g).map(c => ({ grp: label, card: c })));
const wa = t => 'https://wa.me/447947991572?text=' + encodeURIComponent(t);
const ask = (zh, prog) => wa(`你好，我想申請${zh}（${prog}）。\n本科專業：\nGPA（滿分制）：\n雅思／托福：\n有沒有作品集：`);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (t, u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`;
function region(m) {
  const names = [...new Set(lists[m.slug].map(r => r.grp))], cards = [], schools = new Set(); let i = 0;
  const mine = lists[m.slug];
  for (const r of mine) {
    const g = 'g' + (names.indexOf(r.grp) + 1);
    if (r.card || !r.loc) {
      const hits = r.card ? [r.card] : old.filter(c => c.title === r.zh);
      if (!hits.length) throw Error(m.slug + ' 找不到詳卡 ' + r.zh);
      for (let c of hits) {
        used.add(c.id); schools.add(c.title);
        const free = c.secondary.label === '免費申請';
        // 原卡沒有標 QS 而有認證碼時補認證
        const rows = c.rows.map(x => [...x]), F = FEES[c.en];
        if (F && F[0] && c.prog.includes('建築學') && rows[0][1] === '以官網為準') { rows[0][1] = F[0]; usedFee.add(c.en); c = { ...c, more: c.more.replace(/<li>學費：以官網為準<\/li>/, `<li>學費：${F[0]}</li>`) + `<p><a href="${F[2]}" target="_blank" rel="noopener">學費出處：${F[1]}</a></p>` }; }
        if (r.prog && CODE[r.prog] && c.prog.includes('建築')) rows.splice(rows.length - 1, 0, ['認證', CODE[r.prog][1]]);
        cards.push({ ...c, rows, tab: g, group: g, secondary: { label: free ? '免費申請' : '委託申請', href: ask(c.title, c.prog) } });
      }
      continue;
    }
    schools.add(r.zh + r.en); i++;
    const F = FEES[r.en] || [], X = F[3] || {}; if (FEES[r.en]) usedFee.add(r.en);
    const code = CODE[r.prog], riba = code && CODE_SRC[r.prog] === 1, free = m.pay === 'free' && r.tag !== 'ask';
    const usa = m.slug === 'usa';
    const prog = X.prog || (code ? code[0] : r.prog && !/^(英語授課|西語為主|女校)$/.test(r.prog) ? r.prog : usa ? '建築專業學位 M.Arch／B.Arch' : m.slug === 'canada' || m.slug === 'australia-nz' ? '建築學碩士 Master of Architecture' : '建築學本科、碩士');
    const fee = F[0] ? F[0] : r.fee === 'std' ? '國立標準額 ¥535,800／年，有否調漲看簡章' : r.fee === 'nit' ? 'US$8,000／年＋註冊費 US$300（2026/27，DASA）' : r.fee || m.fee;
    const cert = code ? code[1] : usa ? 'NAAB 認證' : '';
    const badge = r.tag && r.tag !== 'ask' ? r.tag : cert;
    const lang = /英語授課|西語為主|法語授課|葡語/.test(r.prog || '') ? r.prog.match(/英語授課|西語為主|法語授課|葡語/)[0].replace('授課', '') : m.slug === 'southeast-asia' ? ({ 新加坡: '英語', 菲律賓: '英語', 越南: '越南語為主', 泰國: '泰語；部分英語', 印尼: '印尼語；部分英語' })[r.grp] : m.slug === 'mainland-china' ? (r.grp === '中外合辦' ? '英語' : '中文') : m.slug === 'middle-east' ? (r.grp === '土耳其' ? '土耳其語；部分英語' : '英語') : m.slug === 'latin-africa' ? (/南非|埃及/.test(r.grp) ? '英語' : '西班牙語') : m.lang;
    const len = X.len ? X.len : m.slug === 'uk' && r.prog === '1' ? '3 年' : m.slug === 'uk' && r.prog === '2' ? '2 年' : m.len;
    const rows = [['學費', fee], ['學制', len], ['授課', lang], ['入學', m.slug === 'uk' && r.prog === '1' && !X.len ? '看高中成績，多數要作品集' : m.req], ...(cert && badge !== cert ? [['認證', cert]] : []), ['服務費', free ? '學生免付' : '評估報價']];
    const src = [...(X.ms ? [link('學費出處：碩士，學校或日本私學機構資料（日文）', X.ms)] : []), ...(F[1] ? [link('學費出處：' + F[1], F[2])] : []), ...(r.host ? [link(r.zh + ' 官網', 'https://' + r.host + '/')] : []), ...(riba ? [link('RIBA 認證名單', m.slug === 'uk' && r.grp !== '愛爾蘭' ? RUK : RIN)] : []), ...(code && CODE_SRC[r.prog] === 2 ? [link('LAM 認可課程', LAM)] : []), ...(usa ? [link('NAAB 課程名錄', NAAB)] : [])].join('');
    const note = X.plain ? X.plain : X.note ? X.note + 'NAAB 按課程認證，報讀的學位要在名錄內。' : X.ms ? '私立學費為第一年合計，已含入學金；碩士按他校畢業生計算，第二年起不用再付入學金。' : code ? (riba ? 'RIBA 認證按課程認定，有效期以 RIBA 名單為準。' : 'LAM 認可按課程和期限認定，報名前核對是否續認。') : usa ? 'NAAB 按課程認證，報讀的學位要在名錄內。' : '課程名稱、學費和門檻每年會變，評估時按你想讀的課程逐項核對。';
    cards.push({ small: true, group: g, tab: g, id: `${m.slug}-${i}`, title: r.zh, en: r.en, loc: r.loc, badge, prog, rows,
      more: `<h4>${esc(r.zh)} ${esc(r.en)}</h4><p>${esc(prog)}</p><ul>${rows.map(([k, v]) => `<li>${k}：${esc(v)}</li>`).join('')}</ul><p>${note}</p><p>學校報名費、學費及簽證費另付。</p><p class="cd-source">OTC 整理，核對：2026-12-23。以學校當年公告為準。</p><ul>${src}</ul>`,
      secondary: { label: free ? '免費申請' : '委託申請', href: ask(r.zh, prog) } });
    // 同校另有已核對的管理類詳卡
    if (m.slug === 'uk') for (const c of old.filter(c => c.title === r.zh && !used.has(c.id))) { used.add(c.id); cards.push({ ...c, tab: g, group: g, secondary: { label: c.secondary.label, href: ask(c.title, c.prog) } }); }
  }
  const count = {}; cards.forEach(c => count[c.group] = (count[c.group] || 0) + 1);
  const groups = names.map((n, k) => ({ id: 'g' + (k + 1), label: n, desc: '', heroNote: '', anchor: 'sec-g' + (k + 1) }));
  return { ...m, name: m.zh + '建築', path: BASE + m.slug + '/', names, groups, cards, schools: schools.size, count };
}
const regions = meta.map(region);
const orphan = Object.keys(FEES).filter(k => !usedFee.has(k)); if (orphan.length) throw Error('學費沒對上學校：' + orphan.join(' / '));
const left = old.filter(c => !used.has(c.id)); if (left.length) throw Error('詳卡沒有歸入分區：' + left.map(c => c.title));
module.exports = { regions, BASE, base, wa, esc };
