export async function scheduleDeadline(sessionId,deadline){
 if(!process.env.VERCEL_DEPLOYMENT_ID)throw Object.assign(Error('限時服務尚未啟用，請聯絡 OTC。'),{status:503});
 try{const {start}=await import('workflow/api');const {enforceInterviewDeadline}=await import('./generated/interview-client.mjs');const run=await start(enforceInterviewDeadline,[sessionId,deadline],{experimental_retention:0});return run.runId;}catch(e){console.error('interview_deadline_schedule_failed',{name:e.name,code:e.code,status:e.status,message:String(e.message).replace(/https?:\/\/\S+/g,'[url]').replace(/[A-Za-z0-9_-]{32,}/g,'[identifier]').slice(0,300)});throw e;}
}
export async function serveWorkflow(req,res,{env=process.env,load=()=>import('./generated/interview-flow.mjs')}={}){
 try{const {pilotGate}=await import('./interview-review.mjs');pilotGate(env);}catch{res.statusCode=404;return res.end();}
 const {POST}=await load();
 let raw=req.body;
 if(raw===undefined){const chunks=[];for await(const chunk of req)chunks.push(Buffer.from(chunk));raw=Buffer.concat(chunks)}
 if(raw!==undefined&&!Buffer.isBuffer(raw)&&typeof raw!=='string')raw=JSON.stringify(raw);
 const headers=new Headers();for(const [key,value]of Object.entries(req.headers))if(value!==undefined)headers.set(key,Array.isArray(value)?value.join(','):String(value));
 headers.delete('content-length');
 const response=await POST(new Request('https://'+req.headers.host+req.url,{method:req.method,headers,body:['GET','HEAD'].includes(req.method)?undefined:raw}));
 res.statusCode=response.status;for(const[k,v]of response.headers)res.setHeader(k,v);res.end(Buffer.from(await response.arrayBuffer()));
}
export function lifecycleHandler({identity,assertSameOrigin,fail,sql,env=process.env,upstreamFetch=fetch}){
 return async(req,res)=>{res.setHeader('Cache-Control','private, no-store');try{
  const {pilotGate}=await import('./interview-review.mjs');pilotGate(env);assertSameOrigin(req);const user=await identity(req),q=sql();
  if(!['GET','POST'].includes(req.method))return res.status(405).end();let b={};try{b=typeof req.body==='string'?JSON.parse(req.body):req.body||{}}catch{throw Object.assign(Error('要求格式不符。'),{status:400})}
  const id=String(req.query?.id||b.id||'');const rows=await q`SELECT id,call_id,deadline,ended_at FROM otc_interview_live_calls WHERE id=${id} AND user_id=${user.id} AND probe=false`;
  if(!rows.length)throw Object.assign(Error('找不到此面試。'),{status:404});const s=rows[0];
  if(req.method==='POST'&&!s.ended_at){
   if(s.call_id){const r=await upstreamFetch('https://api.openai.com/v1/realtime/calls/'+encodeURIComponent(s.call_id)+'/hangup',{method:'POST',headers:{Authorization:'Bearer '+env.OTC_INTERVIEW_OPENAI_KEY},signal:AbortSignal.timeout(10000)});if(!r.ok&&![404,410].includes(r.status))throw Object.assign(Error('結束通話尚未確認，系統仍會在預定時刻斷線。'),{status:502});}
   await q`UPDATE otc_interview_live_calls SET ended_at=now(),end_reason='student_ended' WHERE id=${id} AND user_id=${user.id}`;
  }
  return res.json({id:s.id,deadline:s.deadline,ended:!!s.ended_at||req.method==='POST',serverNow:new Date().toISOString()});
 }catch(e){fail(res,e)}};
}
