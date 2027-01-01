// OTC 卡片目錄格式（2026-11-25）：頁籤＋搜尋＋提示條＋卡片網格。
// 用法：const {renderCardDirectory}=require('./card-directory.cjs'); renderCardDirectory(json.directory)
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CSS = `<style>
.cd{max-width:1120px;margin:0 auto;padding:8px 20px 40px;font-size:14px;color:#1b263d}
.cd .cd-head h2{font-size:20px;margin:18px 0 4px;padding-left:10px;border-left:4px solid #74333a}
.cd .cd-head p{margin:0 0 14px;color:#6b6b6b;font-size:13px}
.cd .cd-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}
.cd .cd-tab{border:1px solid #d9cfb4;background:#fff;color:#1b263d;border-radius:999px;padding:6px 14px;font-size:13px;cursor:pointer}
.cd .cd-tab.on{background:#1b263d;color:#f9f6ee;border-color:#1b263d;box-shadow:inset 0 -2px 0 #ae9340}
.cd .cd-search{margin-left:auto;min-width:220px;border:1px solid #d9cfb4;border-radius:999px;padding:7px 14px;font-size:13px}
.cd .cd-tip{background:#f9f6ee;border-left:4px solid #ae9340;border-radius:8px;padding:10px 14px;font-size:13px;margin:0 0 14px}
.cd .cd-tip b{margin-right:6px;color:#74333a}
.cd .cd-grouphead{display:flex;justify-content:space-between;font-weight:700;font-size:13px;margin:6px 0 10px}
.cd .cd-grouphead span{font-weight:400;color:#6b6b6b}
.cd .cd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
html:root body:is(body,#otc-compact-layout) .cd .cd-sec{grid-column:1/-1;position:relative;display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:16px 0 0!important;padding:0 0 7px!important;border:0!important;box-shadow:none!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-sec::after{content:"";position:absolute;left:0;bottom:0;width:36px;height:1px;background:#ae9340}
html:root body:is(body,#otc-compact-layout) .cd .cd-sec strong{font-size:14px!important;font-weight:700;color:#1b263d;padding:0;border:0;line-height:1.3;font-family:inherit;letter-spacing:.04em}
html:root body:is(body,#otc-compact-layout) .cd .cd-sec span{font-size:12px!important;color:#7a808a}
html:root body:is(body,#otc-compact-layout) .cd .cd-sec em{margin-left:auto;font-style:normal;font-size:12px!important;font-weight:400;color:#8a8f98}
.cd .cd-card{border:1px solid #e4dcc8;border-top:3px solid #1b263d;border-radius:10px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:8px;scroll-margin-top:90px}
.cd .cd-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.cd .cd-region{font-size:11px;color:#7a7a7a}
.cd .cd-badge{font-size:11px;background:#74333a;color:#f9f6ee;border-radius:4px;padding:2px 7px;white-space:nowrap}
.cd .cd-card h3{font-size:15px;margin:0;line-height:1.4;color:#1b263d}
.cd .cd-chips{display:flex;flex-wrap:wrap;gap:6px}
.cd .cd-chips span{font-size:11px;background:#f9f6ee;color:#1b263d;border:1px solid #e4dcc8;border-radius:4px;padding:2px 7px}
.cd .cd-desc{margin:0;line-height:1.75;color:#3d3d3d;flex:1}
.cd .cd-desc a{color:#74333a}
.cd .cd-desc p{margin:0 0 8px}.cd .cd-desc p:last-child{margin:0}.cd .cd-desc ol,.cd-desc ul{margin:0;padding-left:20px}.cd .cd-desc table{width:100%;border-collapse:collapse;font-size:13px}.cd .cd-desc th,.cd-desc td{border:1px solid #e4dcc8;padding:7px;text-align:left;vertical-align:top}.cd .cd-desc th{background:#f9f6ee;color:#1b263d}.cd .cd-desc .btn{display:inline-block;margin:4px 0}
.cd .cd-wide{grid-column:1/-1}
.cd .cd-note{background:#f9f6ee;border:0;border-left:3px solid #ae9340;border-radius:6px;padding:7px 10px;font-size:12px;color:#5a5a5a;line-height:1.6}
.cd .cd-note b{color:#74333a;margin-right:4px}
.cd .cd-btns{display:flex;gap:8px}
.cd .cd-btns a,.cd .cd-btns a:visited{font-size:13px;text-decoration:none;border-radius:6px;padding:8px 10px;text-align:center}
.cd .cd-p{flex:1;background:#1b263d;color:#f9f6ee;border-bottom:2px solid #ae9340}
.cd .cd-s{border:1px solid #ae9340;color:#1b263d;background:#fff}
.cd .cd-foot{margin-top:18px;font-size:12px;color:#6b6b6b;line-height:1.8}
.cd .cd-foot a{color:#74333a}
.cd .cd-empty{display:none;color:#6b6b6b;padding:20px 0}
@media(max-width:900px){.cd .cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.cd .cd-grid{grid-template-columns:1fr}.cd .cd-search{margin-left:0;width:100%}}
</style>`;
const JS = `<script>(()=>{const r=document.querySelector('.cd');if(!r)return;let t='all';const q=r.querySelector('.cd-search'),cs=[...r.querySelectorAll('.cd-card')],e=r.querySelector('.cd-empty'),n=r.querySelector('.cd-count');function f(){const k=(q.value||'').trim().toLowerCase();let c=0;cs.forEach(x=>{const ok=(t==='all'||x.dataset.tab===t)&&(!k||(x.textContent + ' ' + (x.dataset.keywords || '')).toLowerCase().includes(k));x.style.display=ok?'':'none';if(ok)c++});e.style.display=c?'none':'block';n.textContent=c;r.querySelectorAll('.cd-sec').forEach(h=>{const v=cs.filter(x=>x.dataset.sec===h.dataset.sec&&x.style.display!=='none').length;h.style.display=v?'':'none';const m=h.querySelector('em');if(m)m.textContent=v+' 項'})}r.querySelectorAll('.cd-tab').forEach(b=>b.onclick=()=>{r.querySelectorAll('.cd-tab').forEach(y=>y.classList.remove('on'));b.classList.add('on');t=b.dataset.tab;f()});q.oninput=f;if(location.hash){const h=r.querySelector(location.hash);if(h)h.scrollIntoView()}})();</script><script src="/assets/cd-detail.js?v=20261226c" defer></script>`;
const btn = (b, cls) => b && b.href ? `<a class="${cls}" href="${esc(b.href)}"${/^https?:/.test(b.href) && !b.href.includes('overseasuk.com') ? ' rel="noopener" target="_blank"' : ''}>${esc(b.label)}</a>` : '';
const MINI_CSS = `<style id="otc-mini-cards">
html:root body:is(body,#otc-compact-layout) .cd .cd-grid{grid-template-columns:repeat(12,minmax(0,1fr))!important;gap:10px!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card{grid-column:span 4}
html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card.cd-wide{grid-column:1/-1}
html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card.cd-mini{grid-column:span 3;padding:8px 10px!important;min-height:0!important;gap:2px!important;border-top-width:2px!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cd-top{margin:0!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cd-region{font-size:11px!important;color:#8a8f98}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini h3{font-size:14px!important;margin:1px 0 2px!important;line-height:1.3}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-loc{font-size:10.5px!important;line-height:1.4;color:#8a8f98}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini h3.cdm-zh{font-size:12.5px!important;line-height:1.35}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-en{font-family:Georgia,serif;font-size:10.5px!important;line-height:1.35!important;color:#74333a;margin:0 0 2px!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-prog{font-size:11px!important;line-height:1.45!important;color:#5b6472;margin:0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-facts{display:grid!important;grid-template-columns:auto 1fr;gap:1px 6px;margin:4px 0 0!important;padding:4px 6px!important;background:#fbf9f4;border-radius:3px;font-size:11px!important;line-height:1.5!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-facts dt{color:#8a8f98;font-weight:400;margin:0!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-facts dd{margin:0!important;color:#1b263d}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-facts dd.cdm-fee{color:#74333a;font-weight:700}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:5px}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot span{font-size:11px!important;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:3px;padding:0 5px;color:#1b263d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a.cdm-x{color:#1b263d;font-weight:600;margin-left:auto}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdm-foot a{font-size:11px!important;color:#74333a;text-decoration:none;white-space:nowrap;font-weight:600}
html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cd-btns,html:root body:is(body,#otc-compact-layout) .cd .cd-mini .cdx-btn{display:none!important}
@media(max-width:900px){html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card{grid-column:span 6}html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card.cd-mini{grid-column:span 4}}
@media(max-width:600px){html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card{grid-column:1/-1}html:root body:is(body,#otc-compact-layout) .cd .cd-grid>.cd-card.cd-mini{grid-column:span 6}}
</style>`;
function miniCard(c) {
  return `<article class="cd-card cd-mini" data-tab="${esc(c.tab)}"${c.group ? ` data-sec="${esc(c.group)}"` : ''}${c.id ? ` id="${esc(c.id)}"` : ''}${c.keywords ? ` data-keywords="${esc(c.keywords)}"` : ''}>
${c.loc ? `<div class="cd-top"><span class="cdm-loc">${esc(c.loc)}</span></div>` : `<div class="cd-top"><span class="cd-region">${esc(c.region)}</span></div>`}
<h3${c.zh ? ' class="cdm-zh"' : ''}>${esc(c.zh || c.title)}</h3>
${c.en ? `<p class="cdm-en">${esc(c.en)}</p>` : ''}<p class="cdm-prog">${esc(c.prog)}</p>
${c.facts?.length ? `<dl class="cdm-facts">${c.facts.map(([k, v, cls]) => `<dt>${esc(k)}</dt><dd${cls === 'fee' ? ' class="cdm-fee"' : ''}>${esc(v)}</dd>`).join('')}</dl>` : (c.fee || c.len || c.req) ? `<dl class="cdm-facts">${c.fee ? `<dt>學費</dt><dd class="cdm-fee">${esc(c.fee)}</dd>` : ''}${c.len ? `<dt>期程</dt><dd>${esc(c.len)}</dd>` : ''}${c.req ? `<dt>要求</dt><dd>${esc(c.req)}</dd>` : ''}</dl>` : ''}
<div class="cdm-foot"><span>${esc(c.tag || '')}</span>${c.xlink ? `<a class="cdm-x" href="${esc(c.xlink.href)}">${esc(c.xlink.label)}</a>` : ''}${c.mentor ? `<a class="cdm-m" href="${esc(c.mentor)}" target="_blank" rel="noopener">導師名錄</a>` : ''}${c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.hrefLabel || '官網 ↗')}</a>` : ''}</div>
</article>`;
}
function card(c) {
  if (c.mini) return miniCard(c);
  return `<article class="cd-card${c.wide ? ' cd-wide' : ''}${c.steps?.length ? ' cd-flow' : ''}" data-tab="${esc(c.tab)}"${c.keywords ? ` data-keywords="${esc(c.keywords)}"` : ''}${c.group ? ` data-sec="${esc(c.group)}"` : ''}${c.id ? ` id="${esc(c.id)}"` : ''}>
