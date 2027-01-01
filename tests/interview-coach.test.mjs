import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {interviewHandler} from '../lib/interview-coach.mjs';

const config = {VERCEL_ENV:'preview', OTC_INTERVIEW_PILOT:'enabled', DATABASE_URL:'postgresql://test:test@pilot.invalid/neondb',
  OTC_INTERVIEW_DATABASE_HOST:'pilot.invalid', OTC_INTERVIEW_VOICE_ENABLED:'enabled',OTC_INTERVIEW_OPENAI_KEY:'synthetic-test-key'};
const body = {consent:true, profileConsent:true, mode:'mixed', sdp:'v=0\r\nsynthetic offer'};
function fixture({env={}, user={id:'synthetic-student'}, rows=[{remaining_sessions:0}], query, upstream}={}) {
  const calls={auth:0, queries:0, upstream:0};
  const handler=interviewHandler({lookupRound:async()=>({profile:'synthetic',questions:[],round_no:1}),allocateRound:async()=>{const values=await (query?query():Promise.resolve(rows));return values[0]?{...values[0],id:'live',deadline:new Date(Date.now()+1800000).toISOString()}:undefined;},armDeadline:async()=> 'synthetic-run',env:{...config,...env},
    identity:async()=>{calls.auth++; if(user instanceof Error)throw user; return user;},
    assertSameOrigin:req=>{if(req.headers.origin!=='https://pilot.invalid')throw Object.assign(Error('Wrong origin'),{status:403});},
    fail:(res,e)=>res.status(e.status||500).json({error:e.status?e.message:'Service unavailable'}),
    sql:()=>async(...args)=>{calls.queries++; return query?query(...args):rows;},
    upstreamFetch:async(url,options)=>{calls.upstream++; return upstream?upstream(url,options):new Response('v=0\r\nsynthetic answer',{headers:{Location:'/calls/rtc_synthetic'}});}});
  return {calls, async run({method='POST', requestBody=body, origin='https://pilot.invalid'}={}) {
    const res={statusCode:200,headers:{},setHeader(k,v){this.headers[k]=v;},status(n){this.statusCode=n;return this;},json(j){this.body=j;return this;},end(){return this;}};
    await handler({method,body:requestBody,headers:{origin}},res);return res;
  }};
}
test('production, disabled pilot and wrong database fail before authentication or billing',async()=>{
  for(const env of [{VERCEL_ENV:'production'},{VERCEL_ENV:undefined},{OTC_INTERVIEW_PILOT:''},{OTC_INTERVIEW_DATABASE_HOST:''},{DATABASE_URL:'postgresql://x:x@production.invalid/neondb'}]){
    const f=fixture({env});assert.equal((await f.run()).statusCode,503);assert.deepEqual(f.calls,{auth:0,queries:0,upstream:0});
  }
});
test('cross-origin, unauthenticated and unverified students never reserve a credit or call the provider',async()=>{
  const cross=fixture();assert.equal((await cross.run({origin:'https://other.invalid'})).statusCode,403);assert.equal(cross.calls.auth,0);
  for(const status of [401,403]){const f=fixture({user:Object.assign(Error('Access denied'),{status})});assert.equal((await f.run()).statusCode,status);assert.equal(f.calls.queries,0);assert.equal(f.calls.upstream,0);}
});
test('invalid consent, language, SDP and JSON fail before reserving a credit',async()=>{
  for(const requestBody of ['{',null,{...body,consent:false},{...body,mode:'bad'},{...body,sdp:'invalid'},{...body,sdp:'v=0'+'x'.repeat(64000)}]){
    const f=fixture();assert.equal((await f.run({requestBody})).statusCode,400);assert.equal(f.calls.queries,0);assert.equal(f.calls.upstream,0);
  }
});
test('missing provider configuration and absent grants do not trigger a paid call',async()=>{
  const missing=fixture({env:{OTC_INTERVIEW_VOICE_ENABLED:'enabled',OTC_INTERVIEW_OPENAI_KEY:''}});assert.equal((await missing.run()).statusCode,503);assert.equal(missing.calls.queries,0);
  const noGrant=fixture({rows:[]});assert.equal((await noGrant.run()).statusCode,403);assert.equal(noGrant.calls.upstream,0);
  assert.equal((await noGrant.run({method:'GET'})).statusCode,403);
});
test('concurrent starts with one credit permit one provider call',async()=>{
  let credits=1;
  const f=fixture({query:async()=>credits>0?[{remaining_sessions:--credits}]:[]});
  const responses=await Promise.all([f.run(),f.run()]);
  assert.deepEqual(responses.map(r=>r.statusCode).sort(),[200,403]);assert.equal(f.calls.upstream,1);assert.equal(credits,0);
});
test('connection payload keeps the project key on the server and bounds each generated response',async()=>{
  const f=fixture({upstream:async(url,options)=>{
    assert.equal(url,'https://api.openai.com/v1/realtime/calls');assert.equal(options.headers.Authorization,'Bearer synthetic-test-key');
    const session=JSON.parse(options.body.get('session'));assert.equal(session.max_output_tokens,4096);assert.equal(session.model,'gpt-realtime-2.1-mini');
    assert.match(session.instructions,/Cantonese/);assert.match(session.instructions,/one question at a time/);
    assert.notEqual(options.headers['OpenAI-Safety-Identifier'],'synthetic-student');
    return new Response('v=0\r\nanswer',{headers:{Location:'/calls/rtc_synthetic'}});}});
  const response=await f.run();assert.equal(response.statusCode,200);
  assert.deepEqual(Object.keys(response.body).sort(),['deadline','remaining','sdp','serverNow','sessionId']);assert.ok(!JSON.stringify(response.body).includes('synthetic-test-key'));
});
test('provider refusal or malformed answer never returns upstream details or refunds uncertain usage',async()=>{
  for(const upstream of [async()=>new Response('sensitive upstream detail',{status:401}),async()=>new Response('not SDP')]){
    const f=fixture({upstream});const response=await f.run();assert.equal(response.statusCode,502);assert.equal(f.calls.queries,1);assert.equal(f.calls.upstream,1);assert.match(response.body.error,/review/);assert.ok(!JSON.stringify(response.body).includes('sensitive upstream detail'));
  }
});

