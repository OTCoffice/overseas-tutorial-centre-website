const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
function write(p,s){const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s.replace(/[ \t]+$/gm,''));}
write('zh/confidentiality/index.html',require('../content/confidentiality.cjs')());
const entry={type:'服務條款',title:'資料保密',url:'/zh/confidentiality/',desc:'客戶資料保密承諾：只用於所委託服務，不披露、不宣傳；付款前下載中英文 PDF，簽名回傳。'};
for(const file of ['search/index.html','zh/search/index.html']){let s=fs.readFileSync(path.join(root,file),'utf8');const re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/;const m=s.match(re);if(!m)throw Error('Search block missing');const a=JSON.parse(m[2]),i=a.findIndex(x=>x.url===entry.url);if(i<0)a.unshift(entry);else a[i]=entry;write(file,s.replace(re,(_,h,b,t)=>h+JSON.stringify(a).replaceAll('<','\\u003c')+t));}
let s=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');if(!s.includes('https://overseasuk.com'+entry.url))s=s.replace('</urlset>','  <url><loc>https://overseasuk.com'+entry.url+'</loc></url>\n</urlset>');write('sitemap.xml',s);
const file='zh/site-directory/index.html';s=fs.readFileSync(path.join(root,file),'utf8');if(!s.includes('href="'+entry.url+'"'))s=s.replace('<ul class="directory-list">','<ul class="directory-list"><li data-directory-row><a href="'+entry.url+'">'+entry.title+'</a><small>中文內容</small></li>');write(file,s);
console.log('Confidentiality page rendered.');
