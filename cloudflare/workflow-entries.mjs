import {WorkflowEntrypoint} from 'cloudflare:workers';
import {deliverRegistration} from '../lib/client-registration.mjs';
import {expireCall} from '../lib/interview-expiry.mjs';
import {sql} from '../lib/client-portal.mjs';
// Staging-only provider sink. It can run only against the named synthetic QA branch.
async function syntheticNotification(input,options){
 const env=process.env;
 if(env.VERCEL_ENV!=='preview'||new URL(env.DATABASE_URL).hostname!=='ep-cool-surf-bble61uy-pooler.c-15.us-east-1.aws.neon.tech')throw Error('Synthetic notification sink denied');
 const q=sql(),message=JSON.parse(options.body),key=options.headers['Idempotency-Key'];
 if(!message.to.every(x=>x.endsWith('@example.test'))||message.cc?.length)throw Error('Synthetic recipients only');
 await q`CREATE TABLE IF NOT EXISTS otc_cf_qa_notifications (key text PRIMARY KEY, attempts integer NOT NULL DEFAULT 0, delivered boolean NOT NULL DEFAULT false)`;
 const rows=await q`INSERT INTO otc_cf_qa_notifications(key,attempts) VALUES (${key},1) ON CONFLICT(key) DO UPDATE SET attempts=otc_cf_qa_notifications.attempts+1 RETURNING attempts,delivered`;
 // One deliberate temporary error proves the managed workflow retries durably.
 if(rows[0].attempts===1)return Response.json({error:'synthetic temporary failure'},{status:503});
 await q`UPDATE otc_cf_qa_notifications SET delivered=true WHERE key=${key}`;
 return Response.json({id:'synthetic-'+key});
}
// Replays the exact previously approved test request; Resend keeps the original idempotency keys.
async function replayApprovedTestMail(input,options){
 if(process.env.VERCEL_ENV!=='preview'||new URL(process.env.DATABASE_URL).hostname!=='ep-cool-surf-bble61uy-pooler.c-15.us-east-1.aws.neon.tech')throw Error('QA replay denied');
 const body=JSON.parse(options.body);
 if(input!=='https://api.resend.com/emails'||body.to.length!==1||body.to[0]!=='xiehuaxinotc@outlook.com'||body.cc?.length||body.bcc?.length)throw Error('Approved recipient only');
 body.subject='[OTC 隔離驗收，無需處理] '+body.subject;
 body.text='此郵件僅用於 OTC 隔離環境功能驗收，不建立真實服務個案，不開通付費服務，無需顧問安排工作。\n\n'+body.text;
 return fetch(input,{...options,body:JSON.stringify(body)});
}
export class RegistrationWorkflow extends WorkflowEntrypoint {
 async run(event,step){return step.do('deliver-registration',{retries:{limit:8,delay:'30 seconds',backoff:'exponential'}},async()=>{
  const options=this.env.OTC_STAGE_NOTIFICATION_SINK==='enabled'?{env:{...process.env,RESEND_API_KEY:'synthetic-local-only'},upstreamFetch:syntheticNotification}:this.env.OTC_STAGE_NOTIFICATION_SINK==='real-replay'?{upstreamFetch:replayApprovedTestMail}:{};
  await deliverRegistration(event.payload.args[0],options);return {delivered:true};
 });}
}
export class DeadlineWorkflow extends WorkflowEntrypoint {
 async run(event,step){const [id,deadline]=event.payload.args;await step.sleepUntil('wait-for-deadline',new Date(deadline));return step.do('end-call',{retries:{limit:8,delay:'5 seconds',backoff:'exponential'}},async()=>{await expireCall(id);return {closed:true}});}
}
