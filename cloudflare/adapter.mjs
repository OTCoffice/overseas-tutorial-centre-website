import {Readable} from 'node:stream';
export async function nodeHandler(handler, request, query={}) {
 const url=new URL(request.url);let raw;
 const json=request.headers.get('content-type')?.includes('application/json');
 const webhook=query._otcPaymentRoute==='past-paper-webhook';
 if(json&&!webhook){
  const chunks=[];let size=0;
  if(request.body)for await(const chunk of request.body){size+=chunk.byteLength;if(size>3*1024*1024)return new Response(null,{status:413});chunks.push(Buffer.from(chunk))}
  raw=Buffer.concat(chunks);
 }
 const req=raw?Readable.from(raw.length?[raw]:[]):request.body?Readable.fromWeb(request.body):Readable.from([]);
 req.method=request.method;req.url=url.pathname+url.search;
 req.headers=Object.fromEntries(request.headers);req.headers.host=url.host;
 req.headers['x-forwarded-proto']='https';
 // Only Cloudflare's trusted connecting IP is forwarded to the application's limits.
 req.headers['x-forwarded-for']=request.headers.get('cf-connecting-ip')||'unknown';
 req.query={...Object.fromEntries(url.searchParams),...query};
 if(raw?.length){
  try{req.body=JSON.parse(raw.toString('utf8'));}catch{return Response.json({error:'要求格式不符。'},{status:400})}
 }
 // Webhooks always consume the original byte stream, never a parsed/reserialized body.
 if(query._otcPaymentRoute==='past-paper-webhook')delete req.body;
 const headers=new Headers({'X-Content-Type-Options':'nosniff'});let body=null,ended=false;
 const res={statusCode:200,setHeader(k,v){headers.delete(k);for(const x of Array.isArray(v)?v:[v])headers.append(k,String(x));return this},getHeader(k){return headers.get(k)},status(n){this.statusCode=n;return this},json(v){this.setHeader('Content-Type','application/json; charset=utf-8');return this.end(JSON.stringify(v))},end(v){body=v??null;ended=true;return this},send(v){return this.end(v)}};
 try{await handler(req,res)}catch{res.status(500).json({error:'服務暫時未能完成，請稍後重試。'})}
 if(!ended)res.status(500).json({error:'服務暫時未能完成，請稍後重試。'});
 return new Response(request.method==='HEAD'||[204,304].includes(res.statusCode)?null:body,{status:res.statusCode,headers});
}