<div class="cd-top"><span class="cd-region">${esc(c.region)}</span>${c.badge ? `<span class="cd-badge">${esc(c.badge)}</span>` : ''}</div>
<h3>${esc(c.title)}</h3>
${c.chips?.length ? `<div class="cd-chips">${c.chips.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
<div class="cd-desc">${c.steps?.length ? require('./step-flow.cjs').renderSteps(c.steps) + (c.desc || '') : c.desc}</div>
${c.more ? `<template class="cd-more">${c.more}</template>` : ''}
${c.note ? `<div class="cd-note"><b>${esc(c.noteLabel || '提醒')}：</b>${c.note}</div>` : ''}
${c.primary || c.secondary || c.actions ? `<div class="cd-btns">${btn(c.primary, 'cd-p')}${btn(c.secondary, 'cd-s')}${(c.actions || []).map(a => btn(a, 'cd-s')).join('')}</div>` : ''}
</article>`;
}
function gridHtml(d, render = card) {
  if (!d.groups || !d.groups.length) return d.cards.map(render).join('\n');
  // keepUngrouped：只有部分頁籤分區時，未分組的卡按原次序排在分區前後
  const first = d.keepUngrouped ? d.cards.findIndex(c => c.group) : -1;
  const loose = (from, to) => d.keepUngrouped ? d.cards.slice(from, to).filter(c => !c.group).map(render).join('\n') + '\n' : '';
  return loose(0, first) + d.groups.map(g => {
    const cs = d.cards.filter(c => c.group === g.id);
    if (!cs.length) return '';
    return `<div class="cd-sec" data-sec="${esc(g.id)}" role="heading" aria-level="3"${g.anchor ? ` id="${esc(g.anchor)}"` : ''}><strong>${esc(g.label)}</strong>${g.desc ? `<span>${esc(g.desc)}</span>` : ''}<em>${cs.length} 項</em></div>\n` + cs.map(render).join('\n');
  }).join('\n') + loose(first);
}
function renderCardDirectory(d, { afterBar = '', script = JS, render } = {}) {
  const tabs = [{ id: 'all', label: '全部' }, ...(d.tabs || [])];
  return `${CSS}${d.cards.some(c => c.steps?.length) ? require('./step-flow.cjs').STEP_CSS : ''}${d.cards.some(c => c.mini) ? MINI_CSS : ''}<main class="cd" id="directory">
<div class="cd-head"><h2>${esc(d.title)}</h2>${d.subtitle ? `<p>${esc(d.subtitle)}</p>` : ''}</div>
<div class="cd-bar">${tabs.map((t, i) => `<button type="button" class="cd-tab${i ? '' : ' on'}" data-tab="${esc(t.id)}">${esc(t.label)}</button>`).join('')}<input class="cd-search" type="search" placeholder="${esc(d.searchPlaceholder || '搜尋關鍵詞')}" aria-label="搜尋"></div>
${afterBar}${d.tip ? `<div class="cd-tip"><b>${esc(d.tipLabel || '小貼士')}：</b>${d.tip}</div>` : ''}
<div class="cd-grouphead">${esc(d.groupTitle || '')}<span><span class="cd-count">${d.cards.length}</span> 項</span></div>
<div class="cd-grid">${gridHtml(d, render)}</div>
<p class="cd-empty">沒有符合的項目，換個關鍵詞試試。</p>
${d.footer ? `<div class="cd-foot">${d.footer}</div>` : ''}
</main>${script}`;
}
module.exports = { renderCardDirectory, renderCard: card };
