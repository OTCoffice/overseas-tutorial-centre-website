// Targeted rebuild. Keep hand-edited page bodies, share metadata and deep links.
const fs=require('node:fs'),path=require('node:path');
const desk=require('../content/service-desk.cjs');
const nav=require('../content/career-links.cjs');
const root=path.resolve(__dirname,'..');
const file=route=>path.join(root,route,'index.html');
function write(route,html) {
  fs.mkdirSync(path.dirname(file(route)),{recursive:true});
  fs.writeFileSync(file(route),html);
}
for(const key of ['learning','careers','careers/jobs']) write('/zh/services/categories/'+key+'/',desk(key));
write('/zh/services/',desk());
for(const key of desk.categories.filter(k=>!['learning','careers'].includes(k))){
  const route='/zh/services/categories/'+key+'/';
  const pattern=/<nav class="service-hero-panel" aria-label="服務分類">[\s\S]*?<\/nav>/;
  const panel=desk(key).match(pattern)[0];
  write(route,fs.readFileSync(file(route),'utf8').replace(pattern,()=>panel));
}
for(const route of nav.routes){
  const old=fs.readFileSync(file(route),'utf8'), html=nav.apply(old,route);
  if(!html.includes('class="otc-career-nav"')) throw Error('Missing nav on '+route);
  if(html!==old) write(route,html);
}
require('./sync-career-indexes.cjs');
