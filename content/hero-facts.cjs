// 服務頁 hero 右側四色帶：改為「重點數字」卡，點擊切換下方目錄對應頁籤（2026-12-03）
// facts: [{ tab, label, value, note }]，tab 必須是目錄頁籤名稱
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `<style id="hero-facts-css">
html:root body:is(body,#otc-compact-layout) #hero-facts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;align-content:stretch}
html:root body:is(body,#otc-compact-layout) #hero-facts>a{display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:6px!important;padding:14px 16px!important;min-height:0!important;text-decoration:none!important;color:#f9f6ee!important;transition:background .2s}
html:root body:is(body,#otc-compact-layout) #hero-facts>a::before{content:none!important;display:none!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-label{font-size:12px!important;line-height:1.4!important;font-weight:700!important;letter-spacing:.08em;color:rgba(249,246,238,.78)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value{font-family:"Noto Serif TC",serif;font-size:24px!important;line-height:1.2!important;font-weight:900!important;color:#fff!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-note{font-size:12px!important;line-height:1.45!important;color:rgba(249,246,238,.82)!important}
html:root body:is(body,#otc-compact-layout) #hero-facts .hf-more{font-size:12px!important;line-height:1.4!important;color:#e8b84b!important;font-weight:700!important}
html:root body:is(body,#otc-compact-layout) #hero-facts>a:hover .hf-more,html:root body:is(body,#otc-compact-layout) #hero-facts>a:focus-visible .hf-more{text-decoration:underline}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite{grid-template-columns:repeat(4,minmax(0,1fr))!important;margin:12px 0 4px}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a{color:#29332e!important;border-left:4px solid #d7ad55;background:rgba(215,173,85,.14);border-radius:4px;padding:10px 12px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(2){border-left-color:#5b9a88;background:rgba(91,154,136,.14)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(3){border-left-color:#d85c3b;background:rgba(216,92,59,.12)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite>a:nth-child(4){border-left-color:#7e8faf;background:rgba(126,143,175,.16)}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-label{color:#5d665f!important;font-size:11px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-value{color:#1b263d!important;font-size:19px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-note{color:#58615a!important;font-size:11px!important}
html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-more{color:#74333a!important;font-size:11px!important}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}html:root body:is(body,#otc-compact-layout) #hero-facts.hf-lite .hf-value{font-size:16px!important}}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value{font-size:19px!important}html:root body:is(body,#otc-compact-layout) #hero-facts>a{padding:10px 12px!important}}
</style>`;

const JS = `<script>(()=>{const p=document.getElementById('hero-facts');if(!p)return;p.addEventListener('click',e=>{const a=e.target.closest('a[data-cd-tab]');if(!a){const h=e.target.closest('a[href^="#"]');const t=h&&document.getElementById(decodeURIComponent(h.getAttribute('href').slice(1)));if(t){const x=t.closest('details');if(x)x.open=true;if(t.hidden){const r=document.querySelector('#em-reset');if(r)r.click()}e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',h.getAttribute('href'))}return}const d=document.getElementById('directory');if(!d)return;const b=[...d.querySelectorAll('.cd-tab')].find(x=>x.dataset.tab===a.dataset.cdTab);if(!b)return;e.preventDefault();b.click();d.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#directory')})})();</script>`;

function heroFacts(html, facts, counts = {}) {
  if (!facts.length) return html.replace(/<aside class="service-hero-panel"[^>]*>[\s\S]*?<\/aside>/, '');
  const items = facts.map(f => {
    const n = counts[f.tab];
    const more = n ? `看 ${n} 項 →` : '查看 →';
    if (f.href) return `<a href="${esc(f.href)}"><span class="hf-label">${esc(f.label)}</span><strong class="hf-value">${esc(f.value)}</strong><span class="hf-note">${esc(f.note)}</span><span class="hf-more">查看 →</span></a>`;
    return `<a href="#directory" data-cd-tab="${esc(f.tab)}"><span class="hf-label">${esc(f.label)}</span><strong class="hf-value">${esc(f.value)}</strong><span class="hf-note">${esc(f.note)}</span><span class="hf-more">${more}</span></a>`;
  }).join('');
  const re = /<aside class="service-hero-panel"[^>]*>[\s\S]*?<\/aside>/;
  const reLite = /<aside class="hf-lite" id="hero-facts"[^>]*>[\s\S]*?<\/aside>/;
  if (re.test(html)) html = html.replace(re, `<aside class="service-hero-panel" id="hero-facts" aria-label="重點數字">${items}</aside>`);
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
