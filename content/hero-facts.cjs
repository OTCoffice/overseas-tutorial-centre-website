// 服務頁 hero 右側四色帶：改為「重點數字」卡，點擊切換下方目錄對應頁籤（2026-12-03）
// facts: [{ tab, label, value, note }]，tab 必須是目錄頁籤名稱
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `<style id="hero-facts-css">
html:root body:is(body,#otc-compact-layout) #hero-facts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;align-content:stretch}
html:root body:is(body,#otc-compact-layout) #hero-facts>a{display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:6px!important;padding:14px 16px!important;min-height:0!important;text-decoration:none!important;color:#f9f6ee!important;transition:background .2s}
html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact){grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important;align-content:center!important;align-self:center!important;grid-auto-rows:auto!important;height:auto!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-compact:not(:has(>a:nth-child(5))){grid-template-columns:repeat(2,minmax(0,1fr))!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact) .hf-more{display:none!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact)>a{padding:10px 12px!important;gap:4px!important;justify-content:flex-start!important}
html:root body:is(body,#otc-compact-layout) #hero-facts>a::before{content:none!important;display:none!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-label{font-size:11px!important;line-height:1.4!important;font-weight:700!important;letter-spacing:.08em;color:rgba(249,246,238,.78)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value{font-family:inherit;font-size:12px!important;line-height:1.4!important;font-weight:700!important;color:#fff!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value .hf-count{font-size:inherit!important;font-weight:400!important;color:rgba(249,246,238,.82)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-note{font-size:11px!important;line-height:1.45!important;color:rgba(249,246,238,.82)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-points{display:block!important;margin:0!important;padding:0!important;list-style:none!important;font-size:12px!important;line-height:1.55!important;color:rgba(249,246,238,.9)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-points li{margin:0!important;padding:0 0 0 10px!important;position:relative;list-style:none!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-points li::before{content:"";position:absolute;left:0;top:.65em;width:4px;height:4px;border-radius:50%;background:#e8b84b}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-points{color:#3d4640!important;font-size:11px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-more{font-size:12px!important;line-height:1.4!important;color:#e8b84b!important;font-weight:700!important}
html:root body:is(body,#otc-compact-layout) #hero-facts>a:hover .hf-more,html:root body:is(body,#otc-compact-layout) #hero-facts>a:focus-visible .hf-more{text-decoration:underline}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite{grid-template-columns:repeat(4,minmax(0,1fr))!important;margin:12px 0 4px}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a{color:#29332e!important;border-left:4px solid #d7ad55;background:rgba(215,173,85,.14);border-radius:4px;padding:10px 12px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(2){border-left-color:#5b9a88;background:rgba(91,154,136,.14)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(3){border-left-color:#d85c3b;background:rgba(216,92,59,.12)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(4){border-left-color:#7e8faf;background:rgba(126,143,175,.16)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-label{color:#5d665f!important;font-size:11px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-value{color:#1b263d!important;font-size:16px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-note{color:#58615a!important;font-size:11px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-more{color:#74333a!important;font-size:11px!important}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-value{font-size:14px!important}}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value{font-size:12px!important}html:root body:is(body,#otc-compact-layout) #hero-facts>a{padding:10px 12px!important}}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite) .hf-value{font-size:11px!important;font-weight:600!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite)>a{border-left:0!important;position:relative!important;padding-left:14px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite)>a::before{content:""!important;display:block!important;position:absolute!important;left:0!important;top:12px!important;width:2px!important;height:11px!important;background:#ae9340!important;border-radius:1px}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite)>a:nth-child(4n+2)::before{background:#5b9a88!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite)>a:nth-child(4n+3)::before{background:#d85c3b!important}
html:root body:is(body,#otc-compact-layout) #hero-facts:not(.hf-lite)>a:nth-child(4n+4)::before{background:#7e8faf!important}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact){grid-template-columns:repeat(2,minmax(0,1fr))!important}html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact)>a{padding:8px 8px 8px 12px!important}html:root body:is(body,#otc-compact-layout) #hero-facts:is(:has(>a:nth-child(5)),.hf-compact)>a::before{top:10px!important}}
</style>`;

