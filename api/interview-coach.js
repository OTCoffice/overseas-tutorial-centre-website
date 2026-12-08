// Preview-only pilot. Never return API credentials, transcripts or internal student records.
const {createHash}=require('node:crypto');
module.exports=async function handler(req,res){
 const {identity,assertSameOrigin,fail}=await import('../lib/client-auth.mjs');
 const {sql}=await import('../lib/client-portal.mjs');
 const reject=(status,message)=>{throw Object.assign(new Error(message),{status})};
 res.setHeader('Cache-Control','private, no-store');
 try{
  if(!['GET','POST'].includes(req.method))return res.status(405).end();
  if(process.env.VERCEL_ENV==='production'||process.env.OTC_INTERVIEW_PILOT!=='enabled')reject(503,'The private coaching pilot is not enabled.');
  const user=await identity(req);
  const query=sql();
  if(req.method==='GET'){
   const rows=await query`SELECT remaining_sessions, expires_at FROM otc_interview_grants WHERE user_id=${user.id} AND expires_at>now() AND revoked_at IS NULL`;
   if(!rows.length)reject(403,'Your coaching access has not been activated.');
   return res.json({remaining:Number(rows[0].remaining_sessions),expires:rows[0].expires_at,voiceConfigured:!!process.env.OTC_INTERVIEW_OPENAI_KEY});
  }
  assertSameOrigin(req);
  if(!process.env.OTC_INTERVIEW_OPENAI_KEY)reject(503,'Voice service is not configured.');
  const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
  if(b?.consent!==true||typeof b?.sdp!=='string'||b.sdp.length>64000||!b.sdp.startsWith('v=0')||!['en','mixed','yue'].includes(b.mode))reject(400,'Invalid session request or missing consent.');
  // One session credit is reserved atomically before a potentially billable request.
  // A failed or uncertain upstream call is reviewed manually, never automatically retried.
  const rows=await query`UPDATE otc_interview_grants SET remaining_sessions=remaining_sessions-1 WHERE user_id=${user.id} AND remaining_sessions>0 AND expires_at>now() AND revoked_at IS NULL RETURNING remaining_sessions`;
  if(!rows.length)reject(403,'No available coaching session. Please contact OTC.');
  const language={en:'Mainly English, with two or three Cantonese questions',mixed:'Alternate English and spoken Hong Kong Cantonese',yue:'Mainly spoken Hong Kong Cantonese, with some English questions'}[b.mode];
  const instructions='You are an AI practice interviewer provided by OTC, not a university representative. Simulate an undergraduate speech-language pathology admissions interview. '+language+'. Start with a brief greeting and one question. Ask only one question at a time, listen fully, and ask natural follow-up questions based on answers. Cover motivation, professional understanding, science and language, reflection, scenarios and ethics. Do not claim questions are official or leaked. Do not give feedback until the candidate explicitly requests ending the interview. At the end offer concise evidence-based feedback across motivation, professional knowledge, reflection, communication and response to follow-ups, each scored 1–5 where evidence supports it; identify language strengths and improvement priorities. Never request contact details, identity documents or sensitive information. Do not make admission predictions.';
  const fd=new FormData();
  fd.set('sdp',b.sdp);fd.set('session',JSON.stringify({type:'realtime',model:process.env.OTC_INTERVIEW_REALTIME_MODEL||'gpt-realtime-2.1',instructions,audio:{output:{voice:'marin'}}}));
  const upstream=await fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',headers:{Authorization:'Bearer '+process.env.OTC_INTERVIEW_OPENAI_KEY,'OpenAI-Safety-Identifier':createHash('sha256').update('otc-interview:'+user.id).digest('hex')},body:fd,signal:AbortSignal.timeout(25000)});
  if(!upstream.ok)reject(502,'Voice connection failed. Please contact OTC to review the session credit.');
  return res.json({sdp:await upstream.text(),remaining:Number(rows[0].remaining_sessions)});
 }catch(e){fail(res,e)}
};
