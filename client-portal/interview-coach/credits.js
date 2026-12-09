const $=id=>document.getElementById(id),panel=$('credit-panel');
let studentEmail='',pending=false,hasGrant=false;
const keys=new Map();
function el(tag,text,parent){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;parent?.append(n);return n;}
function field(label,type,value,parent){const row=el('label',label,parent),input=el('input',undefined,row);input.type=type;input.value=value;return input;}
async function call(body,email){const r=await fetch('/api/interview-coach/?credits=1'+(email?'&email='+encodeURIComponent(email):''),body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});const data=await r.json();if(!r.ok)throw Error(data.error||'操作未完成，請重試。');return data;}
$('credit-management').onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden)email.focus()};
el('h3','面試次數管理',panel);
el('p','按學生已驗證的註冊電郵分配。增加次數會加在有效餘額上，並保留較晚的到期日；已過期或停用的餘額不會累加。',panel);
const form=el('form',undefined,panel),email=field('學生註冊電郵','email','',form);email.required=true;email.maxLength=254;email.autocomplete='off';
const search=el('button','查詢學生',form);search.type='submit';
const message=el('p','請先輸入電郵查詢。',panel);message.setAttribute('role','status');message.setAttribute('aria-live','polite');
const details=el('div',undefined,panel),edit=el('form',undefined,panel);edit.hidden=true;
const amount=field('增加面試次數','number','3',edit);amount.min='1';amount.max='100';amount.required=true;
const days=field('有效期（由現在起計，天）','number','14',edit);days.min='1';days.max='90';days.required=true;
const note=field('備註（選填）','text','',edit);note.maxLength=500;
const add=el('button','確認增加次數',edit);add.type='submit';
const revoke=el('button','停用面試權限',edit);revoke.type='button';
const history=el('div',undefined,panel);
function locked(value){pending=value;for(const n of [email,search,amount,days,note,add,revoke])n.disabled=value;revoke.disabled=value||!hasGrant;}
function render(data){studentEmail=email.value.trim().toLowerCase();edit.hidden=false;details.replaceChildren();history.replaceChildren();
 el('h4',data.student.name+'（'+data.student.email+'）',details);
 el('p',data.grant?'可用次數：'+data.grant.remaining+'；到期：'+new Date(data.grant.expires).toLocaleString()+(data.grant.revoked?'；已停用':!data.grant.active?'；已過期':''):'尚未分配面試次數。',details);
 hasGrant=!!data.grant;revoke.disabled=!hasGrant;
 el('h4','最近操作',history);if(!data.history.length)el('p','尚無分配記錄。',history);
 for(const row of data.history)el('p',new Date(row.created_at).toLocaleString()+'：'+(row.kind==='add'?'增加 '+row.amount+' 次，有效期至少 '+row.valid_days+' 天':'停用面試權限')+'；操作後帳面餘額 '+row.remaining_after+' 次'+(row.note?'；'+row.note:''),history);
}
email.oninput=()=>{studentEmail='';edit.hidden=true;details.replaceChildren();history.replaceChildren();message.textContent='電郵已更改，請重新查詢。';};
form.onsubmit=async event=>{event.preventDefault();if(pending)return;locked(true);edit.hidden=true;studentEmail='';try{const data=await call(null,email.value.trim());render(data);message.textContent='已找到已驗證的學生帳戶。'}catch(e){details.replaceChildren();history.replaceChildren();message.textContent=e.message}finally{locked(false)}};
async function change(action){
 if(pending||!studentEmail||studentEmail!==email.value.trim().toLowerCase())return;
 const body={email:studentEmail,action,amount:Number(amount.value),days:Number(days.value),note:note.value.trim()};
 if(action==='add'&&(!Number.isInteger(body.amount)||body.amount<1||body.amount>100||!Number.isInteger(body.days)||body.days<1||body.days>90)){message.textContent='次數須為 1–100，有效期須為 1–90 天。';return;}
 if(!await window.otcI18n.confirm(action==='add'?'為 '+studentEmail+' 增加 '+body.amount+' 次面試，有效期至少 '+body.days+' 天？':'停用 '+studentEmail+' 的面試權限？已有錄音和復盤仍會保留，已連線的面試不會立即中斷。'))return;
 const signature=JSON.stringify(body);if(!keys.has(signature))keys.set(signature,crypto.randomUUID());body.requestId=keys.get(signature);
 locked(true);try{const data=await call(body);keys.delete(signature);render(data);message.textContent=action==='add'?'次數已分配。學生刷新面試頁即可使用，毋須重新登入。':'面試權限已停用。';}catch(e){message.textContent=e.message+' 若網絡中斷，可用相同內容重試，不會重複增加次數。';}finally{locked(false)}
}
edit.onsubmit=e=>{e.preventDefault();change('add')};revoke.onclick=()=>change('revoke');