const JS = `<script>(()=>{const p=document.getElementById('hero-facts');if(!p)return;p.addEventListener('click',e=>{const a=e.target.closest('a[data-cd-tab]');if(!a){const h=e.target.closest('a[href^="#"]');const t=h&&document.getElementById(decodeURIComponent(h.getAttribute('href').slice(1)));if(t){if(t.style.display==='none'){const all=document.querySelector('.cd-tab[data-tab="all"]');if(all)all.click()}const x=t.closest('details');if(x)x.open=true;if(t.hidden){const r=document.querySelector('#em-reset');if(r)r.click()}e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',h.getAttribute('href'))}return}const d=document.getElementById('directory');if(!d)return;const b=[...d.querySelectorAll('.cd-tab')].find(x=>x.dataset.tab===a.dataset.cdTab);if(!b)return;e.preventDefault();b.click();d.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#directory')})})();</script>`;

const pts = f => (f.points && f.points.length) ? `<ul class="hf-points">${f.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
function heroFacts(html, facts, counts = {}) {
  if (html.includes('id="masters-filter"')) {
    html = html.replace('留學申請 · 專業陪跑', '留學申請 · 專業代辦');
    facts = facts.map(f => counts[f.tab] ? { ...f, count: counts[f.tab] + ' 項' } : f);
  }
  if (!facts.length) return html.replace(/<aside class="service-hero-panel(?: hf-compact)?"[^>]*>[\s\S]*?<\/aside>/, '');
  const items = facts.map(f => {
    const n = counts[f.tab];
    const more = n ? `看 ${n} 項 →` : '查看 →';
    if (f.href) return `<a href="${esc(f.href)}">${f.label ? `<span class="hf-label">${esc(f.label)}</span>` : ''}<strong class="hf-value">${esc(f.value)}${f.count ? `<span class="hf-count">（${esc(f.count)}）</span>` : ''}</strong><span class="hf-note">${esc(f.note)}</span>${pts(f)}<span class="hf-more">查看 →</span></a>`;
    return `<a href="#directory" data-cd-tab="${esc(f.tab)}">${f.label ? `<span class="hf-label">${esc(f.label)}</span>` : ''}<strong class="hf-value">${esc(f.value)}${f.count ? `<span class="hf-count">（${esc(f.count)}）</span>` : ''}</strong><span class="hf-note">${esc(f.note)}</span>${pts(f)}<span class="hf-more">${more}</span></a>`;
  }).join('');
  const re = /<aside class="service-hero-panel(?: hf-compact)?"[^>]*>[\s\S]*?<\/aside>/;
  const reLite = /<aside class="hf-lite" id="hero-facts"[^>]*>[\s\S]*?<\/aside>/;
  const cx = ' hf-compact'; // 2026-12-04：全站色塊統一緊湊款
  if (re.test(html)) html = html.replace(re, `<aside class="service-hero-panel${cx}" id="hero-facts" aria-label="重點數字">${items}</aside>`);
  else if (/<section class="otc-auto-hero"/.test(html)) {
    // 由 apply-page-hero 生成的統一 hero：四格放在 hero 右側
    html = html.replace(reLite, '').replace(/<aside class="service-hero-panel oah-facts(?: hf-compact)?"[^>]*>[\s\S]*?<\/aside>/, '');
    const aside = `<aside class="service-hero-panel oah-facts${cx}" id="hero-facts" aria-label="重點數字">${items}</aside>`;
    if (!/<div class="oah-in has-facts">/.test(html)) html = html.replace(/(<section class="otc-auto-hero"[^>]*>)<div class="oah-in">([\s\S]*?)<\/div>(<div class="oah-stripes")/, (m, a, b, c) => `${a}<div class="oah-in has-facts"><div class="oah-main">${b}</div></div>${c}`);
    html = html.replace(/(<div class="oah-in has-facts"><div class="oah-main">[\s\S]*?<\/div>)(<\/div><div class="oah-stripes")/, (m, a, c) => a + aside + c);
  }
  else {
    // 緊湊目錄頁（em-heading，無深色 hero）：在標題下加淺色四格
    const lite = `<aside class="hf-lite" id="hero-facts" aria-label="重點數字">${items}</aside>`;
    html = html.replace(reLite, '');
    const at = /(<header class="em-heading">[\s\S]*?<\/header>)/;
    if (!at.test(html)) throw Error('hero panel not found');
    html = html.replace(at, `$1${lite}`);
  }
  html = html.replace(/<style id="hero-facts-css">[\s\S]*?<\/style>/, '').replace(/<script>\(\(\)=>\{const p=document\.getElementById\('hero-facts'\)[\s\S]*?<\/script>/, '');
  return html.replace('</head>', CSS + '</head>').replace('</body>', JS + '</body>');
}

module.exports = { heroFacts };
