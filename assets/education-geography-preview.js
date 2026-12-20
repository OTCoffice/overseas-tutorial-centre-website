'use strict';
(function(){
 const geo=globalThis.OTCStudyGeography;
 const plan=document.getElementById('plan-form');
 const cat=document.getElementById('catalogue-form');
 const eju=document.getElementById('eju');
 if(!geo||!plan||!cat||!eju)return;
 const original=[...plan.querySelectorAll('input[name="country"]')];
 if(!original.length)return;
 const field=original[0].closest('fieldset');
 const checked=new Set(original.filter(x=>x.checked).map(x=>x.value));
 const title=document.createElement('legend');title.textContent='留學地區（五大洲）';
 const note=document.createElement('p');note.className='notice';note.textContent='資料量快照 '+geo.version+'；0 筆表示尚無目錄資料，並非沒有院校或不具資格。請使用合成資料測試。';
 const searchLabel=document.createElement('label');searchLabel.textContent='搜尋國家／地區';
 const search=document.createElement('input');search.type='search';search.placeholder='印度 / India / IN';searchLabel.append(search);
 field.replaceChildren(title,note,searchLabel);
 const groups=new Map(),rows=new Map(),sections=[];
 for(const x of geo.index){
  if(!groups.has(x.continent)){
   const d=document.createElement('details'),s=document.createElement('summary');s.textContent=x.continent;d.append(s);field.append(d);groups.set(x.continent,{d,regions:new Map()});
  }
  const g=groups.get(x.continent);
  if(!g.regions.has(x.region)){
   const section=document.createElement('div'),h=document.createElement('h4'),list=document.createElement('div');h.textContent=x.region;list.className='checks';section.append(h,list);g.d.append(section);g.regions.set(x.region,{section,list});sections.push({section,list});
  }
  const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.name='country';input.value=x.code;input.checked=checked.has(x.code);input.defaultChecked=input.checked;
  label.append(input,document.createTextNode(x.label+'（院校 '+x.institutions+'／目錄 '+x.catalogue+'）'));
  g.regions.get(x.region).list.append(label);rows.set(x.code,label);
 }
 const catSelect=cat.elements.country,prev=catSelect.value;catSelect.replaceChildren();
 for(const [continent,g] of groups)for(const region of g.regions.keys()){
  const optgroup=document.createElement('optgroup');optgroup.label=continent+' — '+region;
  for(const x of geo.index.filter(y=>y.continent===continent&&y.region===region)){
   const o=document.createElement('option');o.value=x.code;o.textContent=x.label+'（目錄 '+x.catalogue+'）';optgroup.append(o);
  }
  catSelect.append(optgroup);
 }
 catSelect.value=prev;
 function syncEju(){eju.hidden=!(catSelect.value==='JP'||[...plan.querySelectorAll('input[name="country"]:checked')].some(x=>x.value==='JP'));}
 function syncSearch(){const query=search.value.trim(),matches=new Set(geo.find(query).map(x=>x.code));
  for(const [code,label] of rows)label.style.display=matches.has(code)?'':'none';
  for(const {section,list} of sections)section.hidden=![...list.children].some(x=>x.style.display!=='none');
  for(const g of groups.values()){g.d.hidden=![...g.regions.values()].some(x=>!x.section.hidden);if(query&&!g.d.hidden)g.d.open=true;}
 }
 search.addEventListener('input',syncSearch);field.addEventListener('change',syncEju);catSelect.addEventListener('change',syncEju);plan.addEventListener('reset',()=>queueMicrotask(()=>{syncSearch();syncEju()}));syncSearch();syncEju();
})();
