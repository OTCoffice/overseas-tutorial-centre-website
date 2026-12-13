// Targeted rendering for stage design planning; preserves other pages.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const hubs=[require('../content/stage-design-planning.cjs')];
const page = require('../content/stage-design-planning.json');
const records=hubs.map(h=>({url:h.route,title:page.titleZh,desc:page.summaryZh,html:h.render()}));
for(const r of records){const p=path.join(root,r.url,'index.html');fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,r.html.replace(/[ \t]+$/gm,''));}
for(const file of ['search/index.html','zh/search/index.html']){const p=path.join(root,file);let s=fs.readFileSync(p,'utf8');const re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/;const m=s.match(re);if(!m)throw Error('Search index missing');const rows=JSON.parse(m[2]);for(const r of records){const entry={type:'中文資料',title:r.title,url:r.url,desc:r.desc};const i=rows.findIndex(x=>x.url===r.url);if(i<0)rows.unshift(entry);else rows[i]=entry;}fs.writeFileSync(p,s.replace(re,(_,a,b,c)=>a+JSON.stringify(rows).replaceAll('<','\\u003c')+c));}
const sitemap=path.join(root,'sitemap.xml');let xml=fs.readFileSync(sitemap,'utf8');for(const r of records)if(!xml.includes('<loc>https://overseasuk.com'+r.url+'</loc>'))xml=xml.replace('</urlset>','  <url><loc>https://overseasuk.com'+r.url+'</loc></url>\n</urlset>');fs.writeFileSync(sitemap,xml);
const file=path.join(root,'zh/site-directory/index.html');let s=fs.readFileSync(file,'utf8');for(const r of records)if(!s.includes('href="'+r.url+'"'))s=s.replace('<ul class="directory-list">','<ul class="directory-list"><li data-directory-row><a href="'+r.url+'">'+r.title+'</a><small>中文內容</small></li>');fs.writeFileSync(file,s);
// A full build already renders the other hubs. Preserve legacy standalone behaviour.
if(require.main===module && !process.argv.includes('--page-only')){
const subject=require('../content/subject-study-hub.cjs');fs.writeFileSync(path.join(root,subject.route,'index.html'),subject.render().replace(/[ \t]+$/gm,''));
fs.writeFileSync(path.join(root,'zh/services/art-portfolio-coaching/index.html'),require('../content/art-portfolio-service.cjs')().replace(/[ \t]+$/gm,''));
}
console.log('Rendered stage design and updated its search entries.');
