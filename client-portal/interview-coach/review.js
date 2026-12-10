const $=id=>document.getElementById(id);
const deviceTest=new URLSearchParams(location.search).get('device-test')==='1';
const endpoint='/api/interview-coach/?review=1'+(deviceTest?'&deviceReview=1':'');
let selected, retry, backupUrls=[], objectUrls=[], recording, viewVersion=0;
async function api(body,query=''){
 const r=await fetch(endpoint+(query?'&'+query.slice(1):''),body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});
 const data=await r.json();if(!r.ok)throw Error(data.error||'復盤服務暫時未能完成。');return data;
}
function node(tag,text,parent){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;parent?.append(el);return el;}
function button(text,parent,fn){const el=node('button',text,parent);el.type='button';el.onclick=async()=>{el.disabled=true;try{await fn()}catch(e){$('review-status').textContent=e.message}finally{el.disabled=false}};return el;}
function url(blob){const value=URL.createObjectURL(blob);objectUrls.push(value);return value;}
function clearUrls(){objectUrls.forEach(URL.revokeObjectURL);objectUrls=[];}
const notice=text=>{$('review-status').textContent=text;};
function timestamp(ms){return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');}
async function list(queue=false){
 const data=await api(null,queue?'?queue=1':'');$('review-list').replaceChildren();
 $('teacher-queue').hidden=!data.admin;
 $('credit-management').hidden=!data.admin;
 $('plan-management').hidden=!data.admin;
 if(!data.sessions.length)node('p',queue?'目前沒有學生提交的覆核。':'還沒有保存的面試。請在開始前勾選錄音與復盤。',$('review-list'));
 for(const s of data.sessions.filter(s=>deviceTest?String(s.mode).startsWith('device-test-'):!String(s.mode).startsWith('device-test-'))){
  const row=node('div',undefined,$('review-list'));row.className='review-row';
  button(new Date(s.created_at).toLocaleString()+' · '+(String(s.mode).startsWith('device-test-')?'設備短測':s.parent_id?'重答練習':'模擬面試'),row,()=>open(s.id));
  node('span',s.reviewed_at?'老師已覆核':s.review_requested?'待老師覆核':s.ended?'已保存':'保存中／未完成',row);
 }
}
async function play(data,target){
 notice('載入私人錄音…');const chunks=[];
 for(const seq of data.chunks){const part=await api(null,'?id='+data.session.id+'&chunk='+seq);const binary=atob(part.encoded.replace(/\s/g,''));chunks.push(Uint8Array.from(binary,c=>c.charCodeAt(0)));}
 if(!chunks.length){node('p','沒有錄音片段。',target);return;}
 const src=url(new Blob(chunks,{type:data.session.mime}));const player=node('audio',undefined,target);player.controls=true;player.src=src;
 const link=node('a','下載錄音',target);link.href=src;link.download='OTC-interview-'+data.session.id+(data.session.mime.includes('mp4')?'.m4a':'.webm');
 notice(data.session.upload_complete?'錄音已載入。字幕時間為大約位置。':'錄音不完整，請勿當作完整面試紀錄。');return player;
}
async function open(id){
 const version=++viewVersion;const data=await api(null,'?id='+id);if(version!==viewVersion)return;
 clearUrls();selected=id;const s=data.session,pane=$('review-detail');pane.replaceChildren();
 node('h3',new Date(s.created_at).toLocaleString()+(deviceTest?' 設備短測復盤':' 面試復盤'),pane);
 node('p','保存至 '+new Date(s.expires_at).toLocaleString()+'。自動字幕可能有誤，請以錄音核對。',pane);
 node('h3','1. 錄音回放',pane);const audioPane=node('div',undefined,pane);let player;
 button('載入錄音',audioPane,async()=>{if(player)return;player=await play(data,audioPane)});
 if(!s.upload_complete)node('p','錄音未完成保存或瀏覽器未支援錄音，以下文字可能不完整。',audioPane);
 if(data.owner&&!s.ended&&!(recording?.reviewId===id&&!recording.reviewEnded))button('結束並整理未完成紀錄',pane,async()=>{await api({id,action:'complete',chunks:data.chunks.length});await open(id);await list()});
 node('h3','2. 逐題復盤',pane);
 const turns=node('div',undefined,pane);
 for(const t of s.turns){const row=node('div',undefined,turns);row.className='review-turn';
  button(timestamp(t.at)+' '+({student:'學生',examiner:'考官',feedback:'面試總評'}[t.role]),row,async()=>{if(!player)player=await play(data,audioPane);if(player){player.currentTime=Math.max(0,t.at/1000-4);await player.play()}});
  node('p',t.text,row);
 }
 if(!s.turns.some(t=>t.role==='student'))node('p','未取得學生回答字幕，不能據此作逐題 AI 點評。可聽回錄音並提交老師。',turns);
 if(s.feedback){node('h4','本輪口頭總評',pane);node('p',s.feedback,pane);}
 node('h3','3. 改善指導',pane);
 node('p','AI 建議只根據自動字幕，不評分，也不評估發音、語速或錄取機會。每輪只生成一次，會使用 API 額度。',pane);
 if(data.owner&&s.ended&&s.analysis_state==='none')button('生成逐題建議',pane,async()=>{notice('正在生成，請勿重複提交…');await api({id,action:'analyse'});await open(id);notice('逐題建議已保存，請核對引用的回答。')});
 if(['pending','failed'].includes(s.analysis_state))node('p',s.analysis_state==='pending'?'AI 復盤處理中。稍後重新開啟；如一直未完成，請聯絡 OTC。':'AI 復盤未完成，請交由老師覆核。系統不會自動再次收費提交。',pane);
 if(s.analysis){node('p',s.analysis.summary,pane);for(const item of s.analysis.questions){const d=node('article',undefined,pane);d.className='review-turn';node('h4',item.question,d);for(const [label,key]of [['回答依據','evidence'],['已有優點','strength'],['改善重點','improvement'],['練習方法','practice'],['表達示例，請確認真實經歷','example']]){node('strong',label,d);node('p',item[key],d);}
  if(data.owner&&!deviceTest)button('重答這一題',d,()=>chooseRetry(s,item.question));
 }}
 if(!deviceTest){node('h3','4. 重答與比較',pane);
 node('p','選一道題重新進行語音練習。新一輪使用一個面試次數；保存後可對照兩輪回答，並生成文字比較。',pane);
 if(data.owner)for(const t of s.turns.filter(t=>t.role==='examiner').slice(0,12))button('練習：'+t.text.slice(0,75),pane,()=>chooseRetry(s,t.text));
 if(s.parent_id)button('查看原面試',pane,()=>open(s.parent_id));
 const children=await api();if(version!==viewVersion)return;
 for(const child of children.sessions.filter(x=>x.parent_id===id))button('查看重答 '+new Date(child.created_at).toLocaleString(),pane,()=>open(child.id));
 }
 node('h3',deviceTest?'支援與老師覆核':'5. 老師覆核',pane);
 if(s.teacher_note){node('p','老師意見（'+new Date(s.reviewed_at).toLocaleString()+'）',pane);node('p',s.teacher_note,pane);}
 else node('p',s.review_requested?'已提交覆核，等待老師處理。老師意見由真人填寫，系統不會自動假設已覆核。':'提交後，獲授權的 OTC 老師可查看本輪錄音、字幕和 AI 建議。覆核時間請與 OTC 約定。',pane);
 if(data.owner&&s.ended)button(s.review_requested?'撤回老師存取':'同意並提交老師',pane,async()=>{await api({id,action:s.review_requested?'withdraw':'request-teacher'});await open(id);await list()});
 if(data.admin&&s.review_requested){const label=node('label','老師意見',pane),input=node('textarea',undefined,label);input.rows=7;input.maxLength=10000;input.value=s.teacher_note;button('保存老師意見',pane,async()=>{await api({id,action:'teacher',note:input.value});await open(id);notice('老師意見已保存。')});}
 if(data.owner){button('刪除此輪錄音與復盤',pane,async()=>{if(!await window.otcI18n.confirm('刪除本輪錄音、字幕、AI 建議和老師意見？此操作無法復原。'))return;const r=await fetch(endpoint+'&id='+id,{method:'DELETE'});if(!r.ok)throw Error('刪除未完成。');clearUrls();pane.replaceChildren();await list();notice('已刪除本輪紀錄。')});}
}
function chooseRetry(s,question){retry={parentId:s.id,focus:question};$('retry-focus').textContent='下一輪重答：'+question;$('save-review').checked=true;$('start').scrollIntoView({behavior:'smooth',block:'center'});notice('已選好重答題目。請回到上方開始新一輪，將使用一個面試次數。');}
function encoded(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('未能讀取錄音。'));reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.readAsDataURL(blob)});}
function enqueue(s,fn){s.queue=s.queue.then(fn).catch(e=>{s.saveError=e;notice('保存未完成：'+e.message+' 請勿關閉頁面，可先下載備份後重試。')});}
function capture(s,role,text,id){
 if(!s.reviewEnabled||!text?.trim())return;const key=role+':'+id;
 if(s.turns.some(t=>t.id===key))return;
 const at=s.times.get(id)??Math.max(0,Date.now()-s.recordedAt);
 s.turns.push({id:key,role,text,at});s.turns.sort((a,b)=>a.at-b.at);
 if(role==='feedback')s.savedFeedback+=text+'\n';
 enqueue(s,()=>saveTurns(s));
}
async function saveTurns(s){if(!s.reviewId)return;await api({id:s.reviewId,action:'save',turns:s.turns,feedback:s.savedFeedback});}
async function upload(s,blob,seq){const b64=await encoded(blob);await api({id:s.reviewId,action:'audio',seq,mime:s.recorder.mimeType,encoded:b64});s.uploaded.add(seq);}
async function finalize(s){
 s.saveError=null;await s.queue;await saveTurns(s);
 for(let i=0;i<s.blobs.length;i++)if(!s.uploaded.has(i))await upload(s,s.blobs[i],i);
 const result=await api({id:s.reviewId,action:'complete',chunks:s.blobs.length});
 notice(result.complete?'錄音、字幕及總評已保存。請在下方開啟本輪復盤。':'文字已保存，但沒有完整錄音。可開啟紀錄查看及提交老師。');
 s.persisted=true;window.dispatchEvent(new Event('review-statechange'));
 await list();await open(s.reviewId);$('retry-save').hidden=true;
}
const review={
 busy(){return !!(recording?.reviewEnded&&!recording.persisted)},
 options(){return $('save-review')?.checked?{saveReview:true,...retry}:{}},
 prepare(s){
  s.reviewEnabled=!!$('save-review')?.checked;if(!s.reviewEnabled)return;
  if(typeof MediaRecorder==='undefined'||!(window.AudioContext||window.webkitAudioContext))throw Error('此瀏覽器不支援錄音復盤。可取消勾選錄音，或改用新版 Chrome / Safari。');
  s.turns=[];s.times=new Map();s.savedFeedback='';s.blobs=[];s.uploaded=new Set();s.queue=Promise.resolve();
  s.context=new (window.AudioContext||window.webkitAudioContext)();s.destination=s.context.createMediaStreamDestination();s.context.createMediaStreamSource(s.stream).connect(s.destination);
  s.context.resume().catch(()=>{});
  const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));
  if(!mime)throw Error('此瀏覽器沒有支援的錄音格式，請取消錄音或改用新版 Chrome / Safari。');
  s.recorder=new MediaRecorder(s.destination.stream,{mimeType:mime,audioBitsPerSecond:32000});
  s.recorder.ondataavailable=e=>{for(let offset=0;offset<e.data.size;offset+=500000){const blob=e.data.slice(offset,offset+500000,s.recorder.mimeType);const seq=s.blobs.length;s.blobs.push(blob);if(s.reviewId)enqueue(s,()=>upload(s,blob,seq));}};
 },
 remote(s,stream){if(s.context)s.context.createMediaStreamSource(stream).connect(s.destination)},
 start(s){if(!s.reviewEnabled)return;s.recordedAt=Date.now();s.recorder.start(15000);recording=s;retry=undefined;$('retry-focus').textContent='';notice('正在錄音並保存復盤。結束後請等候「已保存」提示再離開。');},
 event(s,m){if(!s.reviewEnabled)return;
  if(m.type==='input_audio_buffer.speech_started'&&m.item_id)s.times.set(m.item_id,Math.max(0,Date.now()-s.recordedAt));
  if(m.type==='response.output_audio_transcript.delta'&&m.item_id&&!s.times.has(m.item_id))s.times.set(m.item_id,Math.max(0,Date.now()-s.recordedAt));
  if(m.type==='conversation.item.created'&&m.item?.role==='assistant')s.times.set(m.item.id,Math.max(0,Date.now()-s.recordedAt));
  if(m.type==='conversation.item.input_audio_transcription.completed')capture(s,'student',m.transcript,m.item_id);
  if(m.type==='conversation.item.input_audio_transcription.failed')notice('部分回答未能轉成文字，請用錄音核對或交由老師。');
  if(m.type==='response.output_audio_transcript.done')capture(s,s.feedbackRequested?'feedback':'examiner',m.transcript,m.item_id||m.response_id);
 },
 end(s){if(!s.reviewEnabled||s.reviewEnded){return;}s.reviewEnded=true;window.dispatchEvent(new Event('review-statechange'));const close=()=>{s.destination?.stream.getTracks().forEach(t=>t.stop());s.context?.close().catch(()=>{});};
  if(!s.reviewId){close();return;}
  const done=async()=>{close();notice('正在保存本輪復盤，請暫勿關閉頁面…');
   try{await finalize(s)}catch(e){notice('保存未完成：'+e.message+'。請下載備份並重試保存。');$('retry-save').hidden=false;}
   if(s.blobs.length){const a=$('recording-backup');a.href=URL.createObjectURL(new Blob(s.blobs,{type:s.recorder.mimeType}));backupUrls.push(a.href);a.download='OTC-interview-backup'+(s.recorder.mimeType.includes('mp4')?'.m4a':'.webm');a.hidden=false;}
  };
  if(s.recorder?.state==='recording'){s.recorder.onstop=done;s.recorder.stop()}else done();
 }
};
window.otcReview=review;
$('reload-reviews').onclick=()=>list().catch(e=>notice(e.message));
$('teacher-queue').onclick=()=>list(true).catch(e=>notice(e.message));
$('retry-save').onclick=()=>{if(recording)finalize(recording).catch(e=>notice(e.message))};
$('clear-retry').onclick=()=>{retry=undefined;$('retry-focus').textContent='';};
window.addEventListener('beforeunload',e=>{if(recording&&!recording.persisted){e.preventDefault();e.returnValue='';}});
window.addEventListener('pagehide',()=>{clearUrls();backupUrls.forEach(URL.revokeObjectURL)});
list().catch(e=>notice(e.message));
