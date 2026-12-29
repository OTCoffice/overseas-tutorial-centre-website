/* OTC card directory: "詳情" popup for every .cd-card (2026-11-27); grey 官方說明｜詳情 bar by default (2026-11-30).
   Cards that already carry their own .cd-more-btn are left alone.
   A card may hold <template class="cd-more"> with extra detail; otherwise the popup shows the card's own content. */
(() => {
  const allCards = document.querySelectorAll('.cd .cd-card');
  if (!allCards.length) return;
  // Grey 官方說明｜詳情 bar for every card page, including pages with their own 詳情 buttons (2026-11-30).
  const gb = document.createElement('style');
  gb.id = 'cdx-graybar';
  gb.textContent = `html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn,html body .cd .cd-btns .cd-more-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn,html body .cd .cd-btns .cd-more-btn{background:#4b5563!important;color:#fff!important;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover,html body .cd .cd-btns .cd-more-btn:hover{background:#374151!important;color:#fff!important}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
html body .cd .cd-btns a[href*="%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9"],html body .cd .cd-btns a[href*="%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9"]:visited{background:#74333a!important;color:#fff!important;font-weight:700}
html body .cd .cd-btns a[href*="%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9"]:hover{background:#5c272d!important;color:#fff!important}`;
  document.head.appendChild(gb);
  // 評估報價按鈕：訊息自動帶上卡片上的院校、課程和頁名（2026-12-23）
  const pageTitle = ((document.querySelector('h1') || {}).textContent || document.title.split('｜')[0]).trim();
  document.querySelectorAll('.cd .cd-card a[href^="https://wa.me/"][href*="%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9"]').forEach(a => {
    const c = a.closest('.cd-card'), t = s => ((c.querySelector(s) || {}).textContent || '').replace(/\s+/g, ' ').trim();
    const name = [...new Set([t('.ap-uni'), t('h3'), t('.cd-prog, .hk-en, .pb-prog')].filter(Boolean))].join('｜');
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(`你好，想評估報價：${pageTitle}｜${name}\n我的情況（學歷、成績、英文）：`);
  });
  const cards = [...allCards].filter(c => !c.querySelector('.cd-more-btn'));
  if (!cards.length) return;

  const WA = '447947991572', EMAIL = 'office@overseasuk.com', WECHAT = 'overseasus';
  const css = `
.cdx-dlg{border:0;border-radius:12px;padding:0;max-width:560px;width:calc(100% - 32px);max-height:calc(100vh - 32px);overflow:auto;color:#1b263d;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.cdx-dlg::backdrop{background:rgba(27,38,61,.55)}
.cdx-in{position:relative;padding:22px 22px 18px;border-top:4px solid #ae9340;font-size:14px;line-height:1.8}
.cdx-x{position:absolute;right:10px;top:8px;border:0;background:none;font-size:26px;line-height:1;cursor:pointer;color:#74333a;width:40px;height:40px}
.cdx-r{font-size:12px;color:#7a7a7a}
.cdx-dlg h3{margin:2px 40px 10px 0;font-size:19px;color:#1b263d}
.cdx-b p{margin:0 0 8px}.cdx-b ul,.cdx-b ol{padding-left:20px;margin:6px 0}.cdx-b a{color:#74333a}
.cdx-b table{width:100%;border-collapse:collapse;font-size:13px}.cdx-b th,.cdx-b td{border:1px solid #e4dcc8;padding:6px;text-align:left;vertical-align:top}.cdx-b th{background:#f9f6ee}
.cdx-b .cd-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.cdx-b .cd-chips span{font-size:11px;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:4px;padding:2px 7px}
.cdx-b .cd-note{background:#f9f6ee;border-left:3px solid #ae9340;border-radius:6px;padding:7px 10px;font-size:12px;margin-top:8px}
.cdx-b dl{margin:6px 0}.cdx-b dt{font-weight:700}.cdx-b dd{margin:0 0 6px}
.cdx-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.cdx-links a{flex:1 1 auto;text-align:center;text-decoration:none;border:1px solid #ae9340;color:#1b263d;background:#fff;border-radius:6px;padding:8px 10px;font-size:13px}
.cdx-c{margin-top:14px;background:#f9f6ee;border-left:3px solid #ae9340;border-radius:6px;padding:10px 12px}
.cdx-a{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}
.cdx-a .cdx-wx{flex:1 1 130px;border:0;border-radius:6px;padding:9px 10px;font:inherit;font-size:13px;background:#2f6b4f;color:#fff;cursor:pointer;white-space:nowrap}.cdx-a .cdx-wx:hover{background:#24533d}.cdx-a .cdx-wx:focus-visible{outline:2px solid #ae9340;outline-offset:2px}
.cdx-a a{flex:1;text-align:center;text-decoration:none;border-radius:6px;padding:9px 10px;font-size:13px}
.cdx-a .cdx-wa{background:#1b263d;color:#f9f6ee;border-bottom:2px solid #ae9340}.cdx-a .cdx-em{border:1px solid #ae9340;color:#1b263d;background:#fff}
.cdx-c p{margin:0;font-size:12px;color:#5a5a5a}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const d = document.createElement('dialog');
  d.className = 'cdx-dlg';
  d.setAttribute('aria-labelledby', 'cdx-t');
  d.innerHTML = `<div class="cdx-in"><button type="button" class="cdx-x" aria-label="關閉">×</button><span class="cdx-r"></span><h3 id="cdx-t"></h3><div class="cdx-b"></div><div class="cdx-c"><b>想問這一項？</b><div class="cdx-a"><a class="cdx-wa" target="_blank" rel="noopener">WhatsApp</a><a class="cdx-em">Email</a><button type="button" class="cdx-wx" data-wx>微信 ${WECHAT}</button></div><p>WhatsApp +44 7947 991572 · ${EMAIL}<span class="cdx-wxt" role="status"></span></p></div></div>`;
  document.body.appendChild(d);
  const $ = s => d.querySelector(s);
  const pageName = ((document.querySelector('h1') || {}).textContent || document.title.split('｜')[0]).trim();

  function show(card) {
    const h = ((card.querySelector('h3') || {}).textContent || '').trim();
    const region = card.querySelector('.cd-region');
    $('#cdx-t').textContent = h;
    $('.cdx-r').textContent = region ? region.textContent.trim() : pageName;
    const b = $('.cdx-b');
    b.innerHTML = '';
    const more = card.querySelector('template.cd-more');
    if (more) {
      b.appendChild(more.content.cloneNode(true));
    } else {
      card.querySelectorAll(':scope > .cd-chips, :scope > .cd-desc, :scope > .cd-note').forEach(n => b.appendChild(n.cloneNode(true)));
    }
    const links = [...card.querySelectorAll('.cd-btns a')];
    if (links.length) {
      const wrap = document.createElement('div');
      wrap.className = 'cdx-links';
      links.forEach(a => { const c = a.cloneNode(true); c.className = ''; wrap.appendChild(c); });
      b.appendChild(wrap);
    }
    const msg = `你好，我想了解「${pageName}」：${h}\n我的情況：`;
    $('.cdx-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    $('.cdx-em').href = `mailto:${EMAIL}?subject=${encodeURIComponent(pageName + '｜' + h)}&body=${encodeURIComponent(msg)}`;
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }

  cards.forEach(card => {
    let bar = card.querySelector(':scope > .cd-btns');
    if (!bar) { bar = document.createElement('div'); bar.className = 'cd-btns'; card.appendChild(bar); }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cdx-btn cd-more-btn';
    btn.textContent = '詳情';
    btn.addEventListener('click', () => show(card));
    bar.appendChild(btn);
  });
  // 微信沒有網頁直達連結：點按鈕複製微信號（2026-12-23）
  document.addEventListener('click', async e => {
    const w = e.target.closest('[data-wx]');
    if (!w) return;
    let ok = true;
    try { await navigator.clipboard.writeText(WECHAT); } catch { ok = false; }
    const old = w.dataset.label || (w.dataset.label = w.textContent);
    w.textContent = ok ? '已複製微信號' : WECHAT;
    if (w.classList.contains('cdx-wx')) $('.cdx-wxt').textContent = ok ? '｜已複製 overseasus，到微信「添加朋友」貼上' : '｜微信號：overseasus';
    setTimeout(() => { w.textContent = old; }, 2500);
  });
  $('.cdx-x').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
})();

/* 手機卡頂：色標文字長時換到下一行，不把標題擠成直排 */
(() => {
  if (!document.querySelector('.cd .ap-v')) return;
  const X = 'html:root body:is(body,#otc-compact-layout) .cd ', s = document.createElement('style');
  s.id = 'cd-head-wrap';
  s.textContent = `@media(max-width:600px){${X}.cd-top:has(.ap-v),${X}.ap-top:has(.ap-v),${X}.ap-head:has(.ap-v){flex-wrap:wrap!important;gap:6px 8px!important}${X}.ap-v{white-space:normal!important;max-width:100%;box-sizing:border-box;line-height:1.45}${X}.ap-uni:has(+.ap-v){flex:1 1 auto;min-width:min(100%,9em)}}`;
  document.head.appendChild(s);
})();

/* 自動收納（2026-12-26）：開頁攤開超過 40 張卡的目錄，按分區收成一行，點開才出卡片。
   不改原有篩選腳本：先讓頁面自己決定哪些卡符合，再把過多的收起。結果 ≤12 張全部顯示；一區先顯示 9 張（手機 4 張）。已用 fold-directory 的頁（.cd.fd）不處理。 */
(() => {
  const LIMIT = 40, AUTO = 12, SM = matchMedia('(max-width:600px)').matches, FIRST = SM ? 4 : 6;
  let SHOW = SM ? 4 : 9; // 桌面按欄數取整行：四欄 8 張、三欄 9 張
  const X = 'html:root body:is(body,#otc-compact-layout) ';
  // 另一類頁：卡片分散在多個分區格子，合計超過 40 張時，每格先顯示 6 張（分區超過 10 個時 3 張）
  const grids = [...document.querySelectorAll('.country-study-grid,.wt-countries,.summer-hot-course-grid,.programme-grid,.uni-registry-grid,.gu-grid')];
  const plain = grids.reduce((n, g) => n + g.children.length, 0) > LIMIT - 13 ? grids.filter(g => g.children.length > (grids.length > 10 ? 4 : 8)) : [];
  const CAP = grids.length > 10 ? 3 : FIRST;
  const off = e => getComputedStyle(e).display === 'none';
  const dirs = [...document.querySelectorAll('.cd')].filter(r => !r.classList.contains('fd') && !r.hasAttribute('data-nofold') && r.querySelectorAll('.cd-card').length > LIMIT && [...r.querySelectorAll('.cd-card')].filter(c => !off(c)).length > LIMIT);
  if (!plain.length && !dirs.length) return;
  const css = document.createElement('style');
  css.id = 'cd-autofold';
  css.textContent = `@media screen{:is(html,#a#b#c#d) .cdf-hide{display:none!important}}
${X}.cd .cd-sec.cdf{grid-column:1/-1;position:relative;align-items:center!important;flex-wrap:nowrap!important;gap:10px!important;margin:0!important;padding:9px 34px 9px 12px!important;min-height:40px;box-sizing:border-box;border:1px solid #e4dcc8!important;border-radius:7px;background:#fff;scroll-margin-top:90px;min-width:0}
${X}.cd .cd-sec.cdf{display:flex}
${X}.cd .cd-sec.cdf strong{font-size:14px!important;font-weight:700;color:#1b263d;line-height:1.3}
${X}.cd .cd-sec.cdf>span,${X}.cd .cd-sec.cdf em{font-size:12px!important;font-style:normal}
${X}.cd .cd-sec.cdf[hidden]{display:none!important}
${X}.cd .cd-sec.cdf::after{content:none!important}
${X}.cd .cd-sec.cdf:hover{background:#fbf9f4}
${X}.cd .cd-sec.cdf.cdf-on{background:#f9f6ee}
${X}.cd .cd-sec.cdf strong{flex:none;max-width:60%}
${X}.cd .cd-sec.cdf>span{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#4b5563!important}
${X}.cd .cd-sec.cdf em{flex:none;margin-left:auto;color:#74333a!important;font-weight:600!important}
${X}.cd .cd-sec.cdf>button{position:absolute;inset:0;width:100%;height:100%;min-height:0;margin:0;padding:0;border:0;border-radius:7px;background:none;cursor:pointer}
${X}.cd .cd-sec.cdf>button::after{content:"";position:absolute;right:14px;top:50%;width:7px;height:7px;margin-top:-6px;border-right:1.5px solid #74333a;border-bottom:1.5px solid #74333a;transform:rotate(45deg)}
${X}.cd .cd-sec.cdf.cdf-on>button::after{transform:rotate(225deg);margin-top:-2px}
${X}.cd .cd-sec.cdf>button:focus-visible,${X}.cdf-more:focus-visible{outline:2px solid #526780;outline-offset:1px}
${X}.cdf-more{grid-column:1/-1;justify-self:start;width:auto!important;margin:0 0 8px;padding:7px 16px;border:1px solid #c8ced6;border-radius:5px;background:#eef0f3;color:#1b263d;font:inherit;font-size:12.5px!important;font-weight:600;cursor:pointer}
${X}:is(.cdf-more,.cdf-bar)[hidden]{display:none!important}
${X}.cdf-bar{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:12.5px;color:#4b5563}
${X}.cdf-bar span{font-size:12.5px!important}
${X}.cdf-all{width:auto!important;margin:0;padding:6px 14px;border:1px solid #74333a;border-radius:5px;background:#fff;color:#74333a;font:inherit;font-size:12.5px!important;font-weight:600;cursor:pointer}
${X}.cdf-all:hover{background:#74333a;color:#fff}
${X}.cdf-all:focus-visible{outline:2px solid #526780;outline-offset:1px}`;
  document.head.appendChild(css);
  const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  const label = c => { const h = c.querySelector('h3,h4'); if (!h) return ''; const n = [...h.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()); return (n || h).textContent.trim(); };
  const boxes = dirs.map(root => {
    const cards = [...root.querySelectorAll('.cd-card')], groups = [];
    const tabName = id => { const b = [...root.querySelectorAll('.cd-tab')].find(x => x.dataset.tab === id); return b ? b.textContent.replace(/[（(]?\d+[)）]?\s*項?$/, '').trim() : ''; };
    const add = (head, key) => { const g = { head, key, cards: [], open: false, all: false }; groups.push(g); return g; };
    if (root.querySelector('.cd-sec')) {
      let g = null;
      [...root.querySelectorAll('.cd-sec,.cd-card')].forEach(e => {
        if (e.classList.contains('cd-sec')) { g = add(e, e.dataset.sec); return; }
        const own = !g || !g.key || !e.dataset.sec || e.dataset.sec === g.key;
        if (!g || !own || (g.key && !e.dataset.sec && g.cards.some(c => c.dataset.sec))) { const last = groups[groups.length - 1]; (last && !last.head ? last : add(null)).cards.push(e); return; }
        g.cards.push(e);
      });
    } else {
      const by = new Map();
      cards.forEach(c => { const k = c.dataset.tab || ''; if (!by.has(k)) by.set(k, []); by.get(k).push(c); });
      const parent = cards[0].parentNode;
      if (by.size > 1 && cards.every(c => c.parentNode === parent)) by.forEach((cs, k) => {
        const h = mk('div', 'cd-sec'); h.dataset.cdfMade = ''; h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '3');
        h.append(mk('strong', '', tabName(k) || '其他'), mk('em')); parent.insertBefore(h, cs[0]);
        let at = h; cs.forEach(c => { at.after(c); at = c; });
        add(h, k).cards = cs;
      }); else add(null).cards = cards;
    }
    groups.forEach(g => {
      if (!g.cards.length) return;
      g.more = mk('button', 'cdf-more'); g.more.type = 'button'; g.more.hidden = true;
      g.cards[g.cards.length - 1].after(g.more);
      g.more.onclick = e => { e.stopPropagation(); g.all = true; paint(); };
      if (!g.head) return;
      g.head.classList.add('cdf');
      g.name = (g.head.querySelector('strong') || g.head).textContent.trim();
      if (!g.head.querySelector('span')) { g.peek = mk('span'); (g.head.querySelector('strong') || g.head.firstChild).after(g.peek); }
      g.btn = mk('button'); g.btn.type = 'button'; g.head.appendChild(g.btn);
      g.btn.onclick = e => { e.stopPropagation(); g.open = !g.open; if (!g.open) g.all = false; paint(); };
    });
    let live = new Map(), total = 0, sig = '', wide = false;
    // 總數與「全部展開」：讓人一眼看到還有多少張
    const bar = mk('div', 'cdf-bar'), msg = mk('span'), allBtn = mk('button', 'cdf-all'); allBtn.type = 'button'; bar.append(msg, allBtn);
    (groups[0].head || groups[0].cards[0]).before(bar);
    allBtn.onclick = e => { e.stopPropagation(); wide = !wide; groups.forEach((g, i) => { g.open = wide; g.all = wide; }); if (!wide) { sig = ''; read(); } else paint(); };
    function paint() {
      const few = total <= AUTO; let seen = 0;
      groups.forEach(g => {
        const v = live.get(g) || [], on = few || !g.head || g.open, cap = few || g.all ? Infinity : g.head ? SHOW : FIRST;
        g.cards.forEach(c => c.classList.remove('cdf-hide'));
        v.forEach((c, i) => c.classList.toggle('cdf-hide', !on || i >= cap));
        if (g.more) { const rest = on ? Math.max(0, v.length - cap) : 0; g.more.hidden = !rest; g.more.textContent = `再看 ${rest} 項`; }
        seen += v.filter(c => !c.classList.contains('cdf-hide')).length;
        if (!g.head) return;
        if ('cdfMade' in g.head.dataset) { g.head.hidden = !v.length; const m = g.head.querySelector('em'); if (m) m.textContent = v.length + ' 項'; }
        if (g.peek) g.peek.textContent = [...new Set(v.slice(0, 8).map(label).filter(Boolean))].slice(0, 5).join('、');
        g.head.classList.toggle('cdf-on', on);
        g.btn.setAttribute('aria-expanded', on); g.btn.setAttribute('aria-label', (on ? '收起' : '展開') + g.name);
      });
      bar.hidden = few; msg.textContent = `共 ${total} 項，現在顯示 ${seen} 項。點分區看更多。`; allBtn.textContent = wide ? '收回重點' : `全部展開 ${total} 項`; allBtn.setAttribute('aria-expanded', wide);
    }
    function read(first) {
      groups.forEach(g => g.cards.forEach(c => c.classList.remove('cdf-hide')));
      live = new Map(); total = 0; let s = '';
      groups.forEach((g, i) => { const v = g.cards.filter(c => !off(c)); live.set(g, v); total += v.length; if (v[0] && !SM) { const w = v[0].getBoundingClientRect().width; if (w) SHOW = v[0].parentNode.clientWidth / w > 3.6 ? 8 : 9; } if (v.length) s += i + ':' + v.length + ':' + g.cards.indexOf(v[0]) + ','; });
      if (s !== sig) { sig = s; const a = groups.filter(g => g.head && live.get(g).length); groups.forEach(g => { g.open = g.all = false; }); let n = 0; for (const g of a) { if (n >= (SM ? 6 : AUTO)) break; g.open = true; n += Math.min(SHOW, live.get(g).length); } wide = false; }
      paint();
    }
    return { root, read, reveal(t) {
      const g = groups.find(x => x.head && (x.head === t || x.head.contains(t)) || x.cards.some(c => c === t || c.contains(t)));
      if (!g) return false;
      if (!(live.get(g) || []).length) return false;
      g.open = true; if (g.head !== t && !(g.head && g.head.contains(t))) g.all = true; paint(); return true;
    } };
  });
  const lists = plain.map(grid => {
    const kids = [...grid.children], more = mk('button', 'cdf-more'); more.type = 'button'; grid.after(more);
    let all = false, sig = -1;
    const read = () => { kids.forEach(c => c.classList.remove('cdf-hide')); const v = kids.filter(c => !off(c)); if (v.length !== sig) { sig = v.length; all = false; } const cap = all || v.length <= CAP + 1 ? Infinity : CAP; v.forEach((c, i) => c.classList.toggle('cdf-hide', i >= cap)); more.hidden = cap === Infinity; more.textContent = `再看 ${v.length - CAP} 項`; };
    more.onclick = () => { all = true; read(); };
    return { root: grid, read, reveal(t) { if (!grid.contains(t)) return false; all = true; read(); return true; } };
  });
  const every = [...boxes, ...lists], refresh = () => every.forEach(b => b.read());
  const go = id => { let t; try { t = document.getElementById(decodeURIComponent(id)); } catch (e) { return; } if (t && every.some(b => b.reveal(t))) t.scrollIntoView({ block: 'start' }); };
  refresh();
  ['click', 'input', 'change'].forEach(k => document.addEventListener(k, e => {
    if (e.target.closest && e.target.closest('.cdf-more,.cdf-all,.cdf>button,.cdx-btn,.cd-more-btn')) return;
    const a = k === 'click' && e.target.closest && e.target.closest('a[href^="#"]');
    setTimeout(() => { refresh(); if (a && a.getAttribute('href').length > 1) go(a.getAttribute('href').slice(1)); }, 0);
    if (k === 'input') setTimeout(refresh, 260);
  }));
  addEventListener('hashchange', () => { refresh(); go(location.hash.slice(1)); });
  if (location.hash.length > 1) setTimeout(() => go(location.hash.slice(1)), 120);
})();
