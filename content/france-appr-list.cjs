// 法國學徒制頁：全國碩士學徒清單（一行一項，點開彈出卡片）
const fs=require('fs'),path=require('path');
const {meta,offers}=require('./france-alternance-catalogue.json');
const TODAY='2026-12-28';
const CATS=[
['市場與傳播',/marketing|vente|communication|commerce(?! internationa)|publicit|marque|digital business/],
['金融與會計',/finance|banque|monnaie|assurance|comptab|audit|contr[oô]le de gestion|patrimoine|actuar/],
['供應鏈與工業管理',/logistique|production|achat|supply|g[eé]nie industriel|qualit[eé]/],
['人力資源',/ressources humaines|gestion rh|travail et des organisations/],
['法律與公共事務',/droit|juris|notari|administration publique|sciences politiques|science politique/],
['資訊與數據',/informatique|donn[eé]es|data|num[eé]rique|r[eé]seaux|syst[eè]mes d.information|miage|cyber|intelligence artificielle|math[eé]mati/],
['工程與理科',/[eé]lectron|[eé]nergie|m[eé]canique|g[eé]nie|automat|physique|chimie|mat[eé]riaux|civil|a[eé]ro|terre|biolog|agri|aliment|t[eé]l[eé]com|ing[eé]nierie/],
['環境與城市',/environnement|territoir|urban|g[eé]ograph|am[eé]nagement|risques|architect|tourisme|transport/],
['健康、教育與體育',/sant[eé]|sport|activit[eé]s physiques|[eé]ducation|formation|psycholog|sociale/],
['語言、文化與人文',/langue|lettres|histoire|art|culture|cin[eé]ma|livre|humanit|sociolog|sciences sociales|design|patrimoine/],
['管理與創業',/manag|gestion|entrepre|administration|business|strat[eé]gi|[eé]conomie|programme grande|innovation|direction/],
['其他',/./]];
const cat=t=>{const s=t.toLowerCase().replace(/^\s*master\s*(mention)?\s*/,'');const head=s.split(/ parcours| - | \(/)[0];const hit=x=>CATS.slice(0,-1).find(c=>c[1].test(x));return (hit(head)||hit(s)||CATS[CATS.length-1])[0];};
const rows=offers.filter(o=>o.ends.slice().sort().pop()>=TODAY)
 .map(o=>[cat(o.title),o.title,o.city,o.institution,o.region,o.rncp||'',o.starts.slice().sort(),o.sources[0]||''])
 .sort((a,b)=>a[2].localeCompare(b[2],'fr')||a[1].localeCompare(b[1],'fr'));
const out=path.join(__dirname,'..','assets','data','france-apprenticeship-list.json');
fs.writeFileSync(out,JSON.stringify(rows));
const names=CATS.map(c=>c[0]);
module.exports=()=>`<section class="fa-list" id="masters" aria-label="碩士學徒項目清單">
<h2>碩士學徒項目 <span>${rows.length.toLocaleString('en-US')} 項</span></h2>
<p class="fa-note">全國學徒目錄 ${meta.checked} 查詢紀錄。點一行看詳情。開課期次不等於現在仍可報名，招生、語言、外籍受理及企業合約以院校確認為準。</p>
<input id="fa-q" type="search" aria-label="搜尋碩士學徒項目" placeholder="輸入城市、院校或法文專業名，如 Paris、finance">
<p id="fa-state" role="status">清單載入中…</p>
<div id="fa-groups">${names.map(n=>`<details class="fa-group" data-cat="${n}"><summary>${n} <span></span></summary><ul></ul></details>`).join('')}</div>
<dialog id="fa-card" aria-labelledby="fa-title"><button type="button" class="fa-close" aria-label="關閉">✕</button><div id="fa-body"></div></dialog>
<noscript><p><a href="/assets/data/france-alternance-master-20261117.csv">下載完整清單</a></p></noscript>
</section>
<style>
.fa-list{margin:26px 0;scroll-margin-top:16px}.fa-list h2{font-size:20px;margin:0 0 6px;color:#1b263d}.fa-list h2 span{font-size:13px;color:#667;font-weight:400}.fa-note{font-size:12px;color:#556;margin:0 0 10px}
#fa-q{width:100%;box-sizing:border-box;padding:10px;border:1px solid #bcc6c9;border-radius:5px;font:inherit}#fa-state{font-size:12px;color:#556;margin:6px 0}
.fa-group{border-bottom:1px solid #d9dde2}.fa-group>summary{cursor:pointer;padding:11px 4px;font-weight:700;color:#1b263d}.fa-group>summary span{font-weight:400;font-size:12px;color:#778}
.fa-group ul{list-style:none;margin:0 0 8px;padding:0}.fa-group li button{display:flex;gap:10px;width:100%;text-align:left;background:none;border:0;border-top:1px dotted #d5d9de;padding:8px 4px;font:inherit;font-size:13px;color:#263750;cursor:pointer}
.fa-group li button:hover{background:#eef0f3}.fa-group li b{flex:0 0 8.5em;font-weight:600;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.fa-group li span{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fa-more{margin:4px 0 10px;padding:7px 14px;border:1px solid #c8ced6;background:#e1e4e8;border-radius:5px;cursor:pointer;font:inherit;font-size:12px}
#fa-card{width:min(560px,92vw);max-height:86vh;box-sizing:border-box;border:0;border-top:4px solid #b18a4e;border-radius:8px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.3);overflow-wrap:anywhere}#fa-card::backdrop{background:rgba(20,28,45,.55)}
.fa-close{float:right;border:0;background:none;font-size:18px;cursor:pointer}#fa-card h3{font-size:16px;margin:6px 0 12px}#fa-card dl{display:grid;grid-template-columns:5.5em 1fr;gap:6px 10px;font-size:13px}#fa-card dt{font-weight:700}#fa-card dd{margin:0}
.fa-btns{display:flex;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden;margin-top:14px}.fa-btns a{flex:1;text-align:center;padding:10px;font-size:13px;color:#364152;text-decoration:none}.fa-btns a+a{border-left:1px solid #c8ced6}
.fa-list .fa-group{border:0;border-left:3px solid;border-radius:5px;margin:0 0 5px;padding:0 10px}.fa-list .fa-group:nth-child(5n+1){border-left-color:#1b263d;background:#f2f4f8}.fa-list .fa-group:nth-child(5n+1)>summary{color:#1b263d}.fa-list .fa-group:nth-child(5n+2){border-left-color:#74333a;background:#faf1f1}.fa-list .fa-group:nth-child(5n+2)>summary{color:#74333a}.fa-list .fa-group:nth-child(5n+3){border-left-color:#2f6b6b;background:#eef5f4}.fa-list .fa-group:nth-child(5n+3)>summary{color:#2f6b6b}.fa-list .fa-group:nth-child(5n+4){border-left-color:#8a6f22;background:#fbf6e8}.fa-list .fa-group:nth-child(5n+4)>summary{color:#8a6f22}.fa-list .fa-group:nth-child(5n+5){border-left-color:#526780;background:#f0f3f7}.fa-list .fa-group:nth-child(5n+5)>summary{color:#526780}
@media(max-width:550px){.fa-group li button{flex-direction:column;gap:2px}.fa-group li b{flex:none}.fa-group li span{white-space:normal}}
</style>
<script>(()=>{const root=document.getElementById('masters'),q=root.querySelector('#fa-q'),state=root.querySelector('#fa-state'),dlg=root.querySelector('#fa-card'),body=root.querySelector('#fa-body'),groups=[...root.querySelectorAll('.fa-group')];let rows=[],view=new Map();
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
function fill(g,more){const list=view.get(g.dataset.cat)||[],ul=g.querySelector('ul');if(!more)ul.textContent='';g.querySelector('.fa-more')?.remove();const from=ul.children.length;list.slice(from,from+100).forEach(r=>{const li=el('li'),b=el('button');b.type='button';b.append(el('b',r[2]),el('span',r[1]+'｜'+r[3]));b.onclick=()=>open(r);li.append(b);ul.append(li)});if(ul.children.length<list.length){const m=el('button','再顯示 100 項','fa-more');m.type='button';m.onclick=()=>fill(g,true);g.append(m)}}
function update(){const t=q.value.trim().toLowerCase();view=new Map();let n=0;rows.forEach(r=>{if(t&&!(r[1]+' '+r[2]+' '+r[3]+' '+r[4]+' '+r[5]).toLowerCase().includes(t))return;n++;(view.get(r[0])||view.set(r[0],[]).get(r[0])).push(r)});groups.forEach(g=>{const c=(view.get(g.dataset.cat)||[]).length;g.hidden=!c;g.querySelector('summary span').textContent=c+' 項';g.querySelector('ul').textContent='';g.querySelector('.fa-more')?.remove();if(g.open)fill(g)});state.textContent=t?'找到 '+n+' 項':'按學科分組，組內按城市排列'}
function open(r){body.textContent='';body.append(el('small',r[0]+'｜碩士學徒'),el('h3',r[1]));const dl=el('dl');[['院校',r[3]],['城市',r[2]+'（'+r[4]+'）'],['開課期次',r[6].join('、')],['文憑編號',r[5]||'目錄未列'],['語言','多數法語授課，以院校確認為準'],['學費','學徒合約下培訓費一般由企業方資助，雜費另核'],['代辦費用','評估報價']].forEach(([k,v])=>dl.append(el('dt',k),el('dd',v)));body.append(dl);const bt=el('div',null,'fa-btns'),a=el('a','代辦'),s=el('a','官方說明');a.href='/client-portal/?entry=france-alternance#client-app';s.href=r[7];s.target='_blank';s.rel='noopener';bt.append(a);if(r[7])bt.append(s);body.append(bt);dlg.showModal()}
dlg.querySelector('.fa-close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open&&!g.querySelector('li'))fill(g)}));q.addEventListener('input',update);
fetch('/assets/data/france-apprenticeship-list.json').then(x=>x.json()).then(d=>{rows=d;update()}).catch(()=>{state.textContent='清單載入失敗，請重新整理'})})();</script>`;
module.exports.rows=rows;
