import {test} from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/client-auth.js';

async function request(path,body,upstreamStatus=200){
 const previousFetch=globalThis.fetch,previousBase=process.env.NEON_AUTH_BASE_URL,previousSecret=process.env.NEON_AUTH_COOKIE_SECRET;
 process.env.NEON_AUTH_BASE_URL='https://auth.example.test/auth';
 process.env.NEON_AUTH_COOKIE_SECRET='qa-test-only-cookie-secret-with-at-least-32-characters';
 const calls=[];
 globalThis.fetch=async(input,options)=>{calls.push(new URL(typeof input==='string'?input:input.url).pathname);return Response.json(upstreamStatus===200?{status:true}:{code:'INVALID_OTP',message:'Invalid code'},{status:upstreamStatus});};
 const res={statusCode:200,headers:{},setHeader(k,v){this.headers[k]=v},status(code){this.statusCode=code;return this},json(body){this.body=body},end(body){if(body)this.body=JSON.parse(Buffer.from(body).toString())}};
 try{await handler({method:'POST',headers:{host:'overseasuk.com',origin:'https://overseasuk.com'},query:{path},body},res);return {status:res.statusCode,body:res.body,calls};}
 finally{globalThis.fetch=previousFetch;if(previousBase===undefined)delete process.env.NEON_AUTH_BASE_URL;else process.env.NEON_AUTH_BASE_URL=previousBase;if(previousSecret===undefined)delete process.env.NEON_AUTH_COOKIE_SECRET;else process.env.NEON_AUTH_COOKIE_SECRET=previousSecret;}
}
const body={email:'qa@example.test',otp:'not-a-real-code',password:'IndependentQaPassword12!'};
test('email OTP reset uses the current provider route and retains validation errors',async()=>{
 const r=await request('email-otp/reset-password',body,400);
 assert.equal(r.status,400);assert.equal(r.body.code,'INVALID_OTP');
 assert.deepEqual(r.calls,['/auth/email-otp/reset-password']);
});
test('cached older portal bundles are mapped to the same current reset endpoint',async()=>{
 const r=await request('email-otp/passcode',body);
 assert.equal(r.status,200);assert.deepEqual(r.calls,['/auth/email-otp/reset-password']);
});
test('both email reset entry points reject weak passwords before contacting the provider',async()=>{
 for(const path of ['email-otp/reset-password','email-otp/passcode']){
  const r=await request(path,{...body,password:'short'});assert.equal(r.status,400);assert.deepEqual(r.calls,[]);
 }
});
test('token-based reset validates the documented newPassword field',async()=>{
 const r=await request('reset-password',{token:'test-only-token',newPassword:body.password});
 assert.equal(r.status,200);assert.deepEqual(r.calls,['/auth/reset-password']);
 const invalid=await request('reset-password',{token:'test-only-token',newPassword:'short',password:body.password});
 assert.equal(invalid.status,400);assert.deepEqual(invalid.calls,[]);
});
