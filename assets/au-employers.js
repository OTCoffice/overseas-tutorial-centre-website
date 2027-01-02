(() => {
  const root = document.getElementById('directory'); if (!root) return;
  const $ = s => root.querySelector(s), tabs = $('.se-tabs'), subs = $('.se-subs'), q = $('.se-q'), count = $('.se-count'), list = $('.se-list'), more = $('.se-more');
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props || {}); n.append(...kids); return n; };
  let data, group = 0, sub = -1, shown = 60;
  const inGroup = t => group === 0 || data.types[t].g === group - 1;
  function chips(box, items, active, pick) {
    box.replaceChildren(...items.map(([label, n, id]) => {
      const b = el('button', { type: 'button', textContent: `${label}（${n}）`, onclick: () => pick(id) });
      b.setAttribute('aria-pressed', String(id === active)); return b;
    }));
  }
  function draw() {
    const byType = data.types.map(() => 0); data.rows.forEach(r => byType[r[1]]++);
    const byGroup = data.groups.map((_, g) => data.types.reduce((s, t, i) => s + (t.g === g ? byType[i] : 0), 0));
    chips(tabs, [['全部', data.rows.length, 0], ...data.groups.map((g, i) => [g, byGroup[i], i + 1])], group, id => { group = id; sub = -1; shown = 60; draw(); });
    const children = group ? data.types.map((t, i) => [t.zh, byType[i], i]).filter(x => data.types[x[2]].g === group - 1) : [];
    chips(subs, children.length > 1 ? [['不限', byGroup[group - 1], -1], ...children] : [], sub, id => { sub = id; shown = 60; draw(); });
    const key = q.value.trim().toLowerCase();
    const hit = data.rows.filter(r => inGroup(r[1]) && (sub < 0 || r[1] === sub) && (!key || r[0].toLowerCase().includes(key)));
    count.textContent = hit.length ? `找到 ${hit.length} 條，顯示 ${Math.min(shown, hit.length)} 條` : '沒有找到，換個關鍵詞或類別試試。';
    list.replaceChildren(...hit.slice(0, shown).map(([name, t, end]) => el('div', { className: 'se-item' },
      el('b', { textContent: name }), el('span', { textContent: `${data.types[t].zh}｜協議到 ${end}` }),
      el('a', { className: 'se-cta', textContent: '立即諮詢', href: 'https://wa.me/447947991572?text=' + encodeURIComponent(`想諮詢澳洲擔保僱主：${name}（${data.types[t].zh}）`) }))));
    more.hidden = shown >= hit.length;
  }
  more.onclick = () => { shown += 60; draw(); };
  q.oninput = () => { shown = 60; if (data) draw(); };
  fetch('/assets/data/au-labour-agreements.json?v=20270102').then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(d => { data = d; draw(); }).catch(() => { count.textContent = '名單暫時載入不了，請稍後再試或查看上面的官方原表。'; more.hidden = true; });
})();
