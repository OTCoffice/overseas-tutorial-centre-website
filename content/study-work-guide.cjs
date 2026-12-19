// Page-specific reading sections. The existing course directory remains accessible below.
const data = require('./study-work-guides.json');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function section(route) {
  const g = data[route];
  const rows = g.rows.map(({title,text,links}) =>
    `<div class="swg-row"><dt>${esc(title)}</dt><dd><p>${esc(text)}</p><div class="swg-links">${links.map(([label,url]) =>
      `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div></dd></div>`
  ).join('\n');
  return `<details class="swg" id="${esc(g.id)}">
<summary><span>${esc(g.title)}</span></summary>
<div class="swg-content"><p class="swg-intro">${esc(g.intro)}</p>
<dl>${rows}</dl>
<p class="swg-note">${esc(g.note)}</p>
<a class="swg-jump" href="#${esc(g.target)}">${esc(g.jump)} ↓</a></div></details>
<script>(()=>{const block=document.getElementById('${g.id}');function reveal(){if(location.hash==='#'+block.id){block.open=true;block.scrollIntoView({block:'start'})}}reveal();window.addEventListener('hashchange',reveal);document.addEventListener('click',e=>{if(e.target.closest('a[href="#'+block.id+'"]'))block.open=true})})();</script>`;
}
function addGuide(html,route){
  if(!html.includes('<main '))throw Error('Missing main for '+route);
  const marker='<link rel="stylesheet" href="/assets/study-work-guide.css?v=20261219b">';
  html=html.replace('留學申請 · 專業陪跑 · 雙語學習','留學申請 · 專業代辦 · 雙語學習');
  if(!html.includes('class="swg"'))html=html.replace(/<main [^>]+>/,m=>m+'\n'+section(route)+'\n');
  if(!html.includes('study-work-guide.css'))html=html.replace('</head>',marker+'\n</head>');
  if(!html.includes('id="otc-legal-note"'))html=html.replace('<div class="page-utility-bar"', '<p class="otc-legal-note" id="otc-legal-note" style="max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:12px;color:#536173">海外督導提供升學規劃及前期資料整理。正式移民申請及法律代理由合資格律師或持牌移民顧問處理，海外督導不提供法律意見。</p>\n<div class="page-utility-bar"');
  return html;
}
module.exports={addGuide,section};
