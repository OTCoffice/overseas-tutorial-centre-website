import {pilotGate} from './interview-review.mjs';
export async function expireCall(sessionId,{query,env=process.env,upstreamFetch=fetch,now=Date.now}={}){
 pilotGate(env);
 const {sql}=await import('./client-portal.mjs');const q=query||sql();
 const rows=await q`SELECT call_id,deadline,ended_at,probe FROM otc_interview_live_calls WHERE id=${sessionId}`;
 const s=rows[0];if(!s||s.ended_at)return;
 if(now()<new Date(s.deadline).getTime())throw Error('Deadline not reached');
 if(!s.probe){
  const r=await upstreamFetch('https://api.openai.com/v1/realtime/calls/'+encodeURIComponent(s.call_id)+'/hangup',{method:'POST',headers:{Authorization:'Bearer '+env.OTC_INTERVIEW_OPENAI_KEY},signal:AbortSignal.timeout(10000)});
  if(!r.ok&&![404,410].includes(r.status))throw Error('Provider hangup temporarily failed');
 }
 await q`UPDATE otc_interview_live_calls SET ended_at=now(),end_reason='deadline' WHERE id=${sessionId} AND ended_at IS NULL`;
}
