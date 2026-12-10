import {pilotGate,reviewSchema,reviewTeacher} from './interview-review.mjs';
const error=(status,message)=>Object.assign(Error(message),{status});
export async function creditSchema(q){
 await q`CREATE TABLE IF NOT EXISTS otc_interview_credit_audit (
 id uuid PRIMARY KEY,teacher_id text NOT NULL,student_id text NOT NULL,kind text NOT NULL,
 amount integer NOT NULL,valid_days integer NOT NULL,note text NOT NULL DEFAULT '',
 remaining_after integer NOT NULL,expires_after timestamptz NOT NULL,created_at timestamptz NOT NULL DEFAULT now())`;
}
export function validateCreditRequest(body){
 if(!body||typeof body.email!=='string'||body.email.length>254||!/^\S+@\S+\.\S+$/.test(body.email.trim()))throw error(400,'請填寫學生註冊電郵。');
 const email=body.email.trim().toLowerCase();
 if(!['add','revoke'].includes(body.action)||typeof body.requestId!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(body.requestId))throw error(400,'操作格式不符。');
 if(body.action==='add'&&(!Number.isInteger(body.amount)||body.amount<1||body.amount>100||!Number.isInteger(body.days)||body.days<1||body.days>90))throw error(400,'增加次數須為 1–100，有效期須為 1–90 天。');
 if(typeof body.note!=='string'||body.note.length>500)throw error(400,'備註最多 500 字。');
 return {email,kind:body.action,amount:body.action==='add'?body.amount:0,days:body.action==='add'?body.days:0,note:body.note,requestId:body.requestId};
}
export function creditHandler({identity,assertSameOrigin,fail,sql,env=process.env,teacher=reviewTeacher}){
 return async(req,res)=>{res.setHeader('Cache-Control','private, no-store');try{
  pilotGate(env);if(!['GET','POST'].includes(req.method))return res.status(405).end();
  assertSameOrigin(req);const actor=await identity(req),q=sql();
  await reviewSchema(q);if(await teacher(actor,q)!=='admin')throw error(403,'只供獲授權老師管理面試次數。');
  await creditSchema(q);
  let b={};if(req.method==='POST')try{b=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{throw error(400,'要求格式不符。')}
  const change=req.method==='POST'?validateCreditRequest(b):null;
  const email=change?.email||String(req.query?.email||'').trim().toLowerCase();
  if(!email||email.length>254)throw error(400,'請輸入學生註冊電郵後查詢。');
  const students=await q`SELECT id,name,email,"emailVerified" AS verified FROM neon_auth."user" WHERE lower(email)=${email} LIMIT 1`;
  const student=students[0];if(!student)throw error(404,'找不到此電郵的註冊帳戶，請先讓學生在測試版註冊。');
  if(!student.verified)throw error(409,'此學生尚未驗證電郵，完成驗證後才可分配次數。');
  if(change){
   const {requestId,kind,amount,days,note}=change;
   let result;
   try{
    if(kind==='add')result=await q`WITH changed AS (
     INSERT INTO otc_interview_grants(user_id,remaining_sessions,expires_at,revoked_at) VALUES (${student.id},${amount},now()+${days}*interval '1 day',NULL)
     ON CONFLICT(user_id) DO UPDATE SET
      remaining_sessions=CASE WHEN otc_interview_grants.expires_at>now() AND otc_interview_grants.revoked_at IS NULL THEN otc_interview_grants.remaining_sessions+EXCLUDED.remaining_sessions ELSE EXCLUDED.remaining_sessions END,
      expires_at=CASE WHEN otc_interview_grants.expires_at>now() AND otc_interview_grants.revoked_at IS NULL THEN greatest(otc_interview_grants.expires_at,EXCLUDED.expires_at) ELSE EXCLUDED.expires_at END,revoked_at=NULL
     WHERE CASE WHEN otc_interview_grants.expires_at>now() AND otc_interview_grants.revoked_at IS NULL THEN otc_interview_grants.remaining_sessions+EXCLUDED.remaining_sessions ELSE EXCLUDED.remaining_sessions END<=100
     RETURNING remaining_sessions,expires_at
    ) INSERT INTO otc_interview_credit_audit(id,teacher_id,student_id,kind,amount,valid_days,note,remaining_after,expires_after)
      SELECT ${requestId},${actor.id},${student.id},${kind},${amount},${days},${note},remaining_sessions,expires_at FROM changed RETURNING remaining_after,expires_after`;
    else result=await q`WITH changed AS (UPDATE otc_interview_grants SET revoked_at=now() WHERE user_id=${student.id} RETURNING remaining_sessions,expires_at)
     INSERT INTO otc_interview_credit_audit(id,teacher_id,student_id,kind,amount,valid_days,note,remaining_after,expires_after)
     SELECT ${requestId},${actor.id},${student.id},${kind},0,0,${note},remaining_sessions,expires_at FROM changed RETURNING remaining_after,expires_after`;
   }catch(e){
    if(e.code!=='23505')throw e;
    // The duplicate audit key rolls back the grant change in the same SQL statement.
    const prior=await q`SELECT remaining_after,expires_after FROM otc_interview_credit_audit WHERE id=${requestId} AND teacher_id=${actor.id} AND student_id=${student.id} AND kind=${kind} AND amount=${amount} AND valid_days=${days} AND note=${note}`;
    if(!prior.length)throw error(409,'此操作編號已使用，請重新查詢後再操作。');result=prior;
   }
   if(!result.length)throw error(409,kind==='add'?'分配後餘額不可超過 100 次，請減少增加次數。':'此學生尚無可停用的面試權限。');
  }
  const grants=await q`SELECT remaining_sessions,expires_at,revoked_at,(expires_at>now() AND revoked_at IS NULL) AS active FROM otc_interview_grants WHERE user_id=${student.id}`;
  const history=await q`SELECT kind,amount,valid_days,note,remaining_after,expires_after,created_at FROM otc_interview_credit_audit WHERE student_id=${student.id} ORDER BY created_at DESC LIMIT 20`;
  const grant=grants[0];return res.json({student:{name:student.name,email:student.email},grant:grant?{remaining:grant.active?Number(grant.remaining_sessions):0,expires:grant.expires_at,revoked:!!grant.revoked_at,active:grant.active}:null,history,saved:!!change});
 }catch(e){fail(res,e)}};
}
