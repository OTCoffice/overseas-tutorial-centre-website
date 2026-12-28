/* 期刊清單目錄（2026-12-28）：分區超過 9 張卡時改成目錄卡，卡內列文字連結，點連結彈出完整卡片。
   原卡片保留在頁面上（搜尋、頁籤篩選照舊），彈窗時把卡片移入視窗、關閉後放回。 */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.cd.jl'); if (!root) return;
  const LIMIT = 9, MAX = 12;
  const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  const grid = root.querySelector('.cd-grid'), sections = [];
  [...grid.children].forEach(e => {
    if (e.classList.contains('cd-sec')) sections.push({ head: e, cards: [] });
    else if (e.classList.contains('cd-card') && sections.length) sections[sections.length - 1].cards.push(e);
  });
  const dlg = mk('dialog', 'jl-dlg'), box = mk('div', 'jl-box cd'), shut = mk('button', 'jl-x', '×'), slot = mk('div', 'jl-slot');
  shut.type = 'button'; shut.setAttribute('aria-label', '關閉'); box.append(shut, slot); dlg.append(box); document.body.append(dlg);
  let home = null;
  const back = () => { if (!home) return; const [card, mark] = home; card.classList.add('jl-in'); mark.replaceWith(card); home = null; };
  const open = card => { back(); const mark = document.createComment('card'); card.before(mark); home = [card, mark]; card.classList.remove('jl-in'); slot.append(card); dlg.showModal(); };
  shut.onclick = () => dlg.close(); dlg.addEventListener('close', back);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  const region = c => c.querySelector('.cd-region')?.textContent.trim() || '';
  const chip = c => c.querySelector('.cd-chips span')?.textContent.trim() || '';
  const split = (cards, key) => { const m = new Map(); cards.forEach(c => { const k = key(c); if (!m.has(k)) m.set(k, []); m.get(k).push(c); }); return m; };
  const rows = [];
  sections.filter(s => s.cards.length > LIMIT).forEach(s => {
    // 按地區分組；全區同一地區時改按僱主或首個標籤
    let by = split(s.cards, region);
    if (by.size < 3) by = split(s.cards, chip);
    const groups = [], rest = [];
    by.forEach((cs, k) => (cs.length > 1 && k ? groups.push([k, cs]) : rest.push(...cs)));
    if (rest.length) groups.push([groups.length ? '其他' : '全部', rest]);
    const list = mk('div', 'jl-grid'); list.dataset.sec = s.head.dataset.sec; s.head.after(list);
    groups.forEach(([name, cs]) => {
      for (let i = 0; i < cs.length; i += MAX) {
        const part = cs.slice(i, i + MAX), item = mk('section', 'jl-card'), ul = mk('ul');
        item.append(mk('h4', '', cs.length > MAX ? `${name}（${i / MAX + 1}）` : name), ul);
        part.forEach(c => {
          const li = mk('li'), a = mk('a'); a.href = '#' + c.id;
          a.textContent = c.querySelector('h3').textContent.trim();
          const sub = [region(c), chip(c)].find(v => v && v !== name && v !== s.head.dataset.sec);
          a.onclick = e => { e.preventDefault(); e.stopPropagation(); open(c); };
          li.append(a); if (sub) li.append(mk('small', '', sub)); ul.append(li); rows.push([c, li, item, list]);
          c.classList.add('jl-in');
        });
        list.append(item);
      }
    });
  });
  const sync = () => {
    rows.forEach(([c, li]) => { li.hidden = c.style.display === 'none'; });
    rows.forEach(([, , item, list]) => { item.hidden = !item.querySelector('li:not([hidden])'); list.hidden = !list.querySelector('li:not([hidden])'); });
  };
  ['click', 'input'].forEach(k => root.addEventListener(k, () => setTimeout(sync, 0)));
  document.addEventListener('click', e => { if (e.target.closest('#hero-facts a')) setTimeout(sync, 0); });
  const fromHash = () => { const c = rows.find(r => '#' + r[0].id === decodeURIComponent(location.hash)); if (c) open(c[0]); };
  addEventListener('hashchange', fromHash); fromHash();
});
