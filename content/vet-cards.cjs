// 獸醫考試與面試卡片：由 vet-exams.json 生成，與各國獸醫學科規劃頁以院校 id 互鏈
const x = require('./vet-exams.json');
const TAB = { 英國: 'uk', 愛爾蘭: 'ie', 澳洲: 'au', 紐西蘭: 'nz', 香港: 'hk' };
const SUBJ = id => x.schools.find(s => s.id === id);
const WA = 'https://wa.me/447947991572?text=';
const wa = t => WA + encodeURIComponent(t);
const link = ([l, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${l} ↗</a></li>`;
const more = (o, extra = []) => (extra.length ? `<ul>${extra.map(t => `<li>${t}</li>`).join('')}</ul>` : '') +
  `<p><b>練習題示例</b>（OTC 編寫，非學校試題）</p><ol>${o.q.map(([q, a]) => `<li>${q}<br><small>思路：${a}</small></li>`).join('')}</ol><ul>${o.src.map(link).join('')}</ul><p class="cd-source">核對：${x.checked}；以當年官方通知為準。</p>`;
const general = x.general.map(g => ({ id: g.id, tab: 'gen', group: 'gen', region: '通用', title: g.title, chips: g.chips, desc: `<p>${g.desc}</p>`, more: `<p>${g.desc}</p>` + more(g) }));
const schools = x.schools.map(s => ({
  id: s.id, tab: TAB[s.c], group: TAB[s.c], region: s.region, title: s.title, chips: s.chips,
  keywords: s.en + ' ' + s.c,
  desc: `<p><b>學前考：</b>${s.exam}</p><p><b>面試：</b>${s.iv}</p>`,
  more: `<p>${s.en}</p><p><b>學前考：</b>${s.exam}</p><p><b>面試：</b>${s.iv}</p>` + more(s, s.detail),
  actions: [
    { label: '課程詳情', href: s.subj + '#' + s.id },
    { label: '立即諮詢', href: wa(`你好，我想諮詢 ${s.title} 獸醫的考試與面試。\n目前學歷及成績：\n面試日期：`) },
    { label: '申請代辦', href: wa(`你好，我想申請代辦：${s.title} 獸醫。\n目前學歷及成績：\n入學年份：`) }]
}));
const groups = [['gen', '通用考試與面試'], ['uk', '英國'], ['ie', '愛爾蘭'], ['au', '澳洲'], ['nz', '紐西蘭'], ['hk', '香港'], ['type', '面試題型'], ['exp', '實習經驗']]
  .map(([id, label]) => ({ id, label, anchor: 'sec-' + id }));
module.exports = extra => ({ groups, cards: [...general, ...extra.filter(c => c.tab === 'type').map(c => ({ ...c, tab: 'gen', group: 'type', region: '題型' })), ...schools, ...extra.filter(c => c.tab === 'exp').map(c => ({ ...c, group: 'exp' }))] });
