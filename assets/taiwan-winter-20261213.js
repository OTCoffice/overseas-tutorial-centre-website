const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],box=$('dialog'),cards=all('article'),tabs=all('.chips button');
let t='all';
const toTW=s=>s.replaceAll('臺','台').toLowerCase();
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
cards.forEach(c=>{
 if((/^20/.test(c.dataset.until)&&today>c.dataset.until)||(!/^20/.test(c.dataset.until)&&today>('2027-'+c.querySelector('dd').textContent.split(/[ –]/)[0].split('/').map(x=>x.padStart(2,'0')).join('-')))){
   c.dataset.state='end';let b=c.querySelector('.cd-badge');b.className='cd-badge closed';b.textContent='已截止';
 }
 c.querySelector('.cdx-btn').onclick=()=>{ $('#inside').replaceChildren(c.querySelector('template').content.cloneNode(true));box.showModal();box.scrollTop=0 };
});
$('#close').onclick=()=>box.close();box.onclick=e=>{if(e.target===box && (e.clientX<box.getBoundingClientRect().left||e.clientX>box.getBoundingClientRect().right))box.close()};
function render(){
 let query=toTW($('#q').value.trim()).split(/\s+/);
 tabs.forEach(b=>b.setAttribute('aria-pressed',String(t===b.dataset.type)));
 cards.forEach(c=>{let text=toTW(c.textContent+' '+c.closest('section').querySelector('h2').textContent);
 c.hidden=!((t==='all'||c.dataset.type===t)&&['fee','state','place'].every(k=>!$('#'+k).value||$('#'+k).value===c.dataset[k])&&query.every(x=>text.includes(x)))});
 let n=cards.filter(c=>!c.hidden).length;
 $('.empty').hidden=n!==0;$('#count').textContent='共 '+n+' 項';
 all('.cd-sec').forEach(g=>{let x=g.querySelectorAll('article:not([hidden])').length;g.hidden=!x;g.querySelector('output').textContent=x+' 項'});
}
tabs.forEach(b=>b.onclick=()=>{t=b.dataset.type;render()});
function reset(){t='all';all('.filter select,.filter input').forEach(x=>x.value='');render()}
$('#reset').onclick=reset;all('.filter select,.filter input').forEach(x=>x.oninput=render);
all('#hero-facts a').forEach(a=>a.onclick=reset);
all('details').forEach(d=>{if(location.hash==='#'+d.id)d.open=true});
render();