const client=await readFile(new URL('../client-portal/interview-coach/client.js',import.meta.url),'utf8');
function clientFixture({microphone,post}={}){
  const elements=Object.fromEntries(['start','finish','stop','status','consent','audio','language','credits','feedback','captions','clock','sign-in-prompt','account-status'].map(id=>[id,{disabled:false,textContent:'',checked:true,value:'en',play:async()=>{}}]));
  const peers=[],tracks=[],posts=[];
  const stream=()=>{const track={stopped:false,stop(){this.stopped=true;}};tracks.push(track);return {getTracks:()=>[track],getAudioTracks:()=>[track]};};
  class Peer{constructor(){peers.push(this);this.dc={readyState:'open',send(){},close(){this.onclose?.();}};}addTrack(){}createDataChannel(){return this.dc;}async createOffer(){return {sdp:'v=0 offer'};}async setLocalDescription(){}async setRemoteDescription(){this.dc.onopen();}close(){this.closed=true;}}
  const fetch=async(url,opts={})=>{if(url.includes('get-session'))return Response.json({user:{id:'synthetic-student',email:'student@example.invalid',emailVerified:true}});if(opts.method==='POST'){posts.push(opts);return post?post(opts):Response.json({sdp:'v=0 answer',remaining:0});}return Response.json({remaining:1,voiceConfigured:true});};
  vm.runInNewContext(client,{document:{getElementById:id=>elements[id]},navigator:{mediaDevices:{getUserMedia:()=>microphone?microphone(stream):Promise.resolve(stream())}},window:{addEventListener(){}},fetch,AbortController,RTCPeerConnection:Peer,Date,setInterval:()=>1,clearInterval(){},setTimeout:()=>2,clearTimeout(){}});
  return {elements,peers,tracks,posts};
}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
test('cancelling a pending microphone request stops late tracks and cannot start a second paid connection',async()=>{
  let resolveMic,makeStream;
  const f=clientFixture({microphone:stream=>{makeStream=stream;return new Promise(r=>{resolveMic=r;});}});await flush();
  const first=f.elements.start.onclick();f.elements.stop.onclick();assert.equal(f.elements.start.disabled,true);
  await f.elements.start.onclick();resolveMic(makeStream());await first;
  assert.equal(f.posts.length,0);assert.equal(f.peers.length,0);assert.equal(f.tracks[0].stopped,true);
});
test('a cancelled SDP request cannot resurrect a session after its late response',async()=>{
  let resolvePost;
  const f=clientFixture({post:()=>new Promise(r=>{resolvePost=r;})});await flush();
  const first=f.elements.start.onclick();await flush();f.elements.stop.onclick();
  resolvePost(Response.json({sdp:'v=0 answer',remaining:0}));await first;
  assert.equal(f.peers[0].closed,true);assert.equal(f.tracks[0].stopped,true);assert.equal(f.elements.finish.disabled,true);
});
test('a permission error stays visible after credits refresh',async()=>{
  const f=clientFixture({microphone:()=>Promise.reject(Error('Microphone permission denied'))});await flush();await f.elements.start.onclick();await flush();
  assert.equal(f.elements.status.textContent,'Microphone permission denied');assert.equal(f.posts.length,0);
});

test('voice remains off without explicit opt-in even if a provider key exists',async()=>{
 for(const value of [undefined,'disabled','false','true']){
  const f=fixture({env:{OTC_INTERVIEW_VOICE_ENABLED:value}});
  assert.equal((await f.run()).statusCode,503);assert.equal(f.calls.queries,0);assert.equal(f.calls.upstream,0);
  assert.equal((await f.run({method:'GET'})).body.voiceConfigured,false);
 }
});
