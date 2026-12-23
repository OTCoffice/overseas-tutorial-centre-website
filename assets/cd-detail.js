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
