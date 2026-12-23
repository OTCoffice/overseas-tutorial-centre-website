// 訪學資助：content/visiting-fellowships.json → 分區卡片目錄＋hero 色塊（與分區一一對應）
const fs = require('fs'), path = require('path');
const { pageShell } = require('../site');
const { renderCardDirectory, renderCard } = require('../content/card-directory.cjs');
const { heroFacts } = require('../content/hero-facts.cjs');
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/visiting-fellowships.json'), 'utf8'));
const wa = 'https://wa.me/447947991572?text=' + encodeURIComponent('你好，我想諮詢國際訪學。\n目前職位或學位：\n研究方向：\n目標院校或計劃：');
const hero = `<section class="page-hero services-hero" data-share-image="${a.shareImageZh}?${a.socialImageVersion}" data-share-width="1200" data-share-height="600" aria-label="訪學資助"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 學術研究</div><h1>訪學資助</h1><h2>${a.stats.countries} 個國家和地區・${a.stats.total} 個計劃・持續更新</h2><p class="hero-sub">按地區、國家、專業查：資助、申請對象、截止日，附官方連結。</p><div class="actions"><a class="btn btn-primary" href="${wa}">立即諮詢</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel"></aside></div></div></section>`;
const st = require('../content/card-page-styles.cjs');
const crumb = '<nav class="mm-crumb" aria-label="麵包屑"><a href="/zh/services/visiting-scholar-support/" class="page-parent-link">訪問學者</a> / 訪學資助</nav>';
const esc = x => String(x ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ST = { open: '現可申請', check: '待查公告', closed: '本輪截止' };
// 計劃小卡：頂線及狀態標跟隨申請狀態；其他（申請要點、服務）用共用卡片
const render = c => !c.mini ? renderCard(c) : `<article class="cd-card cd-mini vf-${c.st}" data-tab="${c.tab}" data-sec="${esc(c.group)}" id="${esc(c.id)}" data-st="${c.st}" data-subj="${c.subj.join(' ')}" data-keywords="${esc(c.keywords)}">
<div class="cd-top"><span class="cdm-loc">${esc(c.loc)}</span><span class="vf-st">${ST[c.st]}</span></div>
<h3 class="cdm-zh">${esc(c.zh)}</h3>
<p class="cdm-en">${esc(c.en)}</p><p class="cdm-prog">${esc(c.prog)}</p>
<dl class="cdm-facts">${c.facts.map(([k, v, x]) => `<dt>${k}</dt><dd${x ? ` class="${x === 'fee' ? 'cdm-fee' : 'vf-d-' + x}"` : ''}>${esc(v)}</dd>`).join('')}</dl>
${c.hl ? `<p class="vf-hl"><b>重點：</b>${esc(c.hl)}</p>` : ''}<div class="cdm-foot"><a href="${esc(c.href)}" target="_blank" rel="noopener">官網 ↗</a></div>
</article>`;
const SK = Object.keys(a.subjects);
const matrix = `<div class="vf-mx"><table><caption>地區 × 專業，點數字直接篩選</caption><thead><tr><th scope="col">地區</th>${SK.map(k => `<th scope="col">${a.subjects[k]}</th>`).join('')}<th scope="col">合計</th></tr></thead><tbody>${a.matrix.map(m => `<tr><th scope="row">${m.label}</th>${SK.map(k => `<td>${m.counts[k] ? `<button type="button" data-t="${m.tab}" data-s="${k}" aria-label="${m.label}${a.subjects[k]} ${m.counts[k]} 項">${m.counts[k]}</button>` : '<span>–</span>'}</td>`).join('')}<td><button type="button" data-t="${m.tab}" data-s="" aria-label="${m.label}全部 ${m.total} 項"><b>${m.total}</b></button></td></tr>`).join('')}</tbody></table></div>`;
const filters = `<div class="vf-fl"><div class="vf-row" role="group" aria-label="專業"><span>專業</span><button type="button" class="on" data-s="">全部專業</button>${SK.map(k => `<button type="button" data-s="${k}">${a.subjects[k]}</button>`).join('')}</div><div class="vf-row" role="group" aria-label="狀態"><span>狀態</span><button type="button" class="on" data-f="">全部狀態</button>${Object.entries(ST).map(([k, v]) => `<button type="button" data-f="${k}">${v}</button>`).join('')}</div><div class="vf-row vf-co" role="group" aria-label="國家"><span>國家</span></div></div>`;
const P = 'html:root body:is(body,#otc-compact-layout) .cd ';
const vcss = '<style id="vf-css">' + [
  '.vf-mx{overflow-x:auto;margin:0 0 12px;border:1px solid #e4dcc8;border-radius:6px;background:#fff}',
  '.vf-mx table{width:100%;border-collapse:collapse;margin:0!important;font-size:12px!important}',
  '.vf-mx caption{text-align:left;padding:7px 10px;font-size:12px!important;color:#6b6b6b;background:#fbf9f4}',
  '.vf-mx :is(th,td){padding:4px 6px!important;text-align:center!important;border:0!important;border-top:1px solid #efe8d8!important;font-size:12px!important;white-space:nowrap;background:none!important;color:#1b263d!important}',
  '.vf-mx thead th{font-weight:600;background:#f9f6ee!important}',
  '.vf-mx :is(thead th:first-child,tbody th){text-align:left!important;font-weight:600;position:sticky;left:0;background:#f9f6ee!important}',
  '.vf-mx td span{color:#b9b3a4}',
  '.vf-mx button{min-width:34px;min-height:24px;padding:1px 6px;border:0;border-radius:4px;background:transparent;color:#74333a;font:inherit;cursor:pointer}',
  '.vf-mx button:hover{background:#f7efef}.vfx .vf-mx button.on{background:#1b263d;color:#f9f6ee}',
  '.vf-fl{display:grid;gap:6px;margin:0 0 12px}',
  '.vf-row{display:flex;flex-wrap:wrap;gap:5px;align-items:center}',
  '.vf-row>span{font-size:12px!important;color:#6b6b6b;margin-right:4px}',
  '.vf-row button{border:1px solid #d9cfb4;background:#fff;color:#1b263d;border-radius:4px;padding:3px 9px;font-size:12px!important;line-height:1.5;cursor:pointer}',
  '.vf-row button.on{background:#74333a;border-color:#74333a;color:#fff}',
  '.vf-row:not(:has(button)){display:none}',
  '.vf-st{font-size:10.5px!important;line-height:1.5;padding:0 6px;border-radius:3px;white-space:nowrap;color:#5b6472;background:#eef0f3}',
  '.vf-open .vf-st{color:#fff;background:#2f6b4f}.vfx .vf-closed .vf-st{color:#74333a;background:#f7efef}',
  '.cd-card.vf-open{border-top-color:#2f6b4f!important}', '.cd-card.vf-closed{border-top-color:#b98f92!important}', '.cd-card.vf-check{border-top-color:#7e8faf!important}',
  '.cd-mini .cdm-facts{margin-bottom:4px!important}.vfx .cd-mini .cdm-facts dt{white-space:nowrap}',
  '.cdm-facts dd.vf-d-open{color:#2f6b4f!important;font-weight:700}', '.cdm-facts dd.vf-d-closed{color:#74333a!important}',
  '.vf-hl{margin:0 0 4px!important;font-size:11px!important;line-height:1.55!important;color:#3d3d3d}', '.vf-hl b{color:#74333a}',
  '.cd-mini .cdm-foot{margin-top:auto!important;justify-content:flex-end}',
].map(r => r.split('.vfx ').map((x, i) => (i ? P : P) + x).join('')).join('\n').replace(/\}(\.vf-mx button:hover)/g, '}' + P + '$1') + '\n@media(max-width:600px){' + P + '.cd-grid>.cd-card.cd-mini.cd-card{grid-column:1/-1!important}}</style>';
const vjs = `<script>(()=>{const r=document.querySelector('.cd');if(!r)return;const $=s=>[...r.querySelectorAll(s)],cs=$('.cd-card'),q=r.querySelector('.cd-search'),tb=$('.cd-tab'),fl=r.querySelector('.vf-fl'),co=r.querySelector('.vf-co'),mx=r.querySelector('.vf-mx'),secs=$('.cd-sec');let t='uk',s='',f='',c='';
const sec=x=>x.dataset.sec;
function countries(){co.querySelectorAll('button').forEach(b=>b.remove());if(['all','uk','us','ca','prep'].includes(t))return;const g=secs.filter(h=>h.dataset.sec.startsWith(t+'-'));[['','全部國家'],...g.map(h=>[h.dataset.sec,h.querySelector('strong').textContent])].forEach(([k,l])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.dataset.c=k;co.append(b)})}
function draw(){const k=(q.value||'').trim().toLowerCase(),m={};let n=0;cs.forEach(x=>{const d=x.dataset,ok=(k||t==='all'||d.tab===t)&&(!s||(d.subj||'').split(' ').includes(s))&&(!f||d.st===f)&&(!c||d.sec===c)&&(!k||(x.textContent+' '+(d.keywords||'')).toLowerCase().includes(k));x.style.display=ok?'':'none';if(ok){n++;m[d.sec]=(m[d.sec]||0)+1}});
secs.forEach(h=>{const v=m[h.dataset.sec]||0;h.style.display=v?'':'none';h.querySelector('em').textContent=v+' 項'});r.querySelectorAll('.otc-section').forEach(h=>h.style.display=(t==='all'||k)?'':'none');
r.querySelector('.cd-count').textContent=n;r.querySelector('.cd-empty').style.display=n?'none':'block';
const on=(b,v)=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)};tb.forEach(b=>on(b,b.dataset.tab===t));fl.querySelectorAll('[data-s]').forEach(b=>on(b,b.dataset.s===s));fl.querySelectorAll('[data-f]').forEach(b=>on(b,b.dataset.f===f));co.querySelectorAll('button').forEach(b=>on(b,b.dataset.c===c));mx.querySelectorAll('button').forEach(b=>on(b,b.dataset.t===t&&b.dataset.s===s));fl.style.display=t==='prep'&&!k?'none':''}
function tab(v){t=v;c='';if(t==='prep'){s='';f=''}countries();draw()}
tb.forEach(b=>b.onclick=()=>tab(b.dataset.tab));
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('s' in b.dataset)s=b.dataset.s;else if('f' in b.dataset)f=b.dataset.f;else c=b.dataset.c;draw()});
mx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;s=b.dataset.s;f='';q.value='';tab(b.dataset.t);r.querySelector('.cd-bar').scrollIntoView({behavior:'smooth',block:'start'})});
q.oninput=draw;let h=null;try{h=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}
const hc=h&&(h.classList.contains('cd-card')?h:h.classList.contains('cd-sec')?cs.find(x=>sec(x)===h.dataset.sec):null);tab(hc?hc.dataset.tab:'uk');if(hc)h.scrollIntoView()})();</script><script src="/assets/cd-detail.js?v=20261130b" defer></script>`;
const dirHtml = renderCardDirectory(a.directory, { render, script: vjs, afterBar: filters }).replace('<div class="cd-bar">', matrix + '<div class="cd-bar">');
const body = hero + `<main id="directory">${crumb}${st.apHead(dirHtml)}</main>`;
let html = pageShell({ title: a.titleZh, current: 'services', bodyClass: 'visiting-fellowships-page', lang: 'zh-Hant', locale: 'zh', path: a.route, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion, imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: '訪學資助', body });
const GRAY = fs.readFileSync(path.join(__dirname, '../content/cd-graybar.css.html'), 'utf8');
if (!html.includes('<style id="cd-graybar">')) html = html.replace('</head>', GRAY + '</head>');
html = html.replace('</head>', st.apcss + st.rulecss + vcss + '<style>.mm-crumb{max-width:1180px;margin:14px auto 0;padding:0 20px;font-size:12px;color:#5b6675}.mm-crumb a{color:#174f68}</style></head>').replace(/<a class="page-parent-link" href="[^"]*">/, '<a class="page-parent-link" href="/zh/services/visiting-scholar-support/">');
const d = a.directory, counts = {};
for (const c of d.cards) counts[c.tab] = (counts[c.tab] || 0) + 1;
html = heroFacts(html, d.heroTabs.map(g => ({ tab: g.tab, count: `${counts[g.tab]} 項`, value: g.label, note: g.note })), counts);
const out = path.join(__dirname, '..', a.file);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('ok', a.route, d.cards.length, 'cards');
// 搜尋、全站目錄、sitemap（單頁定向更新）
const root = path.resolve(__dirname, '..');
const entry = { type: 'Page', title: a.titleZh, url: a.route, desc: a.summaryZh };
for (const f of ['zh/search/index.html', 'search/index.html']) {
  const p = path.join(root, f), h = fs.readFileSync(p, 'utf8');
  const re = /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/, m = h.match(re);
  if (!m) throw Error('search data missing ' + f);
  const rows = JSON.parse(m[2]), i = rows.findIndex(r => r.url === a.route);
  if (i < 0) rows.unshift(entry); else rows[i] = { ...rows[i], ...entry };
  fs.writeFileSync(p, h.replace(re, (_, s, b, e) => s + JSON.stringify(rows).replace(/</g, '\\u003c') + e));
}
const dir = path.join(root, 'zh/site-directory/index.html'); let dd = fs.readFileSync(dir, 'utf8');
if (!dd.includes('href="' + a.route + '"')) { const mk = '<ul class="directory-list">'; if (!dd.includes(mk)) throw Error('directory list missing'); dd = dd.replace(mk, mk + '<li data-directory-row><a href="' + a.route + '">訪學資助</a><small>中文內容</small></li>'); fs.writeFileSync(dir, dd); }
const sm = path.join(root, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
const loc = `<url><loc>https://overseasuk.com${a.route}</loc></url>`;
if (!s.includes(loc)) { s = s.replace('</urlset>', `  ${loc}\n</urlset>`); fs.writeFileSync(sm, s); }
console.log('Updated search, directory and sitemap.');
