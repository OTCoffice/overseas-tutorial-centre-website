// 英語國家學徒制：英國全量清單＋加拿大紅印工種（一行一項，點開彈出卡片）
const fs=require('fs'),path=require('path');
const {pageShell}=require('../site');
const a=require('./english-apprenticeship.json');
const rows=[];let cat='';
for(const l of fs.readFileSync(path.join(__dirname,'english-apprenticeship-list.txt'),'utf8').split('\n')){
 if(!l.trim())continue;
 if(l[0]==='#'){cat='英國｜'+l.slice(l.indexOf(' ')+1);continue;}
 const i=l.indexOf(':'),[level,months]=l.slice(0,i).split('|').map(Number);
 for(const t of l.slice(i+1).split(';'))rows.push([cat,t,level,months]);
}
const uk=rows.length;
const redSeal='Agricultural Equipment Technician;Appliance Service Technician;Auto Body and Collision Technician;Automotive Refinishing Technician;Automotive Service Technician;Baker;Boilermaker;Bricklayer;Cabinetmaker;Carpenter;Concrete Finisher;Construction Craft Worker;Construction Electrician;Cook;Drywall Finisher and Plasterer;Floorcovering Installer;Gasfitter — Class A;Gasfitter — Class B;Glazier;Hairstylist;Heavy Duty Equipment Technician;Heavy Equipment Operator (Dozer);Heavy Equipment Operator (Excavator);Heavy Equipment Operator (Tractor-Loader-Backhoe);Industrial Electrician;Industrial Mechanic (Millwright);Instrumentation and Control Technician;Insulator (Heat and Frost);Ironworker (Generalist);Ironworker (Reinforcing);Ironworker (Structural/Ornamental);Landscape Horticulturist;Lather (Interior Systems Mechanic);Machinist;Metal Fabricator (Fitter);Mobile Crane Operator;Motorcycle Technician;Oil Heat System Technician;Painter and Decorator;Parts Technician;Plumber;Powerline Technician;Recreation Vehicle Service Technician;Refrigeration and Air Conditioning Mechanic;Roofer;Sheet Metal Worker;Sprinkler Fitter;Steamfitter/Pipefitter;Tilesetter;Tool and Die Maker;Tower Crane Operator;Transport Trailer Technician;Truck and Transport Mechanic;Welder'.split(';');
for(const t of redSeal)rows.push(['加拿大｜紅印工種',t,0,0]);
fs.writeFileSync(path.join(__dirname,'..','assets','data','english-apprenticeship-list.json'),JSON.stringify(rows));
const cats=[...new Set(rows.map(r=>r[0]))];
const countries=[
['英國（英格蘭）','要有在英格蘭工作的權利，並符合居住身份要求（非英籍一般須先住滿 3 年，有例外）。學生簽證、旅遊身份一般不符合。','https://www.gov.uk/guidance/apprenticeship-funding-rules'],
['澳洲','要有工作和就讀權利，各州認可的簽證不同；國際學生簽證不能申。','https://www.apprenticeships.gov.au/'],
['加拿大','要先有合法工作許可，各省規定不同。紅印是全國通用的技工認證。','https://www.red-seal.ca/eng/welcome.shtml'],
['紐西蘭','通常要先被僱主聘用，並持有允許該工作的簽證。','https://www.careers.govt.nz/'],
['愛爾蘭','先找到僱主才能註冊；非歐盟公民要核對居留類別是否允許。','https://www.apprenticeship.ie/'],
['美國','要有合法工作許可，註冊學徒職位由僱主招聘。','https://www.apprenticeship.gov/apprenticeship-job-finder']];
const body=`<main class="ea" id="directory">
<p class="ea-k">OTC · 邊做邊學</p><h1>${a.name}<span>Apprenticeships</span></h1>
<p>學徒是先受僱、邊上班邊拿資格。多數英語國家要求先有當地工作權，中國大陸、港台申請人通常不能靠學徒直接拿簽證，先看清下面各國資格。</p>
<section id="countries"><h2>各國資格</h2><div class="ea-grid">${countries.map(([n,t,u])=>`<article><h3>${n}</h3><p>${t}</p><a href="${u}" target="_blank" rel="noopener">官方說明 ↗</a></article>`).join('')}</div></section>
<section id="list"><h2>項目清單 <span>英國 ${uk} 項｜加拿大 ${redSeal.length} 個工種</span></h2>
<p class="ea-note">英國資料取自官方學徒標準目錄「可招生」項目（2026-12-28 查詢），項目有標準不代表此刻有職缺。加拿大取自紅印官方工種表。名稱保留英文原文。點一行看詳情。</p>
<input id="ea-q" type="search" aria-label="搜尋學徒項目" placeholder="輸入英文職業名，如 nurse、chef、software">
<p id="ea-state" role="status">清單載入中…</p>
<div id="ea-groups">${cats.map(n=>`<details data-cat="${n}"><summary>${n} <span></span></summary><ul></ul></details>`).join('')}</div></section>
<p class="ea-cta"><a href="/client-portal/?entry=english-apprenticeship#client-app">評估資格 →</a>　<a href="/zh/services/france-apprenticeship/">法國學徒 →</a></p>
<dialog id="ea-card" aria-labelledby="ea-title"><button type="button" class="ea-x" aria-label="關閉">✕</button><div id="ea-body"></div></dialog>
</main>
<style>
.ea{max-width:1080px;margin:0 auto;padding:22px 16px 40px;color:#263750}.ea-k{font-size:12px;color:#8a6f22;margin:0}.ea h1{margin:4px 0 8px;color:#1b263d}.ea h1 span{display:block;font-size:14px;color:#8a6f22;font-weight:400}.ea h2{font-size:18px;color:#1b263d;margin:26px 0 8px}.ea h2 span{font-size:12px;font-weight:400;color:#667}
.ea-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.ea-grid article{border:1px solid #d9dde2;border-top:3px solid #74333a;border-radius:6px;padding:10px 12px;background:#fff;font-size:13px}.ea-grid h3{margin:0 0 4px;font-size:14px}.ea-grid p{margin:0 0 6px}@media(max-width:760px){.ea-grid{grid-template-columns:1fr}}
.ea-note{font-size:12px;color:#556}#ea-q{width:100%;box-sizing:border-box;padding:10px;border:1px solid #bcc6c9;border-radius:5px;font:inherit}#ea-state{font-size:12px;color:#556}
#ea-groups details{border-bottom:1px solid #d9dde2}#ea-groups summary{cursor:pointer;padding:11px 4px;font-weight:700}#ea-groups summary span{font-weight:400;font-size:12px;color:#778}#ea-groups ul{list-style:none;margin:0 0 8px;padding:0}
#ea-groups li button{display:flex;gap:10px;width:100%;text-align:left;background:none;border:0;border-top:1px dotted #d5d9de;padding:8px 4px;font:inherit;font-size:13px;color:#263750;cursor:pointer}#ea-groups li button:hover{background:#eef0f3}#ea-groups li b{flex:0 0 4.5em}#ea-groups li span{flex:1;min-width:0}
.ea-more{margin:4px 0 10px;padding:7px 14px;border:1px solid #c8ced6;background:#e1e4e8;border-radius:5px;cursor:pointer;font:inherit;font-size:12px}
#ea-card{width:min(520px,92vw);box-sizing:border-box;border:0;border-top:4px solid #b18a4e;border-radius:8px;padding:20px;overflow-wrap:anywhere}#ea-card::backdrop{background:rgba(20,28,45,.55)}.ea-x{float:right;border:0;background:none;font-size:18px;cursor:pointer}#ea-card h3{font-size:16px}#ea-card dl{display:grid;grid-template-columns:5.5em 1fr;gap:6px 10px;font-size:13px}#ea-card dt{font-weight:700}#ea-card dd{margin:0}
.ea-btns{display:flex;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}.ea-btns a{flex:1;text-align:center;padding:9px;font-size:13px;color:#364152;text-decoration:none}.ea-btns a+a{border-left:1px solid #c8ced6}
</style>
<script>
(async()=>{const st=document.getElementById('ea-state'),q=document.getElementById('ea-q'),dlg=document.getElementById('ea-card'),body=document.getElementById('ea-body');
let rows;try{rows=await (await fetch('/assets/data/english-apprenticeship-list.json')).json()}catch(e){st.textContent='清單載入失敗，請重新整理';return}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lv=n=>n<=2?'入門（約中學畢業）':n===3?'高中程度':n<=5?'大專程度':n===6?'本科程度':'碩士程度';
function show(r){const ca=!r[2];body.innerHTML='<small>'+esc(r[0])+'</small><h3 id="ea-title">'+esc(r[1])+'</h3><dl>'+(ca?'<dt>類型</dt><dd>紅印工種（跨省認可的技工認證）</dd><dt>途徑</dt><dd>在某省僱主處註冊學徒，累積工時後考試</dd><dt>資格</dt><dd>要先有合法工作許可，各省另有要求</dd>':'<dt>級別</dt><dd>'+r[2]+' 級｜'+lv(r[2])+'</dd><dt>常見時長</dt><dd>'+r[3]+' 個月</dd><dt>地區</dt><dd>英格蘭</dd><dt>資格</dt><dd>工作權＋居住身份要求；學生簽證一般不符合</dd>')+'<dt>代辦費用</dt><dd>評估報價</dd></dl><div class="ea-btns"><a href="/client-portal/?entry=english-apprenticeship#client-app">代辦</a><a target="_blank" rel="noopener" href="'+(ca?'https://www.red-seal.ca/eng/welcome.shtml">官方說明':'https://www.findapprenticeship.service.gov.uk/apprenticeships?searchTerm='+encodeURIComponent(r[1].replace(/\\s*\\(.*?\\)/g,''))+'">查職缺')+'</a></div>';dlg.showModal()}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.ea-x'))dlg.close()});
const groups=[...document.querySelectorAll('#ea-groups details')];let shown=rows;
function fill(d){const all=shown.filter(r=>r[0]===d.dataset.cat),ul=d.querySelector('ul');ul.textContent='';d.querySelector('.ea-more')?.remove();let n=0;
const add=()=>{for(const r of all.slice(n,n+=100)){const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.innerHTML='<b>'+(r[2]?r[2]+' 級':'紅印')+'</b><span>'+esc(r[1])+'</span>';b.onclick=()=>show(r);li.append(b);ul.append(li)}if(n>=all.length)d.querySelector('.ea-more')?.remove()};
add();if(n<all.length){const m=document.createElement('button');m.type='button';m.className='ea-more';m.textContent='再顯示';m.onclick=add;d.append(m)}}
function render(){const k=q.value.trim().toLowerCase();shown=k?rows.filter(r=>(r[1]+r[0]).toLowerCase().includes(k)):rows;
for(const d of groups){const n=shown.filter(r=>r[0]===d.dataset.cat).length;d.hidden=!n;d.querySelector('summary span').textContent=n+' 項';d.querySelector('ul').textContent='';if(k&&shown.length<=60)d.open=true;if(d.open)fill(d)}
st.textContent=k?'找到 '+shown.length+' 項':'按行業分組'}
groups.forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&!d.querySelector('li'))fill(d)}));q.addEventListener('input',render);render()})();
</script>`;
module.exports=()=>pageShell({title:a.titleZh,current:'services',bodyClass:'english-apprenticeship-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body});
