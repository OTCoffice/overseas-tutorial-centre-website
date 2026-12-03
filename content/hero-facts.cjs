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
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) #hero-facts .hf-value{font-size:19px!important}html:root body:is(body,#otc-compact-layout) #hero-facts>a{padding:10px 12px!important}}
</style>`;

const JS = `<script>(()=>{const p=document.getElementById('hero-facts');if(!p)return;p.addEventListener('click',e=>{const a=e.target.closest('a[data-cd-tab]');if(!a)return;const d=document.getElementById('directory');if(!d)return;const b=[...d.querySelectorAll('.cd-tab')].find(x=>x.dataset.tab===a.dataset.cdTab);if(!b)return;e.preventDefault();b.click();d.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#directory')})})();</script>`;

function heroFacts(html, facts, counts = {}) {
  if (!facts.length) return html.replace(/<aside class="service-hero-panel"[^>]*>[\s\S]*?<\/aside>/, '');
  const items = facts.map(f => {
    const n = counts[f.tab];
    const more = n ? `看 ${n} 項 →` : '查看 →';
    if (f.href) return `<a href="${esc(f.href)}"><span class="hf-label">${esc(f.label)}</span><strong class="hf-value">${esc(f.value)}</strong><span class="hf-note">${esc(f.note)}</span><span class="hf-more">查看 →</span></a>`;
    return `<a href="#directory" data-cd-tab="${esc(f.tab)}"><span class="hf-label">${esc(f.label)}</span><strong class="hf-value">${esc(f.value)}</strong><span class="hf-note">${esc(f.note)}</span><span class="hf-more">${more}</span></a>`;
  }).join('');
  const aside = `<aside class="service-hero-panel" id="hero-facts" aria-label="重點數字">${items}</aside>`;
  const re = /<aside class="service-hero-panel"[^>]*>[\s\S]*?<\/aside>/;
  if (!re.test(html)) throw Error('hero panel not found');
  html = html.replace(re, aside);
  html = html.replace(/<style id="hero-facts-css">[\s\S]*?<\/style>/, '').replace(/<script>\(\(\)=>\{const p=document\.getElementById\('hero-facts'\)[\s\S]*?<\/script>/, '');
  return html.replace('</head>', CSS + '</head>').replace('</body>', JS + '</body>');
}

module.exports = { heroFacts };
