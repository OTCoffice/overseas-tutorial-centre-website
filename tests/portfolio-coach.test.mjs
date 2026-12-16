// 需要 PGLITE（臨時安裝的 @electric-sql/pglite 路徑）才會跑真實 SQL。
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {portfolioHandler}=createRequire(import.meta.url)('../lib/portfolio-coach.cjs');
const skip=process.env.PGLITE?false:'PGLITE not set';
const jpg=Buffer.concat([Buffer.from([0xff,0xd8,0xff,0xe0]),Buffer.alloc(300,7)]).toString('base64');
const topics={topics:[],choose:'x'},review={overview:'o',strengths:[],issues:[],order:'',missing:[],nextSteps:[],interviewQuestions:[]};
test('portfolio coaching flow',{skip},async()=>{
 const {PGlite}=await import(process.env.PGLITE);const pg=new PGlite();
 const query=async(s,...v)=>(await pg.query(s.reduce((a,x,i)=>a+(i?'$'+i:'')+x,''),v)).rows;
 let user={id:'u1',email:'a@x',name:'A'},ok=true,calls=[];
 const h=portfolioHandler({identity:async()=>{if(!user)throw Object.assign(new Error('login'),{status:401});return user},assertSameOrigin(r){if(r.evil)throw Object.assign(new Error('origin'),{status:403})},
  fail:(res,e)=>{res.statusCode=e.status||500;res.body={error:e.message}},sql:()=>query,role:async u=>u.id==='t'?'admin':'client',env:{OPENAI_API_KEY:'secret'},
  upstream:async(u,o)=>{const b=JSON.parse(o.body);calls.push(b);return ok?{ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(b.text.format.name.endsWith('topics')?topics:review)}]}]})}:{ok:false,status:500}}});
 const run=async(method,body,q={},x={})=>{const res={statusCode:200,headers:{},setHeader(k,v){this.headers[k]=v},json(b){this.body=b;return this},end(b){this.body=b}};await h({method,body,query:q,...x},res);return res};
 const T={action:'topics',consent:true,field:'插畫',interests:'我最近一直在整理展覽作品，覺得觀眾很有意思'},R={action:'review',consent:true,title:'項目',notes:'這個項目講的是觀眾怎樣看展覽，我做了訪談。',images:[jpg]};
 let r=await run('GET');assert.deepEqual(r.body.remaining,{topics:3,reviews:3});
 assert.equal((await run('POST',T,{},{evil:true})).statusCode,403);
 assert.equal((await run('POST',{...T,consent:false})).statusCode,400);
 assert.equal((await run('POST',{...R,images:[Buffer.alloc(300,1).toString('base64')]})).statusCode,400);
 assert.equal(calls.length,0);
 ok=false;assert.equal((await run('POST',T)).statusCode,502);ok=true;
 for(let i=0;i<3;i++)assert.equal((await run('POST',T)).statusCode,200);
 assert.equal((await run('POST',T)).statusCode,429);
 r=await run('POST',R);assert.equal(r.statusCode,200);const id=r.body.id;
 const sent=calls.at(-1);assert.equal(sent.store,false);assert.equal(sent.input[0].content[1].type,'input_image');
 r=await run('GET');let item=r.body.items.find(x=>x.id===id);assert.equal(item.status,'ready');assert.equal(item.result,null);assert.equal(item.imageCount,1);
 assert.ok(!JSON.stringify(r.body).includes('secret'));
 assert.equal((await run('GET',null,{image:id,n:'0'})).headers['Content-Type'],'image/jpeg');
 assert.equal((await run('POST',{action:'publish',id,note:'hi'})).statusCode,403);
 assert.equal((await run('GET',null,{queue:'1'})).statusCode,403);
 user={id:'u2',email:'b@x'};assert.equal((await run('GET',null,{image:id,n:'0'})).statusCode,404);assert.equal((await run('POST',{action:'delete',id})).statusCode,404);
 user={id:'t',email:'t@x'};assert.equal((await run('GET',null,{queue:'1'})).body.items.length,5);
 assert.equal((await run('POST',{action:'publish',id,note:'老師意見',shareAi:false})).statusCode,200);
 user={id:'u1',email:'a@x'};item=(await run('GET')).body.items.find(x=>x.id===id);assert.equal(item.teacherNote,'老師意見');assert.equal(item.result,null);
 assert.equal((await run('POST',{action:'delete',id})).statusCode,200);
 r=await run('GET');assert.ok(!r.body.items.some(x=>x.id===id));assert.equal(r.body.remaining.reviews,2);
 assert.equal((await run('GET',null,{image:id,n:'0'})).statusCode,404);
 user=null;assert.equal((await run('GET')).statusCode,401);
});
