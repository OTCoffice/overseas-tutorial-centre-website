const $=id=>document.getElementById(id),endpoint='/api/interview-coach/?plans=1';
let current=null,ready=false,offset=0;
const make=(tag,text,parent)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;parent?.append(n);return n};
const field=(label,type,value,parent)=>{const l=make('label',label,parent),n=make(type==='textarea'?'textarea':'input',undefined,l);if(type!=='textarea')n.type=type;n.value=value||'';return n};
async function api(body,query=''){const r=await fetch(endpoint+query,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});const d=await r.json();if(!r.ok)throw Error(d.error||'面試計劃暫時無法載入。');return d;}
function change(){window.dispatchEvent(new Event('review-statechange'))}
function display(iso,tz){return iso?new Intl.DateTimeFormat('zh-Hant',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'}).format(new Date(iso)):'待安排'}
function local(iso,tz){if(!iso)return '';const parts=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(iso));const v=Object.fromEntries(parts.map(x=>[x.type,x.value]));return `${v.year}-${v.month}-${v.day}T${v.hour}:${v.minute}`;}
const student=$('student-plan');
let roundSelect,profileConsent;
window.otcPlan={
 async refresh(){const d=await api();current=d.plan||null;ready=true;offset=d.serverNow?new Date(d.serverNow).getTime()-Date.now():0;student.replaceChildren();student.hidden=!current;
  if(current){make('h2',current.title,student);make('p','第一輪及第五輪為主要預約；如有標示，第二至四輪為備份。備份輪可於第一輪開始後、有效期內所在地時間每晚 20:00–21:00 選用，每輪最多 30 分鐘，21:00 結束。可在中斷後選另一個未使用備份輪；每次新連線扣一次。',student);make('p','時區：'+current.timezone+'（自動處理夏令時間）。每輪最多 30 分鐘；遲到仍按原訂結束時刻斷線，不順延。',student);make('p',current.active?'有效期：'+display(current.validFrom,current.timezone)+' 至 '+display(current.expires,current.timezone):'計劃已綁定，尚待老師確認並啟用時段。',student);
   const label=make('label','選擇面試輪次',student);roundSelect=make('select',undefined,label);for(const r of current.rounds){const o=make('option',`第 ${r.round_no} 輪 ${r.title}：${display(r.starts_at,current.timezone)} 至 ${display(r.ends_at,current.timezone)}${r.backup?'（備份：有效期內每晚 20:00–21:00）':''}${r.used_at?'（已使用）':''}`,roundSelect);o.value=r.round_no;o.disabled=!!r.used_at;}const first=current.rounds.find(r=>!r.used_at);if(first)roundSelect.value=first.round_no;roundSelect.onchange=change;
   const info=make('details',undefined,student);make('summary','核對本輪使用的個人背景',info);make('p',current.profile,info);const consent=make('label',undefined,student);profileConsent=make('input',undefined,consent);profileConsent.type='checkbox';consent.append(document.createTextNode(' 我已核對以上背景，並同意本次面試使用這些資料生成個人化問題。資料不符時先聯絡 OTC。'));profileConsent.onchange=change;
  }change();return current;
 },
 allowed(){if(!ready)return false;if(!current)return true;const r=current.rounds.find(r=>r.round_no===Number(roundSelect?.value)),now=Date.now()+offset;return !!(current.active&&profileConsent?.checked&&r&&!r.used_at&&new Date(current.validFrom).getTime()<=now&&new Date(current.expires).getTime()>now&&(r.backup?backupAvailable(now):new Date(r.starts_at).getTime()<=now&&new Date(r.ends_at).getTime()>now))},
 options(){return current?{roundNo:Number(roundSelect.value),profileConsent:profileConsent.checked}:{}},
 end(s){if(s.sessionId)fetch('/api/interview-coach/?lifecycle=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:s.sessionId}),keepalive:true}).catch(()=>{})}
};
function backupAvailable(now){const t=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:current.timezone,hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date(now)).map(x=>[x.type,x.value]));return Number(t.hour)===20&&now>=new Date(current.rounds[0].starts_at).getTime()}
const teacher=$('plan-panel'),message=make('p','',teacher);message.setAttribute('role','status');
function button(text,parent,fn){const b=make('button',text,parent);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){message.textContent=e.message}finally{b.disabled=false}};return b;}
$('plan-management').onclick=async()=>{teacher.hidden=!teacher.hidden;if(!teacher.hidden)await listing().catch(e=>message.textContent=e.message)};
make('h3','五輪面試計劃',teacher);
make('p','先準備私人題庫草稿，學生註冊驗證後再按同一電郵綁定。啟用時自動分配五次，每輪只可啟動一次。',teacher);
button('檢測限時服務',teacher,async()=>{message.textContent='正在檢測持久限時服務，約需 5–30 秒…';const p=await api({action:'probe'});for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,1000));const result=await api(null,'&probe='+p.probe);if(result.probe?.ended_at){message.textContent='限時服務檢測成功，可啟用預約。';return}}throw Error('限時服務尚未回報成功，請稍後再試；目前不會啟用新預約。')});
button('新增五輪計劃',teacher,()=>editor());
const listingPane=make('div',undefined,teacher),editPane=make('div',undefined,teacher);
async function listing(){const d=await api();listingPane.replaceChildren();for(const p of d.plans||[])button(p.title+'（'+p.candidate_email+'）'+(p.active?' 已啟用':p.bound?' 已綁定，待排程':' 待綁定'),listingPane,async()=>{const x=await api(null,'&id='+p.id);editor(x)});}
function editor(data){editPane.replaceChildren();const p=data?.plan,rounds=data?.rounds;const bank=make('form',undefined,editPane);make('h4',p?'題庫與背景':'新增私人題庫草稿',bank);
 const file=field('匯入老師準備的計劃 JSON（選填）','file','',bank);file.accept='.json,application/json';
 const email=field('學生註冊電郵','email',p?.candidate_email,bank);email.required=true;email.disabled=!!p;
 const title=field('計劃名稱','text',p?.title,bank);title.required=true;
 const timezone=field('客戶所在地時區（IANA）','text',p?.timezone||'America/Toronto',bank);timezone.setAttribute('list','interview-timezones');
 const options=make('datalist',undefined,bank);options.id='interview-timezones';for(const z of ['America/Toronto','America/New_York','Asia/Hong_Kong','Asia/Shanghai','America/Vancouver','Europe/London','Australia/Sydney'])make('option',z,options).value=z;
 make('p','美東：America/Toronto 或 America/New_York；香港：Asia/Hong_Kong。請勿以固定 UTC 偏移代替所在地時區。',bank);
 const profile=field('已核對的學生背景（僅保存事實，勿填敏感證件或病歷）','textarea',p?.profile,bank);profile.rows=6;profile.maxLength=6000;
 const fields=[];for(let i=0;i<5;i++){const section=make('details',undefined,bank);make('summary','第 '+(i+1)+' 輪題庫',section);const r=rounds?.[i];const name=field('本輪名稱','text',r?.title,section),goal=field('本輪目標','textarea',r?.goal,section),questions=field('主問題與追問：每行一道主問題，用 || 分隔追問','textarea',r?.questions.map(x=>[x.question,...x.followups].join(' || ')).join('\n'),section);questions.rows=8;fields.push({name,goal,questions});}
 file.onchange=async()=>{try{const d=JSON.parse(await file.files[0].text());email.value=d.candidateEmail;title.value=d.title;timezone.value=d.timezone;profile.value=d.profile;d.rounds.forEach((r,i)=>{if(i<5){fields[i].name.value=r.title;fields[i].goal.value=r.goal;fields[i].questions.value=r.questions.map(q=>[q.question,...q.followups].join(' || ')).join('\n')}});message.textContent='已讀入，請核對後保存草稿。';}catch{message.textContent='檔案格式不符，請使用五輪計劃 JSON。'}};
 const save=make('button',p?'保存題庫草稿':'建立待綁定草稿',bank);save.type='submit';save.disabled=!!p?.activated_at;
 bank.onsubmit=async e=>{e.preventDefault();save.disabled=true;try{const payload={action:p?'save-bank':'create',id:p?.id,revision:p?.revision,candidateEmail:email.value,title:title.value,profile:profile.value,timezone:timezone.value,rounds:fields.map(f=>({title:f.name.value,goal:f.goal.value,questions:f.questions.value.split('\n').filter(x=>x.trim()).map(line=>{const[question,...followups]=line.split('||').map(x=>x.trim());return{question,followups}})}))};const result=await api(payload);message.textContent='私人五輪題庫已保存，未註冊的學生仍保持待綁定。';await listing();editor(await api(null,'&id='+(p?.id||result.id)));}catch(e){message.textContent=e.message}finally{save.disabled=!!p?.activated_at}};
 if(!p)return;
 make('h4','帳戶綁定與時段',editPane);make('p',p.user_id?'已綁定已驗證帳戶。':'尚未綁定，請等待 '+p.candidate_email+' 在測試版註冊並驗證。',editPane);
 button('補寄註冊確認（已成功的不重寄）',editPane,async()=>{await api({action:'notify-registration',id:p.id});message.textContent='確認通知已交寄送流程，已成功的通知不重複寄送。'});
 if(!p.activated_at)button('按此電郵綁定帳戶',editPane,async()=>{if(!await window.otcI18n.confirm('將此私人計劃綁定至已驗證的 '+p.candidate_email+' 帳戶？'))return;await api({action:'bind',id:p.id});message.textContent='帳戶已綁定，尚待設定時段並啟用。';await listing();editor(await api(null,'&id='+p.id))});
 const schedule=make('form',undefined,editPane);const zone=field('排程使用的所在地時區','text',p.timezone,schedule);
 const from=field('整體有效期開始（學生所在地時間）','datetime-local',local(p.valid_from,p.timezone),schedule),expires=field('整體到期（學生所在地時間）','datetime-local',local(p.expires_at,p.timezone),schedule);from.required=expires.required=true;
 const slots=rounds.map(r=>{make('h4','第 '+r.round_no+' 輪 '+r.title+(r.used_at?'（已使用，不可改時段）':''),schedule);const start=field('開始（所在地時間）','datetime-local',local(r.starts_at,p.timezone),schedule),end=field('結束（所在地時間，須相隔 30 分鐘）','datetime-local',local(r.ends_at,p.timezone),schedule);start.required=end.required=true;start.disabled=end.disabled=!!r.used_at;const backup=field('備份輪：第一輪開始後，有效期內每晚 20:00–21:00 可選用','checkbox','',schedule);backup.checked=r.backup===true;return{start,end,backup}});
 make('p','更換時區後，請重新核對所有本地時間。夏令時間重複或不存在的時刻會被拒絕。已啟用計劃再次保存不會重複加五次。',schedule);
 const activate=make('button',p.activated_at?'保存未使用輪次的時段':'確認時段並啟用五次面試',schedule);activate.type='submit';activate.disabled=!p.user_id;
 schedule.onsubmit=async e=>{e.preventDefault();if(!await window.otcI18n.confirm('以 '+zone.value+' 時區保存五輪 30 分鐘時段？首次啟用會分配五次。'))return;activate.disabled=true;try{await api({action:'schedule',id:p.id,revision:p.revision,timezone:zone.value,validFrom:from.value,expires:expires.value,slots:slots.map(s=>({start:s.start.value,end:s.end.value,backup:s.backup.checked}))});message.textContent='五輪排程已保存，學生可在指定時段開始。';await listing();editor(await api(null,'&id='+p.id));}catch(e){message.textContent=e.message}finally{activate.disabled=!p.user_id}};
}

setInterval(()=>{if(current)change()},1000);
