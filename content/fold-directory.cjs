// 收納式目錄（2026-12-26 使用者要求：卡片多的頁不可一次全部湧出）
// 開頁只顯示精選卡＋按國家收成一行；點開一國才出卡片；篩選後各國只顯示符合的項數，結果 ≤12 項才自動展開；一國超過 9 張先顯示 9 張。
// 用法：renderFoldDirectory({title,subtitle,areas:[{id,label,desc}],picks:[{id,tag,why}],rows,today})；rows 欄位見 content/visual-communication.json
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const X = 'html:root body:is(body,#otc-compact-layout) .cd.fd ';
const CSS = `<style id="fold-directory">
${X}{max-width:1180px;margin:0 auto;padding:8px 20px 32px;font-size:13px;color:#1b263d}
${X}[hidden]{display:none!important}
${X}.fd-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:18px 0 8px!important;padding:0 0 6px!important;position:relative;border:0!important}
${X}.fd-h::after{content:"";position:absolute;left:0;bottom:0;width:36px;height:1px;background:#ae9340}
${X}.fd-h h2,${X}.fd-h h3{font-size:15px!important;font-weight:700;line-height:1.35;margin:0!important;padding:0!important;border:0!important;color:#1b263d;letter-spacing:.03em}
${X}.fd-h h3{font-size:14px!important}
${X}.fd-h span{font-size:12px!important;color:#5b6675}
${X}.fd-h em{margin-left:auto;font-style:normal;font-size:12px!important;color:#5b6675}
${X}.fd-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#f9f6ee;border:1px solid #e4dcc8;border-radius:8px;padding:10px 12px;margin:10px 0 4px}
${X}.fd-set{display:flex;flex-wrap:wrap;gap:5px;align-items:center;border:0;padding:0;margin:0;min-width:0}
${X}.fd-set>b,${X}.fd-set>label{font-size:12px!important;font-weight:600;color:#5b6675;margin-right:2px}
${X}.cd-tab{border:1px solid #d9cfb4;background:#fff;color:#1b263d;border-radius:5px;padding:4px 10px;min-height:28px;font:inherit;font-size:12.5px!important;line-height:1.4;cursor:pointer}
${X}.cd-tab.on{background:#1b263d;color:#fff;border-color:#1b263d;box-shadow:none}
${X}.fd-bar select{height:30px;border:1px solid #d9cfb4;border-radius:5px;background:#fff;color:#1b263d;font:inherit;font-size:12.5px!important;padding:2px 6px}
${X}.fd-bar input.cd-search{width:150px!important;margin-left:0!important;border-radius:5px}
${X}.fd-reset{border:0;background:none;color:#74333a;font:inherit;font-size:12.5px!important;text-decoration:underline;cursor:pointer;padding:4px}
${X}.fd-status{font-size:12.5px!important;color:#4b5563;margin:8px 0 0!important}
${X}.fd-status b{color:#74333a}
${X}.fd-tip{font-size:12.5px!important;color:#364152;background:#f9f6ee;border-radius:6px;padding:7px 11px;margin:8px 0 0!important;line-height:1.6}
${X}.fd-tip b{color:#74333a}
${X}.fd-top i{display:block;height:0;scroll-margin-top:110px}
${X}.fd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0}
${X}.cd-card{border:1px solid #e4dcc8;border-top:2px solid #1b263d;border-radius:7px;background:#fff;padding:10px 11px!important;display:flex;flex-direction:column;gap:2px;min-height:0!important;scroll-margin-top:90px}
${X}.fd-top{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;color:#5b6675;line-height:1.4}
${X}.fd-top span{font-size:11px!important}
${X}.fd-top b{flex:none;background:#74333a;color:#fff;font-size:11px!important;font-weight:700;padding:1px 7px;border-radius:3px}
${X}.fd-top b.fd-pg{background:#1b263d}
${X}.cd-card h3,${X}.cd-card h4{font-size:14px!important;font-weight:700;line-height:1.35;margin:2px 0 0!important;padding:0!important;border:0!important;color:#1b263d}
${X}.fd-en{font-family:Georgia,serif!important;font-size:11.5px!important;color:#74333a!important;line-height:1.35;margin:0!important}
${X}.fd-prog{font-size:12px!important;color:#364152;line-height:1.45;margin:4px 0 0!important}
${X}.fd-facts{display:grid;grid-template-columns:auto 1fr;gap:1px 8px;margin:6px 0 8px!important;padding:6px 8px;background:#f7f5ef;border-radius:5px;line-height:1.5}
${X}.fd-facts dt{font-size:12px!important;color:#5b6675;white-space:nowrap}
${X}.fd-facts dd{font-size:12px!important;margin:0!important;color:#1b263d;overflow-wrap:anywhere}
${X}.fd-facts dd.fd-fee{font-weight:700;color:#74333a}
${X}.fd-facts dd small{display:block;font-size:11px!important;font-weight:400;color:#5b6675}
${X}.fd-why{font-size:12px!important;line-height:1.55;color:#364152;margin:0 0 8px!important}
${X}.cd-btns a.fd-fee-b,${X}.cd-btns a.fd-fee-b:visited{background:#b5272d!important;color:#fff!important;font-weight:700}
${X}.cd-btns a.fd-free-b,${X}.cd-btns a.fd-free-b:visited{background:#2f6b4f!important;color:#fff!important;font-weight:700}
${X}.fd-c{border:1px solid #e4dcc8;border-radius:7px;background:#fff;margin:0 0 6px;scroll-margin-top:90px}
${X}.fd-c>summary{display:grid;grid-template-columns:68px 96px 108px minmax(0,1fr) 12px;gap:8px;align-items:center;padding:9px 12px;cursor:pointer;list-style:none;font-size:12.5px!important}
${X}.fd-c>summary::-webkit-details-marker{display:none}
${X}.fd-c>summary::after{content:"";width:7px;height:7px;border-right:1.5px solid #74333a;border-bottom:1.5px solid #74333a;transform:rotate(45deg);justify-self:end;margin-top:-4px}
${X}.fd-c[open]>summary::after{transform:rotate(225deg);margin-top:4px}
${X}.fd-c>summary:hover{background:#fbf9f4}
${X}.fd-c[open]>summary{background:#f9f6ee;border-bottom:1px solid #e4dcc8}
${X}.fd-c>summary b{font-size:14px!important}
${X}.fd-c>summary .fd-n{color:#5b6675}
${X}.fd-c>summary .fd-r{color:#74333a;font-weight:600}
${X}.fd-c>summary .fd-s{color:#4b5563;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${X}.fd-c>.fd-grid{padding:10px}
${X}.fd-more{display:block;margin:0 10px 10px;padding:7px 14px;border:1px solid #c8ced6;border-radius:5px;background:#eef0f3;color:#1b263d;font:inherit;font-size:12.5px!important;font-weight:600;cursor:pointer}
${X}.fd-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;align-items:start}
${X}.fd-list>.fd-c{margin:0;min-width:0}
${X}.fd-list>.fd-c[open]{grid-column:1/-1}
${X}.fd-none{padding:16px 0;color:#4b5563}
${X}.fd-foot{font-size:12px!important;color:#5b6675;line-height:1.7;margin:14px 0 0!important}
${X}:is(button,summary,select,input,a):focus-visible{outline:2px solid #526780;outline-offset:1px}
@media(max-width:900px){${X}.fd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}${X}.fd-c>summary{grid-template-columns:84px 100px minmax(0,1fr) 14px}${X}.fd-c>summary .fd-s{display:none}}
@media(max-width:760px){${X}.fd-list{grid-template-columns:1fr}}
@media(max-width:600px){${X}{padding:8px 12px 28px}${X}.fd-grid{grid-template-columns:1fr}${X}.fd-picks .fd-grid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -12px;padding:0 12px 6px}${X}.fd-picks .cd-card{flex:0 0 78%;scroll-snap-align:center}${X}.fd-c>summary{grid-template-columns:minmax(0,1fr) auto 14px;gap:2px 10px;padding:8px 10px}${X}.fd-c>summary b{grid-column:1}${X}.fd-c>summary .fd-n{grid-column:2;grid-row:1}${X}.fd-c>summary .fd-r{grid-column:1/3;grid-row:2;font-size:12px!important}${X}.fd-c>summary::after{grid-column:3;grid-row:1/3}${X}.fd-h em{margin-left:0}}
</style>`;
const JS = `<script>(()=>{const r=document.querySelector('.cd.fd');if(!r)return;const $=(s,p=r)=>p.querySelector(s),$$=(s,p=r)=>[...p.querySelectorAll(s)];const M=9,A=12;const st={level:'all',dir:'all',area:'all',fee:'all',q:''};const cs=$$('.fd-c'),q=$('.cd-search'),fee=$('.fd-fee-s'),picks=$('.fd-picks'),status=$('.fd-status'),tip=$('.fd-tip'),reset=$('.fd-reset');let busy=false;
const hit=c=>(st.level==='all'||(c.dataset.level||'').split('|').includes(st.level))&&(st.dir==='all'||(c.dataset.dir||'').split('|').includes(st.dir))&&(st.area==='all'||c.dataset.area===st.area)&&(st.fee==='all'||c.dataset.band===st.fee)&&st.q.split(/\\s+/).every(w=>!w||(/^[a-z]/.test(w)?(' '+c.dataset.k.replace(/[^a-z0-9]+/g,' ')).includes(' '+w):c.dataset.k.includes(w)));
const paint=(d,all)=>{const v=$$('.cd-card',d).filter(c=>c._ok);$$('.cd-card',d).forEach(c=>c.hidden=!c._ok);if(!all)v.slice(M).forEach(c=>c.hidden=true);const b=$('.fd-more',d);b.hidden=all||v.length<=M;b.textContent='再看 '+(v.length-M)+' 項'};
const dirs=$('.fd-dirs');const run=()=>{if(dirs){dirs.hidden=st.level!==dirs.dataset.when;if(dirs.hidden&&st.dir!=='all'){st.dir='all';mark('dir')}}const on=st.level!=='all'||st.fee!=='all'||!!st.q,any=on||st.area!=='all';let n=0;const live=[];cs.forEach(d=>{let k=0;$$('.cd-card',d).forEach(c=>{c._ok=hit(c);if(c._ok)k++});n+=k;d.hidden=!k;$('.fd-n',d).textContent=on?'符合 '+k+' 項':d.dataset.n;paint(d);if(k)live.push(d)});busy=true;cs.forEach(d=>d.open=on&&n<=A&&n>0&&!d.hidden);busy=false;$$('.fd-area').forEach(s=>{const k=$$('.cd-card',s).filter(c=>c._ok).length;s.hidden=!k;$('.fd-h em',s).textContent=k+' 項'});picks.hidden=any;if(tip)tip.hidden=any;$('.fd-none').hidden=n>0;reset.hidden=!any;let miss=0;if(st.fee!=='all'){const f=st.fee;st.fee='0';cs.forEach(d=>$$('.cd-card',d).forEach(c=>{if(hit(c))miss++}));st.fee=f}status.innerHTML=any?'符合 <b>'+n+'</b> 項，分布在 '+live.length+' 個國家和地區'+(n>A?'。點國家看課程。':'。')+(miss?' 另有 '+miss+' 項未查到學費，未列入。':''):'先選條件，或直接點國家。'};
const mark=k=>$$('.cd-tab[data-kind="'+k+'"]').forEach(x=>{const y=x.dataset.tab===st[k];x.classList.toggle('on',y);x.setAttribute('aria-pressed',y)});$$('.cd-tab').forEach(b=>b.onclick=()=>{const k=b.dataset.kind;st[k]=b.dataset.tab;mark(k);run()});fee.onchange=()=>{st.fee=fee.value;run()};q.oninput=()=>{st.q=q.value.trim().toLowerCase();run()};
const clear=()=>{q.value='';fee.value='all';st.q='';st.fee='all';st.level=st.area=st.dir='all';['level','area','dir'].forEach(mark);run()};reset.onclick=clear;
cs.forEach(d=>{$('.fd-more',d).onclick=()=>paint(d,true);$(':scope>summary',d).addEventListener('click',()=>{if(d.open)return;cs.forEach(x=>{if(x!==d)x.open=false})})});
const go=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const t=document.getElementById(id);if(!t)return;const o=t.closest('.fd-c')||t.closest('details');if(t.matches('details:not(.fd-c)'))t.open=true;if(r.contains(t)){if(t.hidden||(o&&o.hidden))clear();if(o){cs.forEach(x=>x.open=x===o);if(t!==o)paint(o,true)}}else if(o)o.open=true;setTimeout(()=>t.scrollIntoView({block:'start'}),60)};
run();addEventListener('hashchange',go);go()})();</script>`;
const money = r => r.rmb ? `約人民幣 ${r.rmb < 1 ? '1 萬內' : (r.rmb >= 10 ? Math.round(r.rmb) : r.rmb) + ' 萬／年'}` : '';
const band = r => r.band || (r.rmb ? (r.rmb <= 5 ? 1 : r.rmb <= 15 ? 2 : r.rmb <= 25 ? 3 : 4) : 0);
const LV = { ug: '本科', pg: '碩士', both: '本碩', other: '銜接' };
const wa = r => 'https://wa.me/447947991572?text=' + encodeURIComponent(`你好，想諮詢：${r.zh} ${r.prog}\n目前學歷及專業：\n成績（滿分制）：\n英文成績：\n每年預算：`);
const LEVELS = { ug: 'ug', pg: 'pg', both: 'ug|pg', other: 'other' };
function facts(r) {
  if (r.rows) return r.rows.map(([k, v, x]) => `<dt>${esc(k)}</dt><dd${k === '學費' ? ' class="fd-fee"' : ''}>${esc(v)}${k === '學費' && money(r) ? `<small>${money(r)}</small>` : ''}</dd>`).join('');
  return `<dt>學費</dt><dd class="fd-fee">${esc(r.fee)}${money(r) ? `<small>${money(r)}</small>` : ''}</dd><dt>學制</dt><dd>${esc(r.len)}</dd><dt>要求</dt><dd>${esc(r.req)}</dd>`;
}
const autoMore = r => `<h4>${esc(r.zh)}｜${esc(r.prog)}</h4><ul><li>層次：${esc(r.levelText)}</li><li>學費：${esc(r.fee)}${money(r) ? `（${money(r)}，按 2026-12-25 匯率）` : ''}</li><li>學制：${esc(r.len)}</li><li>要求：${esc(r.req)}</li>${r.note ? `<li>${esc(r.note)}</li>` : ''}</ul><p class="cd-source">OTC 中文整理，學費核對：2026-12-25。標「第三方」的數字以官網為準。</p><ul><li><a href="${esc(r.url)}" target="_blank" rel="noopener">官方課程頁</a></li></ul>`;
// 可選欄位：facets（專業等，取代 level）、dirs（第二層篩選）、badge、rows（自訂小表）、more（詳情 HTML）、cta {label,href,free}、anchor（舊錨點）
function card(r, o = {}) {
  const h = o.pick ? 'h3' : 'h4', free = r.cta ? r.cta.free : r.free;
  return `<article class="cd-card" ${o.pick ? '' : `id="${r.id}" `}data-level="${esc(r.facets ? r.facets.join('|') : LEVELS[r.level])}"${r.dirs?.length ? ` data-dir="${esc(r.dirs.join('|'))}"` : ''} data-area="${r.area}" data-band="${band(r)}" data-k="${esc([r.zh, r.en, r.loc, r.prog, r.name, r.levelText, r.note, ...(r.facets || []), ...(r.dirs || [])].filter(Boolean).join(' ').toLowerCase())}">
<div class="fd-top"><span>${r.anchor && !o.pick ? `<i id="${esc(r.anchor)}"></i>` : ''}${esc(r.loc)}</span>${o.pick || r.badge || r.level ? `<b${!o.pick && (r.badge || r.level === 'pg') ? ' class="fd-pg"' : ''}>${esc(o.pick ? o.tag : r.badge || LV[r.level])}</b>` : ''}</div>
<${h}>${esc(r.zh)}</${h}><p class="fd-en" lang="en">${esc(r.en)}</p><p class="fd-prog">${esc(r.prog)}</p>
<dl class="fd-facts">${facts(r)}</dl>
${o.why ? `<p class="fd-why">${esc(o.why)}</p>` : ''}<template class="cd-more">${r.more || autoMore(r)}</template>
<div class="cd-btns"><a class="cd-s ${free ? 'fd-free-b' : 'fd-fee-b'}" href="${esc(r.cta ? r.cta.href : wa(r))}" target="_blank" rel="noopener">${esc(r.cta ? r.cta.label : free ? '免費代辦' : '評估報價')}</a></div></article>`;
}
function range(rs) {
  const v = rs.map(r => r.rmb).filter(Boolean).sort((a, b) => a - b); if (!v.length) return '學費看簡章';
  const f = x => x < 1 ? '1 萬內' : String(Math.round(x)), a = f(v[0]), b = f(v[v.length - 1]);
  if (a === b) return a === '1 萬內' ? '每年 1 萬內' : `每年約 ${a} 萬`;
  return `每年約 ${a.replace(' 萬內', '')}–${b} 萬`;
}
function country(rs, d) {
  const c = rs[0], names = [...new Set(rs.map(r => r.zh))], order = { ug: 0, both: 1, pg: 2, other: 3 };
  const none = x => !x.rmb && !x.band && /為準|見官網/.test(x.fee), list = [...rs].sort((a, b) => none(a) - none(b) || (order[a.level] || 0) - (order[b.level] || 0));
  const n = `${names.length} 所・${rs.length} 項`;
  return `<details class="fd-c" id="${d.prefix || 'catalogue-'}${c.country}" data-n="${n}"><summary><b>${esc(c.name)}</b><span class="fd-n">${n}</span><span class="fd-r">${range(rs)}</span><span class="fd-s">${esc(names.slice(0, 4).join('、'))}${names.length > 4 ? '等' : ''}</span></summary>${d.intro?.[c.country] || ''}<div class="fd-grid">${list.map(r => card(r)).join('\n')}</div><button type="button" class="fd-more" hidden></button></details>`;
}
function renderFoldDirectory(d) {
  const tab = (kind, id, label, on) => `<button type="button" class="cd-tab${on ? ' on' : ''}" data-kind="${kind}" data-tab="${id}" aria-pressed="${!!on}">${label}</button>`;
  const facet = d.facet || { label: '學歷', options: [['ug', '本科'], ['pg', '碩士'], ['other', '銜接']] };
  const areas = d.areas.map(a => {
    const rs = d.rows.filter(r => r.area === a.id), ids = [...new Set(rs.map(r => r.country))];
    const by = ids.map(i => rs.filter(r => r.country === i)).sort((x, y) => (d.order || []).indexOf(x[0].country) - (d.order || []).indexOf(y[0].country));
    return `<section class="fd-area" id="sec-${a.id}"><div class="fd-h"><h3>${a.label}</h3><span>${a.desc}</span><em>${rs.length} 項</em></div><div class="fd-list">${by.map(x => country(x, d)).join('\n')}</div></section>`;
  }).join('\n');
  const get = id => { const r = d.rows.find(x => x.id === id); if (!r) throw Error('pick missing ' + id); return r; };
  return CSS + `<main class="cd fd" id="directory"><span id="catalogue"></span><div class="fd-h"><h2>${d.title}</h2><span>${d.subtitle}</span></div>
<div class="fd-bar"><div class="fd-set" role="group" aria-label="${facet.label}"><b>${facet.label}</b>${tab('level', 'all', '全部', 1)}${facet.options.map(([i, l]) => tab('level', i, l)).join('')}</div>
<div class="fd-set" role="group" aria-label="地區"><b>地區</b>${tab('area', 'all', '全部', 1)}${d.areas.map(a => tab('area', a.id, a.label)).join('')}</div>
<div class="fd-set"><label for="fd-fee">每年學費</label><select id="fd-fee" class="fd-fee-s"><option value="all">不限</option><option value="1">人民幣 5 萬內</option><option value="2">5–15 萬</option><option value="3">15–25 萬</option><option value="4">25 萬以上</option></select></div>
${d.second ? `<div class="fd-set fd-dirs" data-when="${d.second.when}" role="group" aria-label="${d.second.label}" hidden><b>${d.second.label}</b>${tab('dir', 'all', '全部', 1)}${d.second.options.map(x => tab('dir', x, x)).join('')}</div>` : ''}
<input class="cd-search" type="search" placeholder="學校、城市、專業" aria-label="搜尋學校、城市或專業"><button type="button" class="fd-reset" hidden>清除條件</button></div>
<p class="fd-status" role="status" aria-live="polite">先選條件，或直接點國家。</p>
${d.tip ? `<p class="fd-tip"><b>${d.tip[0]}：</b>${d.tip[1]}</p>` : ''}<section class="fd-picks" id="schools"><div class="fd-h"><h3>精選院校</h3><span>${d.pickNote}</span><em>${d.picks.length} 項</em></div><div class="fd-grid">${d.picks.map(p => card(get(p.id), { pick: 1, tag: p.tag, why: p.why })).join('\n')}</div></section>
${areas}
<p class="fd-none" hidden>沒有符合的課程，放寬一個條件再試。</p>
<p class="fd-foot">${d.foot}</p></main>` + JS + '<script src="/assets/cd-detail.js?v=20261130b" defer></script>';
}
module.exports = { renderFoldDirectory };
