import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile,mkdir,readdir,stat} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
const root=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,''),out=resolve(root,'cloudflare'),config=JSON.parse(await readFile(root+'/vercel.json','utf8'));
await mkdir(root+'/public',{recursive:true});
await writeFile(root+'/public/_redirects',config.redirects.filter(r=>!r.has).map(r=>r.source+' '+r.destination+' '+(r.permanent?308:307)).join('\n')+'\n');
await writeFile(root+'/public/_headers',config.headers.map(r=>(r.source==='/(.*)'?'/*':r.source.replace('/:path*','/*'))+'\n'+r.headers.map(h=>'  '+h.key+': '+h.value).join('\n')).join('\n')+'\n');
const names=(await readdir(root+'/api')).filter(x=>x.endsWith('.js')).map(x=>x.slice(0,-3));
const imports=names.map((x,i)=>`import h${i} from ${JSON.stringify(root+'/api/'+x+'.js')};`).join('\n');
const handlers='{'+names.map((x,i)=>JSON.stringify(x)+':h'+i).join(',')+'}';
const entry=`export {RegistrationWorkflow,DeadlineWorkflow} from './workflow-entries.mjs';
import {nodeHandler} from './adapter.mjs';
import {context} from './context.mjs';
${imports}
const handlers=${handlers};
const redirects=${JSON.stringify(config.redirects)};
const rewrites=${JSON.stringify(config.rewrites)};
export default {async fetch(request,env){return context.run(env,async()=>{
 const u=new URL(request.url),path=u.pathname;
 if(/^(?:www\\.|otc\\.|www\\.otc\\.)overseasuk\\.com$/.test(u.hostname)){u.hostname='overseasuk.com';u.protocol='https:';return Response.redirect(u.href,308)}
 // Workflow callbacks belong to the former host and must never be publicly dispatched.
 if(path.startsWith('/.well-known/workflow/')||/^\\/api\\/interview-deadline\\/?$/.test(path))return new Response(null,{status:404});
 let api=path.replace(/\\/$/,'').slice(5),query={};
 for(const rule of rewrites){if(rule.source.startsWith('/.well-known/'))continue;
 const prefix=rule.source.split('/:')[0];if(path===rule.source||rule.source.includes('/:')&&(path===prefix||path.startsWith(prefix+'/'))){const dest=new URL(rule.destination,u);api=dest.pathname.replace(/\\/$/,'').slice(5);query=Object.fromEntries(dest.searchParams);break;}}
 if(path.startsWith('/api/')){const h=handlers[api];return h?nodeHandler(h,request,query):new Response(null,{status:404})}
 for(const rule of redirects){if(rule.has)continue;if(path===rule.source){return Response.redirect(new URL(rule.destination,u),rule.permanent?308:307)}}
 if(/^\\/(?:lib|api|db|scripts|tests|workflows|node_modules|content)(?:\\/|$)/.test(path)||/(?:^|\\/)\\.(?!well-known)/.test(path))return new Response(null,{status:404});
 return env.ASSETS.fetch(request);
 })}};
`;
await writeFile(out+'/worker-source.mjs',entry);
const result=await build({entryPoints:[out+'/worker-source.mjs'],outfile:out+'/dist/worker.mjs',bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,metafile:true,external:['node:*','cloudflare:*'],plugins:[{name:'otc-cloudflare-runtime',setup(b){
 b.onResolve({filter:/^node:crypto$/},a=>a.kind==='require-call'?{path:'crypto-shim',namespace:'builtin-shim'}:undefined);
 b.onLoad({filter:/.*/,namespace:'builtin-shim'},()=>({contents:"export * from 'node:crypto';",loader:'js'}));
 b.onResolve({filter:/^workflow\/api$/},()=>({path:out+'/context.mjs'}));
 b.onResolve({filter:/generated\/interview-client\.mjs$/},()=>({path:out+'/context.mjs'}));
 b.onResolve({filter:/generated\/interview-flow\.mjs$/},()=>({path:'removed-vercel-callback',namespace:'disabled'}));
 b.onLoad({filter:/.*/,namespace:'disabled'},()=>({contents:'export async function POST(){return new Response(null,{status:404})}',loader:'js'}));
 b.onLoad({filter:/interview-lifecycle\.mjs$/},async(a)=>({contents:(await readFile(a.path,'utf8')).replace("if(!process.env.VERCEL_DEPLOYMENT_ID)","if(!process.env.OTC_CLOUDFLARE_WORKFLOWS)"),loader:'js',resolveDir:dirname(a.path)}));
 b.onLoad({filter:/interview-plans\.mjs$/},async(a)=>({contents:"import {env as workerBindings} from 'cloudflare:workers';\n"+(await readFile(a.path,'utf8')).replace('env=process.env','env={...process.env,VERCEL_DEPLOYMENT_ID:workerBindings.OTC_WORKER_VERSION?.id}'),loader:'js',resolveDir:dirname(a.path)}));
 b.onLoad({filter:/german-voice\.mjs$/},async(a)=>({contents:(await readFile(a.path,'utf8')).replace("import {readFileSync} from 'node:fs';\nconst lessons=JSON.parse(readFileSync(new URL('../content/german-lessons.json',import.meta.url),'utf8'));","import lessons from '../content/german-lessons.json';"),loader:'js',resolveDir:dirname(a.path)}));
}}]});
await writeFile(out+'/dist/metafile.json',JSON.stringify(result.metafile));
const code=await readFile(out+'/dist/worker.mjs');
const assets=[];async function scan(dir){for(const f of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+f.name;if(f.isDirectory())await scan(p);else assets.push({path:p.slice((root+'/public').length),size:(await stat(p)).size})}}await scan(root+'/public');
const report={stageOnly:true,deployed:false,apiHandlers:names,redirects:config.redirects.length,rewrites:config.rewrites.length,bundleBytes:code.length,gzipBytes:gzipSync(code).length,assetFiles:assets.length,assetBytes:assets.reduce((s,x)=>s+x.size,0),largestAssetBytes:Math.max(...assets.map(x=>x.size)),assetLimitsPass:assets.length<=20000&&assets.every(x=>x.size<=25*1024*1024),cpuAcceptance:'not measured; cloud acceptance required',credentialsIncluded:false};
await writeFile(out+'/capacity.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
