import {randomUUID} from 'node:crypto';
export async function registrationSchema(q){
 await q`CREATE TABLE IF NOT EXISTS otc_portal_guardians(user_id text NOT NULL,email text NOT NULL,PRIMARY KEY(user_id,email))`;
 await q`CREATE TABLE IF NOT EXISTS otc_portal_registration_mail(id uuid PRIMARY KEY,user_id text NOT NULL,kind text NOT NULL,recipient text NOT NULL,status text NOT NULL DEFAULT 'pending',attempts integer NOT NULL DEFAULT 0,provider_id text,updated_at timestamptz NOT NULL DEFAULT now(),created_at timestamptz NOT NULL DEFAULT now(),UNIQUE(user_id,kind))`;
}
export function registrationMessage(kind,email,origin='https://overseasuk.com'){
 const office=kind==='office';
 return {subject:office?'OTC 客戶電郵已驗證｜請安排下一步':'OTC Client Centre registration confirmed｜註冊完成及下一步',text:office?`客戶已完成電郵驗證：${email}\n請登入客戶中心核對服務需求。面試輔導客戶需由老師綁定題庫、分配次數及時段；註冊不會自動開通付費服務。\n${origin}/client-portal/manage/`:`Your email is verified and your OTC Client Centre account is ready.\n1. Sign in: ${origin}/client-portal/\n2. For interview preparation, click Interview Coaching / 面試輔導.\n3. OTC has been notified automatically. Please wait for your question bank, practice sessions and time slots to be allocated. You do not need to email us just to confirm registration. Registration does not itself activate paid services.\n4. Once allocated, check the dates, time zone and remaining sessions in your account. Contact office@overseasuk.com if any details are incorrect.\n\n你的電郵已驗證，客戶中心帳戶已建立。請登入客戶中心，面試學生點選「面試輔導」，等待 OTC 分配題庫、次數及時段。Office 已自動收到通知，毋須另寄電郵通知註冊完成。服務開通後請核對日期、所在地時區及餘額。\n\nOTC 海外督導\noffice@overseasuk.com`};
}
export async function enqueueRegistration(email,{q,env=process.env}={}){
 if(!q){const {sql}=await import('./client-portal.mjs');q=sql();}
 await registrationSchema(q);
 const users=await q`SELECT id,email FROM neon_auth."user" WHERE lower(email)=${String(email).trim().toLowerCase()} AND "emailVerified"=true`;
 if(!users.length)return null;const u=users[0];
 await q`INSERT INTO otc_portal_registration_mail(id,user_id,kind,recipient) VALUES (${randomUUID()},${u.id},'office','office@overseasuk.com'),(${randomUUID()},${u.id},'student',${u.email}) ON CONFLICT(user_id,kind) DO NOTHING`;
 return u.id;
}
export async function deliverRegistration(userId,{q,env=process.env,upstreamFetch=fetch}={}){
 if(!q){const {sql}=await import('./client-portal.mjs');q=sql();}await registrationSchema(q);
 if(!env.RESEND_API_KEY)throw Error('Registration email provider not configured');
 const rows=await q`UPDATE otc_portal_registration_mail SET status='sending',attempts=attempts+1,updated_at=now() WHERE user_id=${userId} AND status!='sent' AND (status!='sending' OR updated_at<now()-interval '2 minutes') RETURNING *`;
 let failed=false;
 for(const n of rows){try{
 const users=await q`SELECT email FROM neon_auth."user" WHERE id::text=${userId} AND "emailVerified"=true`;if(!users.length)throw Error('Verified account unavailable');
 const guardians=n.kind==='student'?await q`SELECT email FROM otc_portal_guardians WHERE user_id=${userId}`:[];
 const message=registrationMessage(n.kind,users[0].email);
 const r=await upstreamFetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(10000),headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'otc-registration-'+n.id},body:JSON.stringify({from:`OTC Client Centre <notifications@${env.RESEND_EMAIL_DOMAIN||'overseasuk.com'}>`,to:[n.recipient],...(guardians.length?{cc:guardians.map(x=>x.email)}:{}),reply_to:'office@overseasuk.com',...message})});
 const result=await r.json();if(!r.ok||!result.id)throw Error('Registration email provider rejected');
 await q`UPDATE otc_portal_registration_mail SET status='sent',provider_id=${result.id},updated_at=now() WHERE id=${n.id}`;
 }catch(e){failed=true;await q`UPDATE otc_portal_registration_mail SET status='failed',updated_at=now() WHERE id=${n.id}`;/* Persist failure; process the other recipient before requesting a retry. */}}
 const pending=await q`SELECT id FROM otc_portal_registration_mail WHERE user_id=${userId} AND status!='sent'`;if(failed||pending.length)throw Error('Registration delivery still pending');
}
