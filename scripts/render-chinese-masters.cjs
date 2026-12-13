const {execFileSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const names=['chinese-major-masters','chinese-major-conversion'];
execFileSync(process.execPath,['scripts/render-herald.cjs',...names.flatMap(n=>['--service','content/'+n+'.json'])],{cwd:root,stdio:'inherit'});
const file=path.join(root,'zh/search/index.html'),html=fs.readFileSync(file,'utf8');
const re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/;
const rows=JSON.parse(html.match(re)[2]);
for(const n of names){
 const a=require('../content/'+n+'.json'),entry={type:'Page',title:a.titleZh,url:a.path,desc:a.summaryZh};
 const i=rows.findIndex(x=>x.url===a.path);
 if(i<0)rows.unshift(entry);else rows[i]=entry;
}
fs.writeFileSync(file,html.replace(re,(_,start,data,end)=>start+JSON.stringify(rows).replace(/</g,'\\u003c')+end));
