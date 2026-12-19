'use strict';
const bad=(message,status=400)=>Object.assign(new Error(message),{status});
const strings=(o,keys,max=400)=>Object.fromEntries(keys.filter(k=>typeof o?.[k]==='string').map(k=>[k,o[k].slice(0,max)]));
const profileKeys=['education','gradeScale','grade','langTest','langScore','budget','currency','targetCountry','targetCourse','targetLevel','goal','qualificationCountry','intake'];
const ejuKeys=['session','japanese','writing','general','math1','math2','physics','chemistry','biology','english'];
const stages=['資格預審','準備材料','院校申請','錄取與費用','簽證／居留申請','已完成','暫停'];
function cleanDraft(b){
 if(!b||typeof b!=='object'||Array.isArray(b)||JSON.stringify(b).length>110000)throw bad('方案格式或大小不符。');
 const selected=Array.isArray(b.compare)?[...new Set(b.compare.filter(x=>typeof x==='string'&&/^(course|route|eju):[A-Za-z0-9:._/-]{1,240}$/.test(x)))].slice(0,8):[];
 const projects=Array.isArray(b.projects)?b.projects.slice(0,30).map(p=>({
  id:String(p?.id??'').slice(0,100),...strings(p,['title','owner','next','due'],500),stage:stages.includes(p?.stage)?p.stage:'資格預審',
  tasks:Array.isArray(p?.tasks)?p.tasks.slice(0,50).map(t=>({...strings(t,['name','owner'],300),done:t?.done===true})).filter(t=>t.name):[]
 })).filter(p=>p.id&&p.title):[];
 return {profile:strings(b.profile,profileKeys),eju:strings(b.eju,ejuKeys),compare:selected,projects};
}
function scopeFor(user,role,scope){if(scope==='admin'&&role!=='admin')throw bad('此功能只供 OTC 管理員使用。',403);if(!user?.id||user.emailVerified!==true)throw bad('請先登入並驗證電郵。',401);return scope==='admin'?'admin':'own';}
function validateReview(b){
 if(typeof b?.userId!=='string'||b.userId.length>128||!b.userId)throw bad('帳戶編號無效。');
 if(!['待顧問核對','待客戶補件','已核對初步方案'].includes(b.status)||typeof b.note!=='string'||b.note.length>3000||!Number.isInteger(b.revision)||b.revision<0)throw bad('核對資料格式不符。');
 return {userId:b.userId,status:b.status,note:b.note,revision:b.revision};
}
module.exports={cleanDraft,scopeFor,validateReview,bad};
