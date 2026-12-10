import {randomUUID} from 'node:crypto';
import {Temporal} from '@js-temporal/polyfill';
import {pilotGate,reviewSchema,reviewTeacher} from './interview-review.mjs';
import {creditSchema} from './interview-credits.mjs';
import {scheduleDeadline} from './interview-lifecycle.mjs';
const err=(status,message)=>Object.assign(Error(message),{status});
const uuid=s=>typeof s==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(s);
export async function planSchema(q){
 await q`CREATE TABLE IF NOT EXISTS otc_interview_plans(id uuid PRIMARY KEY,candidate_email text NOT NULL,title text NOT NULL,profile text NOT NULL,timezone text NOT NULL,user_id text,valid_from timestamptz,expires_at timestamptz,activated_at timestamptz,active boolean NOT NULL DEFAULT false,revision integer NOT NULL DEFAULT 1,created_by text NOT NULL,created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now())`;
 await q`CREATE UNIQUE INDEX IF NOT EXISTS otc_one_active_interview_plan ON otc_interview_plans(user_id) WHERE active=true`;
 await q`CREATE TABLE IF NOT EXISTS otc_interview_rounds(plan_id uuid NOT NULL REFERENCES otc_interview_plans(id) ON DELETE CASCADE,round_no integer NOT NULL CHECK(round_no BETWEEN 1 AND 5),title text NOT NULL,goal text NOT NULL,questions jsonb NOT NULL,starts_at timestamptz,ends_at timestamptz,used_at timestamptz,session_id uuid,PRIMARY KEY(plan_id,round_no))`;
 await q`ALTER TABLE otc_interview_rounds ADD COLUMN IF NOT EXISTS backup boolean NOT NULL DEFAULT false`;
 await q`CREATE TABLE IF NOT EXISTS otc_interview_live_calls(id uuid PRIMARY KEY,user_id text NOT NULL,plan_id uuid REFERENCES otc_interview_plans(id),round_no integer,call_id text,deadline timestamptz NOT NULL,created_at timestamptz NOT NULL DEFAULT now(),ended_at timestamptz,end_reason text,workflow_id text,deployment_id text,probe boolean NOT NULL DEFAULT false)`;
 await q`CREATE TABLE IF NOT EXISTS otc_interview_plan_audit(id uuid PRIMARY KEY,plan_id uuid NOT NULL,actor_id text NOT NULL,action text NOT NULL,created_at timestamptz NOT NULL DEFAULT now())`;
}
export function localInstant(local,timezone){
 try{if(typeof local!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local))throw Error();return Temporal.PlainDateTime.from(local).toZonedDateTime(timezone,{disambiguation:'reject'}).toInstant().toString()}catch{throw err(400,'本地日期或時區不符，或該時刻遇上夏令時間重複／跳時，請選另一時刻。')}
}
export function validatePlan(b){
 if(typeof b.candidateEmail!=='string'||b.candidateEmail.length>254||!/^\S+@\S+\.\S+$/.test(b.candidateEmail.trim()))throw err(400,'請填寫學生預計使用的註冊電郵。');
 if(typeof b.title!=='string'||!b.title.trim()||b.title.length>160||typeof b.profile!=='string'||b.profile.length>6000)throw err(400,'計劃名稱或背景資料格式不符。');
 if(typeof b.timezone!=='string'||b.timezone.length>100)throw err(400,'請選擇所在地時區。');
 try{new Intl.DateTimeFormat('en',{timeZone:b.timezone}).format()}catch{throw err(400,'請選擇有效的所在地時區。')}
 if(!Array.isArray(b.rounds)||b.rounds.length!==5)throw err(400,'每份計劃必須有五輪面試。');
 for(const r of b.rounds){if(typeof r.title!=='string'||!r.title.trim()||r.title.length>100||typeof r.goal!=='string'||r.goal.length>1500||!Array.isArray(r.questions)||r.questions.length<4||r.questions.length>12)throw err(400,'每輪須有標題及 4–12 道主問題。');for(const x of r.questions)if(typeof x.question!=='string'||!x.question.trim()||x.question.length>1000||!Array.isArray(x.followups)||x.followups.length>3||x.followups.some(f=>typeof f!=='string'||f.length>1000))throw err(400,'題目或追問格式不符。');}
 return {email:b.candidateEmail.trim().toLowerCase(),title:b.title.trim(),profile:b.profile,timezone:b.timezone,rounds:b.rounds};
}
export function validateSchedule(b,rounds,now=Date.now()){
 const from=localInstant(b.validFrom,b.timezone),until=localInstant(b.expires,b.timezone);
 if(new Date(until)<=new Date(from)||new Date(until)-new Date(from)>90*86400000)throw err(400,'整體有效期須為正數，最長 90 天。');
 if(!Array.isArray(b.slots)||b.slots.length!==5)throw err(400,'請設定五輪的開始與結束時刻。');
 const slots=b.slots.map((slot,i)=>{
  if(rounds[i]?.used_at)return {start:rounds[i].starts_at,end:rounds[i].ends_at};
  const start=localInstant(slot.start,b.timezone),end=localInstant(slot.end,b.timezone);
  if(new Date(end)-new Date(start)!==1800000)throw err(400,'每輪時段必須恰好 30 分鐘。');
  if(new Date(start).getTime()<now||new Date(start)<new Date(from)||new Date(end)>new Date(until))throw err(400,'未使用輪次須安排在未來及整體有效期內。');
  return {start,end};
 });
 for(let i=1;i<slots.length;i++)if(new Date(slots[i].start)<new Date(slots[i-1].end))throw err(400,'五輪時段須依次安排，不能重疊。');
 return {from,until,slots};
}
export async function studentPlan(q,user){
 await planSchema(q);
 const rows=await q`SELECT * FROM otc_interview_plans WHERE user_id=${user.id} ORDER BY created_at DESC LIMIT 1`;
 if(!rows.length)return null;const plan=rows[0];
 const rounds=await q`SELECT round_no,title,goal,starts_at,ends_at,used_at,backup FROM otc_interview_rounds WHERE plan_id=${plan.id} ORDER BY round_no`;
 return {id:plan.id,title:plan.title,profile:plan.profile,timezone:plan.timezone,active:plan.active,validFrom:plan.valid_from,expires:plan.expires_at,rounds};
}
export function roundWindow(r,plan,now=Date.now(),firstStart){
 if(!r.backup)return new Date(r.starts_at).getTime()<=now&&now<new Date(r.ends_at).getTime()?{start:r.starts_at,end:r.ends_at}:null;
 if(now<new Date(firstStart||plan.validFrom).getTime()||now<new Date(plan.validFrom).getTime()||now>=new Date(plan.expires).getTime())return null;
 const t=Temporal.Instant.fromEpochMilliseconds(now).toZonedDateTimeISO(plan.timezone);
 if(t.hour<20||t.hour>=21)return null;
 const date=t.toPlainDate().toString();return {start:localInstant(date+'T20:00',plan.timezone),end:localInstant(date+'T21:00',plan.timezone)};
}
export async function roundContext(q,user,b){
 const plan=await studentPlan(q,user);if(!plan)return null;
 if(!plan.active)throw err(403,'你的五輪計劃尚未啟用，請等候 OTC 確認時段。');
 if(!Number.isInteger(b.roundNo)||b.roundNo<1||b.roundNo>5)throw err(400,'請選擇本輪預約。');
 const rows=await q`SELECT p.profile,p.title AS plan_title,r.* FROM otc_interview_plans p JOIN otc_interview_rounds r ON r.plan_id=p.id WHERE p.id=${plan.id} AND p.user_id=${user.id} AND p.active=true AND p.valid_from<=now() AND p.expires_at>now() AND r.round_no=${b.roundNo} AND r.used_at IS NULL`;
 const first=plan.rounds[0];const window=rows[0]&&roundWindow(rows[0],plan,Date.now(),first?.starts_at);
 if(!window)throw err(403,'尚未到可用時段、已超時，或這一輪已使用。備份輪可在有效期內每晚 20:00–21:00 使用；次數未扣除。');
 rows[0].windowStart=window.start;rows[0].windowEnd=window.end;
 return {...rows[0],planId:plan.id};
}
export async function reserveRound(q,user,context){
 const id=randomUUID();
 const rows=await q`WITH slot AS (SELECT r.plan_id,r.round_no,${context.windowEnd||context.ends_at}::timestamptz AS ends_at FROM otc_interview_rounds r JOIN otc_interview_plans p ON p.id=r.plan_id WHERE p.id=${context.planId} AND p.user_id=${user.id} AND p.active=true AND p.valid_from<=now() AND p.expires_at>now() AND r.round_no=${context.round_no} AND r.used_at IS NULL AND ${context.windowStart||context.starts_at}::timestamptz<=now() AND ${context.windowEnd||context.ends_at}::timestamptz>now() FOR UPDATE OF p,r), credit AS (UPDATE otc_interview_grants SET remaining_sessions=remaining_sessions-1 WHERE user_id=${user.id} AND remaining_sessions>0 AND expires_at>now() AND revoked_at IS NULL AND EXISTS(SELECT 1 FROM slot) RETURNING remaining_sessions), live AS (INSERT INTO otc_interview_live_calls(id,user_id,plan_id,round_no,deadline) SELECT ${id},${user.id},slot.plan_id,slot.round_no,least(slot.ends_at,now()+interval '30 minutes') FROM slot,credit RETURNING id,deadline), used AS (UPDATE otc_interview_rounds SET used_at=now(),session_id=${id} WHERE plan_id=${context.planId} AND round_no=${context.round_no} AND EXISTS(SELECT 1 FROM live) RETURNING round_no) SELECT live.id,live.deadline,credit.remaining_sessions FROM live,credit,used`;
 if(!rows.length)throw err(403,'此輪不可開始，請刷新確認時段及剩餘次數。');
 return rows[0];
}
export function planHandler({identity,assertSameOrigin,fail,sql,env=process.env,teacher=reviewTeacher,schedule=scheduleDeadline}){
 return async(req,res)=>{res.setHeader('Cache-Control','private, no-store');try{
  pilotGate(env);if(!['GET','POST'].includes(req.method))return res.status(405).end();assertSameOrigin(req);const user=await identity(req),q=sql();await reviewSchema(q);await planSchema(q);const admin=await teacher(user,q)==='admin';
  let b={};if(req.method==='POST')try{b=typeof req.body==='string'?JSON.parse(req.body):req.body||{}}catch{throw err(400,'要求格式不符。')}
  if(!admin){if(req.method!=='GET')throw err(403,'只供老師管理計劃。');return res.json({admin:false,plan:await studentPlan(q,user),serverNow:new Date().toISOString()});}
  const id=String(req.query?.id||b.id||'');
  if(req.method==='GET'){
   if(req.query?.probe){const r=await q`SELECT ended_at,end_reason FROM otc_interview_live_calls WHERE id=${String(req.query.probe)} AND user_id=${user.id} AND probe=true`;return res.json({probe:r[0]||null});}
   if(!id){const plans=await q`SELECT id,title,candidate_email,timezone,user_id IS NOT NULL AS bound,active,expires_at FROM otc_interview_plans ORDER BY created_at DESC LIMIT 100`;return res.json({admin:true,plans});}
   const rows=await q`SELECT * FROM otc_interview_plans WHERE id=${id}`;if(!rows.length)throw err(404,'找不到計劃。');const rounds=await q`SELECT * FROM otc_interview_rounds WHERE plan_id=${id} ORDER BY round_no`;return res.json({admin:true,plan:rows[0],rounds});
  }
  if(b.action==='probe'){
   const probe=randomUUID(),deadline=new Date(Date.now()+5000).toISOString();await q`INSERT INTO otc_interview_live_calls(id,user_id,deadline,probe,deployment_id) VALUES (${probe},${user.id},${deadline},true,${env.VERCEL_DEPLOYMENT_ID||''})`;
   const runId=await schedule(probe,deadline);await q`UPDATE otc_interview_live_calls SET workflow_id=${runId} WHERE id=${probe}`;return res.json({probe,deadline});
  }
  if(b.action==='create'){
   const v=validatePlan(b),newId=randomUUID();
   // One statement creates the entire draft, so partial banks cannot be activated.
   const payload=v.rounds.map((r,i)=>({round_no:i+1,...r}));
   await q`WITH p AS (INSERT INTO otc_interview_plans(id,candidate_email,title,profile,timezone,created_by) VALUES (${newId},${v.email},${v.title},${v.profile},${v.timezone},${user.id}) RETURNING id) INSERT INTO otc_interview_rounds(plan_id,round_no,title,goal,questions) SELECT p.id,x.round_no,x.title,x.goal,x.questions FROM p,jsonb_to_recordset(${JSON.stringify(payload)}::jsonb) AS x(round_no integer,title text,goal text,questions jsonb)`;
   return res.json({id:newId,saved:true});
  }
  if(!uuid(id))throw err(400,'計劃編號不符。');const plans=await q`SELECT * FROM otc_interview_plans WHERE id=${id}`;const p=plans[0];if(!p)throw err(404,'找不到計劃。');
  if(b.action==='notify-registration'){
   const {registrationVerified}=await import('./client-registration-trigger.mjs');await registrationVerified(p.candidate_email);return res.json({queued:true});
  }
  if(b.action==='bind'){
   const rows=await q`SELECT id FROM neon_auth."user" WHERE lower(email)=${p.candidate_email} AND "emailVerified"=true`;
   if(!rows.length)throw err(409,'學生尚未註冊並驗證這個電郵，計劃仍保持待綁定。');
   if(p.activated_at)throw err(409,'已啟用計劃不可重新綁定。');
   await q`WITH changed AS (UPDATE otc_interview_plans SET user_id=${rows[0].id},revision=revision+1,updated_at=now() WHERE id=${id} AND activated_at IS NULL RETURNING id) INSERT INTO otc_interview_plan_audit(id,plan_id,actor_id,action) SELECT ${randomUUID()},id,${user.id},'bind' FROM changed`;return res.json({saved:true});
  }
  if(b.action==='save-bank'){
   if(p.activated_at)throw err(409,'已啟用題庫不可覆寫，請另建新計劃。');
   const v=validatePlan({...b,candidateEmail:p.candidate_email});
   const payload=v.rounds.map((r,i)=>({round_no:i+1,...r}));
   const rows=await q`WITH changed AS (UPDATE otc_interview_plans SET title=${v.title},profile=${v.profile},timezone=${v.timezone},revision=revision+1,updated_at=now() WHERE id=${id} AND revision=${b.revision} AND activated_at IS NULL RETURNING id) UPDATE otc_interview_rounds r SET title=x.title,goal=x.goal,questions=x.questions FROM changed,jsonb_to_recordset(${JSON.stringify(payload)}::jsonb) AS x(round_no integer,title text,goal text,questions jsonb) WHERE r.plan_id=changed.id AND r.round_no=x.round_no RETURNING r.round_no`;
   if(rows.length!==5)throw err(409,'計劃已由其他視窗更新，請重新載入。');return res.json({saved:true});
  }
  if(b.action==='schedule'){
   if(!p.user_id)throw err(409,'請先等待學生註冊驗證，再綁定帳戶。');
   const rounds=await q`SELECT * FROM otc_interview_rounds WHERE plan_id=${id} ORDER BY round_no`;
   const v=validateSchedule(b,rounds);
   // Require evidence that durable timeout execution has actually worked on this deployment.
   const ready=await q`SELECT id FROM otc_interview_live_calls WHERE user_id=${user.id} AND probe=true AND deployment_id=${env.VERCEL_DEPLOYMENT_ID||''} AND ended_at>now()-interval '1 hour' AND end_reason='deadline' LIMIT 1`;
   if(!ready.length)throw err(503,'請先按「檢測限時服務」，成功後再啟用預約。');
   await creditSchema(q);
   const slots=v.slots.map((r,i)=>({round_no:i+1,starts_at:r.start,ends_at:r.end,backup:b.slots[i].backup===true}));
   const changed=await q`WITH changed AS (UPDATE otc_interview_plans SET timezone=${b.timezone},valid_from=${v.from},expires_at=${v.until},active=true,activated_at=coalesce(activated_at,now()),revision=revision+1,updated_at=now() WHERE id=${id} AND revision=${b.revision} RETURNING id,user_id,(revision=${p.revision+1} AND ${p.activated_at===null}) AS first_activation), slots AS (UPDATE otc_interview_rounds r SET starts_at=x.starts_at,ends_at=x.ends_at,backup=x.backup FROM changed,jsonb_to_recordset(${JSON.stringify(slots)}::jsonb) AS x(round_no integer,starts_at timestamptz,ends_at timestamptz,backup boolean) WHERE r.plan_id=changed.id AND r.round_no=x.round_no AND r.used_at IS NULL RETURNING r.round_no), allocated AS (INSERT INTO otc_interview_grants(user_id,remaining_sessions,expires_at) SELECT user_id,5,${v.until} FROM changed WHERE first_activation ON CONFLICT(user_id) DO UPDATE SET remaining_sessions=CASE WHEN otc_interview_grants.revoked_at IS NULL AND otc_interview_grants.expires_at>now() THEN otc_interview_grants.remaining_sessions+5 ELSE 5 END,expires_at=greatest(otc_interview_grants.expires_at,EXCLUDED.expires_at),revoked_at=NULL RETURNING remaining_sessions,expires_at), audit AS (INSERT INTO otc_interview_credit_audit(id,teacher_id,student_id,kind,amount,valid_days,note,remaining_after,expires_after) SELECT ${randomUUID()},${user.id},changed.user_id,'add',5,ceil(extract(epoch FROM (${v.until}::timestamptz-now()))/86400)::integer,'五輪計劃首次啟用',allocated.remaining_sessions,allocated.expires_at FROM changed,allocated RETURNING id) SELECT id FROM changed`;
   if(!changed.length)throw err(409,'排程已更新，請重新載入。');return res.json({saved:true});
  }
  throw err(400,'不支援此操作。');
 }catch(e){if(e.code==='23514')e=err(409,'分配後餘額超過上限，請先在次數管理中核對。');if(e.code==='23505')e=err(409,'此學生已有其他已啟用計劃，請先聯絡 OTC 處理。');fail(res,e)}};
}
