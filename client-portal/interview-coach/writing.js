const root=document.getElementById('writing-workspace');
const API='/api/interview-coach/?writing=1';
let tasks=[],admin=false,queue=false,parentId=null,requestId=null,pendingImages=[],selectedFiles=null,view=0;
let photoUrls=[],previewUrls=[],timer;
const $=id=>document.getElementById(id);
const el=(tag,text,parent)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;parent?.append(n);return n;};
const notice=text=>{$('writing-status').textContent=text;};
async function api(body,query='',method){const r=await fetch(API+query,{method:method||(body?'POST':'GET'),cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},...(body?{body:JSON.stringify(body)}:{})});const data=await r.json().catch(()=>({error:'服務暫時未能回應，請保留照片再試。'}));if(!r.ok)throw Error(data.error||'筆試操作未完成。');return data;}
function button(text,parent,action){const b=el('button',text,parent);b.type='button';b.onclick=async()=>{b.disabled=true;try{await action()}catch(e){notice(e.message)}finally{b.disabled=false}};return b;}
const state=s=>s.reviewed_at?'老師已審核':s.analysis_state==='ready'?'等老師審核':s.analysis_state==='pending'?'草稿處理中':s.analysis_state==='failed'?'請老師直接覆核':'已上載，待生成草稿';
function revoke(urls){urls.forEach(x=>URL.revokeObjectURL(x));urls.length=0;}
function task(){return tasks.find(t=>t.id===$('writing-task').value);}
function showTask(){const t=task();if(!t)return;$('writing-prompt').textContent=t.prompt;$('writing-focus').textContent='練習重點：'+t.focus+'。'+t.words;parentId=null;requestId=null;$('writing-parent').textContent='';clearInterval(timer);$('writing-clock').textContent='10:00';}
async function list(){const data=await api(null,queue?'&queue=1':'');tasks=data.tasks;admin=data.admin;
 $('writing-teacher').hidden=!admin;const rows=$('writing-list');rows.replaceChildren();
 if(!$('writing-task').options.length){for(const t of tasks){const option=el('option',t.title,$('writing-task'));option.value=t.id;}showTask();}
 if(!data.sessions.length)el('p',queue?'暫時未有待覆核嘅筆試。':'未有已上載嘅筆試。',rows);
 for(const s of data.sessions){const row=el('div',undefined,rows);row.className='review-row';button(new Date(s.created_at).toLocaleString()+' · '+(tasks.find(t=>t.id===s.task_id)?.title||'中文筆試'),row,()=>open(s.id));el('span',state(s),row);}
}
function draftText(d){return ['辨識文字（請逐字核對原圖）\n'+d.transcription,'整體意見\n'+d.summary,'已有優點\n'+d.strength,'改善重點\n'+d.improvement,...d.corrections.map(c=>'原文：'+c.quote+'\n建議：'+c.suggestion),'重寫練習\n'+d.practice,'核對提醒\n'+d.warnings].join('\n\n');}
async function open(id){const version=++view;const data=await api(null,'&id='+encodeURIComponent(id));if(version!==view)return;
 revoke(photoUrls);const s=data.session,pane=$('writing-detail');pane.replaceChildren();
 el('h3',data.task?.title||'中文筆試',pane);el('p',data.task?.prompt||'',pane);el('p',state(s)+' · 保存至 '+new Date(s.expires_at).toLocaleString()+'；測試資料庫 12 月 15 日到期可能令紀錄較早移除。',pane);
 if(s.parent_id)button('睇原本嗰份',pane,()=>open(s.parent_id));
 const photos=el('div',undefined,pane);
 button('睇已上載原圖（'+s.pages+' 張）',pane,async()=>{
  photos.replaceChildren();revoke(photoUrls);
  for(let page=0;page<s.pages;page++){const p=await api(null,'&id='+encodeURIComponent(id)+'&page='+page);if(version!==view)return;const bytes=Uint8Array.from(atob(p.encoded),c=>c.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:p.mime}));photoUrls.push(url);const image=el('img',undefined,photos);image.src=url;image.alt='手寫答案第 '+(page+1)+' 頁';image.className='writing-photo';}
 });
 if(s.published_note){el('h4','老師審核意見',pane);el('p','發布時間：'+new Date(s.reviewed_at).toLocaleString(),pane);el('p',s.published_note,pane);}
 else el('p','老師核對原圖同修改後先會發布意見。未審核草稿唔會顯示畀學生。',pane);
 if(s.analysis_state==='none'&&!s.reviewed_at)button('生成點評草稿，交老師審核',pane,async()=>{notice('正在生成，請勿重複提交…');await api({id,action:'analyse'});await open(id);await list();notice('草稿已保存，等老師核對同發布。');});
 if(s.analysis_state==='pending')el('p','草稿處理中。稍後撳重新載入；請勿重複生成。',pane);
 if(s.analysis_state==='failed')el('p','草稿未完成，請老師直接按原圖覆核。唔會自動再提交收費。',pane);
 if(data.admin){
  el('h4','老師審核',pane);
  if(s.draft){el('p','點評草稿（未發布）：請核對辨識文字，唔好將辨識錯誤當成學生錯字。',pane);el('p',s.draft.readable?'照片可辨識；仍須核對原圖。':'照片未能可靠辨識，請先要求重新拍攝。',pane);el('pre',draftText(s.draft),pane);}
  const label=el('label','審核後意見（發布畀學生）',pane),input=el('textarea',undefined,label);input.rows=12;input.maxLength=16000;input.value=s.published_note;input.setAttribute('aria-label','中文筆試老師審核意見');
  if(s.draft)button('帶入草稿供修改',pane,()=>{input.value=draftText(s.draft);notice('已帶入草稿，請對照原圖修改，再核對同發布。');});
  const checkLabel=el('label',undefined,pane),checked=el('input',undefined,checkLabel);checked.type='checkbox';checkLabel.append(document.createTextNode(' 我已核對原圖、辨識文字同點評，確認可發布。'));
  button(s.reviewed_at?'更新已審核意見':'確認審核並發布',pane,async()=>{if(!checked.checked)throw Error('請先核對原圖同意見，再勾選確認。');await api({id,action:'publish',note:input.value,checked:true});await open(id);await list();notice('老師審核意見已發布，學生重新載入就睇到。');});
 }
 if(data.owner){button('用同一題重寫再上載',pane,()=>{parentId=s.id;$('writing-task').value=s.task_id;const t=task();$('writing-prompt').textContent=t.prompt;$('writing-focus').textContent=t.focus+'。'+t.words;$('writing-parent').textContent='重寫來源：'+new Date(s.created_at).toLocaleString();requestId=null;$('writing-task').scrollIntoView({behavior:'smooth',block:'center'});});button('刪除此份答案同意見',pane,async()=>{if(!await window.otcI18n.confirm('刪除此份中文筆試、照片同意見？'))return;await api(null,'&id='+encodeURIComponent(id),'DELETE');revoke(photoUrls);pane.replaceChildren();await list();notice('此份筆試已刪除。');});}
}
async function photo(file){
 if(!['image/jpeg','image/png','image/webp','image/heic','image/heif'].includes(file.type)||file.size>20000000)throw Error('請用相機照片，每張原檔不超過 20 MB；如 HEIC 開唔到，請轉 JPG。');
 const src=URL.createObjectURL(file),image=new Image();
 try{image.src=src;await image.decode();const scale=Math.min(1,2200/Math.max(image.naturalWidth,image.naturalHeight));const canvas=document.createElement('canvas');canvas.width=Math.round(image.naturalWidth*scale);canvas.height=Math.round(image.naturalHeight*scale);const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
  for(const quality of [.88,.75,.6,.45]){const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));if(blob&&blob.size<=750000){const bytes=new Uint8Array(await blob.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));return {mime:'image/jpeg',encoded:btoa(binary),blob};}}
  throw Error('照片壓縮後仍太大，請裁走紙張以外範圍再上載。');
 }finally{URL.revokeObjectURL(src);}
}
$('writing-files').onchange=async()=>{
 const files=Array.from($('writing-files').files||[]);selectedFiles=files;pendingImages=[];requestId=null;revoke(previewUrls);$('writing-previews').replaceChildren();$('writing-submit').disabled=true;
 try{if(!files.length||files.length>3)throw Error('請揀 1–3 張，並按頁碼順序選取。');for(const file of files){const p=await photo(file);if(selectedFiles!==files)return;pendingImages.push({mime:p.mime,encoded:p.encoded});const url=URL.createObjectURL(p.blob);previewUrls.push(url);const img=el('img',undefined,$('writing-previews'));img.src=url;img.alt='上載前預覽第 '+pendingImages.length+' 頁';img.className='writing-photo';}notice('照片已在裝置壓縮同移除相機附帶資料，未上載。請放大預覽，確認清晰同頁次。');$('writing-submit').disabled=false;}catch(e){pendingImages=[];notice(e.message);}
};
$('writing-submit').onclick=async()=>{const b=$('writing-submit');b.disabled=true;try{if(!$('writing-consent').checked)throw Error('請先閱讀並勾選照片處理同老師覆核同意。');if(!pendingImages.length)throw Error('請先選照片。');requestId||=crypto.randomUUID();const r=await api({action:'submit',requestId,taskId:task().id,parentId,images:pendingImages,consent:true});await list();await open(r.id);requestId=null;pendingImages=[];selectedFiles=null;$('writing-files').value='';revoke(previewUrls);$('writing-previews').replaceChildren();notice('照片已保存並交老師覆核。可按生成點評草稿；老師審核後先發布。');}catch(e){notice(e.message);b.disabled=false;}};
$('writing-task').onchange=showTask;
$('writing-timer').onclick=()=>{clearInterval(timer);const end=Date.now()+10*60000;timer=setInterval(()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));$('writing-clock').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(timer);notice('建議練習時間已到。請停筆、拍照，檢查清晰度後上載；系統唔會自動交卷。');}},1000);notice('10 分鐘練習開始；呢個係 OTC 自訂練習時間，唔係港大公布嘅限時。');};
$('writing-reload').onclick=()=>list().catch(e=>notice(e.message));
$('writing-teacher').onclick=()=>{queue=!queue;$('writing-teacher').textContent=queue?'返回我嘅筆試':'中文筆試老師覆核清單';list().catch(e=>notice(e.message));};
list().catch(e=>notice(e.message));
