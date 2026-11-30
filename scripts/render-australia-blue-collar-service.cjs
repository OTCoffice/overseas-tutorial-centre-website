// Targeted rebuild; keep both search indexes and the service directory current.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'),a=require('../content/australia-blue-collar-service.json');
execFileSync(process.execPath,['scripts/render-herald.cjs','--service','content/australia-blue-collar-service.json'],{cwd:root,stdio:'inherit'});
{const out=path.join(root,a.path.replace(/^\//,''),'index.html');let h=fs.readFileSync(out,'utf8');const gb="<style id=\"cd-graybar\">\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>";if(!h.includes('id="cd-graybar"'))h=h.replace('</head>',gb+'\n</head>');fs.writeFileSync(out,h);}
const file=path.join(root,'zh/search/index.html'),h=fs.readFileSync(file,'utf8');
const re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/,m=h.match(re);
if(!m)throw Error('Chinese search data missing');
const rows=JSON.parse(m[2]),i=rows.findIndex(r=>r.url===a.path),entry={type:'Page',title:a.titleZh,url:a.path,desc:a.summaryZh};
if(i<0)rows.unshift(entry);else rows[i]={...rows[i],...entry};
fs.writeFileSync(file,h.replace(re,(_,s,b,e)=>s+JSON.stringify(rows).replace(/</g,'\\u003c')+e));
const dir=path.join(root,'zh/site-directory/index.html');let d=fs.readFileSync(dir,'utf8');
if(!d.includes('href="'+a.path+'"')){
 const marker='<ul class="directory-list">';if(!d.includes(marker))throw Error('Directory list missing');
 d=d.replace(marker,marker+'<li data-directory-row><a href="'+a.path+'">'+a.name+'</a><small>中文內容</small></li>');
}
d=d.replace(new RegExp('(<a\\b[^>]*href="'+a.path+'"[^>]*>)[\\s\\S]*?(</a>)','g'),(_,p,q)=>p+a.name+q);
fs.writeFileSync(dir,d);
console.log('Updated Chinese search and exchange service directory.');
// The vocational directory now enters the consolidated hub; keep legacy detail reachable there.
const vetFile=path.join(root,'zh/australia-vet-tafe-pathways/index.html');
let vet=fs.readFileSync(vetFile,'utf8');
vet=vet.replace(/(<a\b[^>]*href=")\/zh\/australia-vet-tafe-pathways\/trades-construction\/("[^>]*>)([\s\S]*?)(<\/a>)/g,(_,start,end,body,close)=>start+a.path+end+body.replace('技工 / 建築 / 安全培訓','澳洲藍領')+close);
fs.writeFileSync(vetFile,vet);
