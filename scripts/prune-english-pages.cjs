// 中文頁為唯一主站。vercel.json 中「/x/ → /zh/x/」的跳轉就是已退役英文頁清單。
// 用法：node scripts/prune-english-pages.cjs（發佈前執行，可重複執行）
// 刪除退役英文頁、清理 sitemap，並把站內連結改到中文頁。
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..');process.chdir(root);
const retired=new Set(JSON.parse(fs.readFileSync('vercel.json','utf8')).redirects.filter(r=>r.destination==='/zh'+r.source).map(r=>r.source));
// 搜尋資料原稿由多個 render 腳本讀寫，檔案保留；公開網址已跳轉到 /zh/search/。
const keepFile=new Set(['/search/']);
let removed=0,changed=0;
for(const url of retired){
  if(!fs.existsSync('zh'+url+'index.html'))throw Error('缺少中文頁：'+url);
  const file=url.slice(1)+'index.html';
  if(!keepFile.has(url)&&fs.existsSync(file)){fs.unlinkSync(file);removed++;const d=path.dirname(file);if(!fs.readdirSync(d).length)fs.rmdirSync(d);}
}
const save=(f,a,b)=>{if(a!==b){fs.writeFileSync(f,b);changed++;}};
let s=fs.readFileSync('sitemap.xml','utf8');
save('sitemap.xml',s,s.replace(/[ \t]*<url>[\s\S]*?<\/url>\r?\n?/g,m=>{const u=m.match(/<loc>https:\/\/overseasuk\.com([^<]*)<\/loc>/);return u&&retired.has(u[1])?'':m;}));
const files=execFileSync('git',['ls-files','-co','--exclude-standard','*.html','content/*.cjs','content/*.json','content/*.html'],{encoding:'utf8',maxBuffer:1e8}).split('\n').filter(f=>f&&f!=='search/index.html'&&fs.existsSync(f));
for(const f of new Set(files)){
  const a=fs.readFileSync(f,'utf8');let b=a;
  if(f.endsWith('.html')){
    b=b.replace(/[ \t]*<link\b[^>]*hreflang=[^>]*>\r?\n?/g,m=>{const u=m.match(/href="https:\/\/overseasuk\.com([^"]*)"/);return u&&retired.has(u[1])?'':m;});
    b=b.replace(/ · <a data-original-page href="([^"]*)">原頁<\/a>/g,(m,u)=>retired.has(u)?'':m);
  }
  b=b.replace(/(<a\b[^>]*?\bhref=\\?["'])(https:\/\/overseasuk\.com)?(\/[a-z0-9\/_-]*\/)(?=[\\"'?#])/g,(m,p,h,u)=>retired.has(u)?p+(h||'')+'/zh'+u:m);
  // 中文頁內指向自己的「English version」按鈕改為 Google 翻譯本頁。
  if(/^zh\/.*index\.html$/.test(f)){
    const self='/'+f.slice(0,-'index.html'.length),g='https://translate.google.com/translate?sl=auto&amp;tl=en&amp;u='+encodeURIComponent('https://overseasuk.com'+self);
    b=b.replace(/(<a\b[^>]*?\bhref=")([^"]*)("[^>]*>)([^<]*)(?=<\/a>)/g,(m,p,h,q,t)=>(h===self||h==='https://overseasuk.com'+self)&&/english|英文/i.test(t)?p+g+q+t:m);
  }
  save(f,a,b);
}
// 中文搜尋頁：由 search/index.html 同步所有中文頁記錄，並移除退役英文頁。
{
  const re=/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/,f='zh/search/index.html',a=fs.readFileSync(f,'utf8');
  const src=JSON.parse(fs.readFileSync('search/index.html','utf8').match(re)[2]),old=JSON.parse(a.match(re)[2]);
  const live=u=>fs.existsSync(u.split(/[?#]/)[0].slice(1)+'index.html');
  const out=new Map();
  for(const x of src)if(x.url.startsWith('/zh/')&&live(x.url)&&!out.has(x.url))out.set(x.url,{...x,type:'中文資料'});
  for(const x of old){
    const t=x.url.startsWith('https://translate.google.com/')?new URL(x.url).searchParams.get('u').replace('https://overseasuk.com',''):x.url;
    if(retired.has(t)||out.has(x.url)||(x.url.startsWith('/')&&x.url!=='/'&&!live(x.url)&&!x.url.startsWith('/en/')))continue;
    out.set(x.url,x);
  }
  save(f,a,a.replace(re,(m,o,d,c)=>o+JSON.stringify([...out.values()]).replace(/</g,'\\u003c')+c));
}
console.log(`退役英文頁 ${retired.size}；本次刪檔 ${removed}；更新檔案 ${changed}`);
