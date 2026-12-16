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
console.log(`退役英文頁 ${retired.size}；本次刪檔 ${removed}；更新檔案 ${changed}`);
