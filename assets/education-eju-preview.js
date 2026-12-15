(()=>{'use strict';const form=document.querySelector('#eju-form'),status=document.querySelector('#eju-status'),results=document.querySelector('#eju-results');if(!form)return;
const label={condition_not_met:'部分條件不符',additional_review:'尚需核對',score_conditions_matched:'已核對的成績條件相符',review_required:'資料待核',invalid_profile:'成績格式錯誤'};
const metric={japanese:'日語',writing:'記述',math:'數學',general:'綜合科目',science:'理科',total:'總分',sum:'指定科目合計'};
const add=(parent,tag,value,cls)=>{const e=document.createElement(tag);e.textContent=value;if(cls)e.className=cls;parent.append(e);return e};
const gap=g=>typeof g==='string'?g:(metric[g.metric]||g.metric)+' 尚差 '+g.shortfall+' 分（要求 '+g.required+'）';
function source(parent,url,title){try{const u=new URL(url);if(u.protocol!=='https:')return;const a=add(parent,'a',title);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer'}catch{}}
let seq=0;form.addEventListener('reset',()=>{seq++;status.textContent='';results.replaceChildren()});
form.addEventListener('submit',async e=>{e.preventDefault();const id=++seq,d=new FormData(form);results.replaceChildren();status.textContent='核對官方資料中…';const p={intakeYear:Number(d.get('intakeYear')),session:d.get('examYear')+'-'+d.get('session')};
for(const k of ['japanese','writing','math','general','science','mathCourse'])if(d.get(k)!=='')p[k]=Number(d.get(k));if(d.get('language'))p.language=d.get('language');if(p.science!=null)p.scienceSubjects=[d.get('scienceOne'),d.get('scienceTwo')];
if(d.get('englishTest'))p.english={test:d.get('englishTest'),date:d.get('englishDate'),certificateAvailable:d.has('certificate'),scoreProvided:d.has('scoreProvided')};
try{const response=await fetch('/api/education-eju/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});const data=await response.json();if(id!==seq)return;if(!response.ok){status.textContent=[data.error,...(data.details||[])].filter(Boolean).join('；');return}
status.textContent=data.results.length?data.results.length+' 個已覆核招生項目':'目前沒有已覆核的相符年度資料。資料仍在建設中，不代表沒有合適院校。';
for(const r of data.results){const card=add(results,'article','','card');add(card,'h3',r.institution+'｜'+r.faculty+' '+r.department);add(card,'p',label[r.status]||'待核');add(card,'p','出願狀態：'+({closed:'本年度已截止',open:'開放中',not_yet_open:'尚未開放',unknown:'未確認'}[r.applicationState]||'待核'));if(r.applicationClose)add(card,'p','截止時間：'+r.applicationClose);add(card,'p','校內選考：'+(r.assessment||'待核'));add(card,'p','英語要求：'+(r.english?.status==='required'?'須提供認可成績':r.english?.status==='not_required'?'此選拔未要求外部英語證書':'待核'));for(const [heading,items] of [['未達條件',r.gaps],['待核資料',r.missing],['參考分數差距',r.guidance]])if(items?.length){add(card,'h4',heading);const ul=add(card,'ul','');for(const item of items)add(ul,'li',gap(item))}
for(const item of r.history||[]){add(card,'h4',item.cohortStart+'–'+item.cohortEnd+' 年歷史'+({minimum:'最低分',mean:'平均分',maximum:'最高分',not_disclosed:'未公開'}[item.statistic]||'統計'));for(const [k,s] of Object.entries(item.scores||{}))add(card,'p',(metric[k]||k)+'：'+s.value+'/'+s.max);add(card,'p',item.note,'notice');source(card,item.officialUrl,'歷年成績官方來源')}
source(card,r.officialUrl,'當年度募集要項');}
if(data.truncated||data.historyTruncated)add(results,'p','部分結果未顯示。','notice');add(results,'p',data.notice,'notice');
}catch{if(id===seq)status.textContent='暫時無法核對 EJU 資料，請稍後重試。'}
});})();
