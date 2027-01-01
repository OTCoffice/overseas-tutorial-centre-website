import {INTERVIEW_VOICE_MODEL,voiceReady} from './interview-voice-policy.mjs';
import {randomUUID,createHash} from 'node:crypto';
import {pilotGate,createReview} from './interview-review.mjs';
import {planSchema} from './interview-plans.mjs';
export const DEVICE_TEST_LIMIT=3,DEVICE_TEST_SECONDS=180;
export async function deviceSchema(q){await q`CREATE TABLE IF NOT EXISTS otc_interview_device_quota(user_id text NOT NULL,day date NOT NULL,uses integer NOT NULL CHECK(uses BETWEEN 0 AND 3),PRIMARY KEY(user_id,day))`;await planSchema(q);}
export async function reserveDeviceTest(q,user){
 const id=randomUUID();const rows=await q`WITH quota AS (INSERT INTO otc_interview_device_quota(user_id,day,uses) VALUES (${user.id},(now() AT TIME ZONE 'UTC')::date,1) ON CONFLICT(user_id,day) DO UPDATE SET uses=otc_interview_device_quota.uses+1 WHERE otc_interview_device_quota.uses<3 RETURNING uses), live AS (INSERT INTO otc_interview_live_calls(id,user_id,deadline) SELECT ${id},${user.id},now()+interval '3 minutes' FROM quota RETURNING id,deadline) SELECT live.id,live.deadline,quota.uses FROM live,quota`;return rows[0];
}
export function deviceTestHandler({identity,assertSameOrigin,fail,sql,env=process.env,upstreamFetch=fetch,armDeadline}){
 return async(req,res)=>{res.setHeader('Cache-Control','private, no-store');try{
 pilotGate(env);if(!['GET','POST'].includes(req.method))return res.status(405).end();if(req.method==='POST')assertSameOrigin(req);const user=await identity(req);const q=sql();
 if(req.method==='GET'){await deviceSchema(q);const rows=await q`SELECT uses FROM otc_interview_device_quota WHERE user_id=${user.id} AND day=(now() AT TIME ZONE 'UTC')::date`;return res.json({remaining:Math.max(0,3-Number(rows[0]?.uses||0)),limit:3,seconds:180,voiceConfigured:voiceReady(env),resetTimezone:'UTC'});}
 let b;try{b=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{}
 if(b?.consent!==true||typeof b?.sdp!=='string'||!b.sdp.startsWith('v=0')||b.sdp.length>64000||!['en','mixed','yue'].includes(b.mode))throw Object.assign(Error('短測資料或麥克風同意不完整。'),{status:400});
 if(!voiceReady(env))throw Object.assign(Error('短測語音暫時未能使用。'),{status:503});
 await deviceSchema(q);const live=await reserveDeviceTest(q,user);if(!live)throw Object.assign(Error('今日三次語音短測已用完，UTC 午夜重設；正式面試次數不受影響。'),{status:429});
 let reviewId;if(b.saveReview===true)reviewId=await createReview(q,user,{mode:'device-test-'+b.mode});
 const language={en:'English',mixed:'English for the first question, then spoken Hong Kong Cantonese for the second',yue:'spoken Hong Kong Cantonese'}[b.mode];
 const instructions='You are the OTC equipment short-test interviewer, not a university examiner. This is a maximum three-minute equipment check, not a practice interview or assessment. Use '+language+'. Briefly greet the user and explain that this is a sound check. Ask exactly two simple questions, one at a time, waiting for the actual answer: first ask the user to repeat a short phrase to check microphone input; second ask the user to say that they are ready for the interview. Do not ask for personal facts or use any candidate background. After two actual replies, say the short test is complete and ask the user to select End & save and listen to their recording. Do not continue with more questions. If asked for feedback, mention only what replies you actually heard; do not assert that recording or playback worked, because the user must check that themselves. Do not score, give admissions advice or describe this as a formal session. Keep each turn under 35 words. Speak slowly and naturally, with the same warm professional voice as the main coach. Slow down further immediately if requested.';
 const fd=new FormData();fd.set('sdp',b.sdp);fd.set('session',JSON.stringify({type:'realtime',model:INTERVIEW_VOICE_MODEL,instructions,max_output_tokens:600,audio:{input:{turn_detection:{type:'semantic_vad',eagerness:'low',create_response:true,interrupt_response:true},...(b.saveReview===true?{transcription:{model:'gpt-transcribe'}}:{})},output:{voice:env.OTC_INTERVIEW_VOICE||'marin'}}}));
 const response=await upstreamFetch('https://api.openai.com/v1/realtime/calls',{method:'POST',headers:{Authorization:'Bearer '+env.OTC_INTERVIEW_OPENAI_KEY,'OpenAI-Safety-Identifier':createHash('sha256').update('otc-device:'+user.id).digest('hex')},body:fd,signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Object.assign(Error('短測未能連線，請檢查網絡後稍後重試；正式次數未扣除。'),{status:502});
 const callId=response.headers.get('Location')?.split('/').pop(),sdp=await response.text();if(!callId||!/^rtc_[A-Za-z0-9_-]+$/.test(callId)||!sdp.startsWith('v=0'))throw Object.assign(Error('短測連線未能確認；正式次數未扣除。'),{status:502});
 await q`UPDATE otc_interview_live_calls SET call_id=${callId} WHERE id=${live.id}`;
 try{const {scheduleDeadline}=await import('./interview-lifecycle.mjs');const runId=await(armDeadline||scheduleDeadline)(live.id,new Date(live.deadline).toISOString());await q`UPDATE otc_interview_live_calls SET workflow_id=${runId} WHERE id=${live.id}`;}catch{await upstreamFetch('https://api.openai.com/v1/realtime/calls/'+encodeURIComponent(callId)+'/hangup',{method:'POST',headers:{Authorization:'Bearer '+env.OTC_INTERVIEW_OPENAI_KEY},signal:AbortSignal.timeout(10000)}).catch(()=>{});throw Object.assign(Error('短測限時服務未能確認，已停止連線；正式次數未扣除。'),{status:503});}
 return res.json({sdp,sessionId:live.id,deadline:live.deadline,serverNow:new Date().toISOString(),remaining:3-live.uses,...(reviewId?{reviewId}:{})});
 }catch(e){fail(res,e)}};
}
