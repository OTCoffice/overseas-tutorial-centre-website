// node --test tests/site-navigation.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {createHash} = require('node:crypto');
const normalize = require('../lib/navigation/index.cjs');
const plans = require('../lib/navigation/groups.json');
const owners = require('../lib/navigation/parent-map.json');
const children = require('../lib/navigation/parent-downlinks.json');
const root = path.resolve(__dirname,'..');
const staging = fs.mkdtempSync(path.join(os.tmpdir(),'otc-nav-'));
const name = (root,url) => path.join(root,url.split('#')[0],'index.html');
const page = url => fs.readFileSync(name(staging,url),'utf8');
const attrs = (s,key) => new Set(Array.from(s.matchAll(new RegExp(' '+key+'="([^"]+)"','g')),m=>m[1]));
const files = [];
function copy(dir='') {
  for(const e of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
    if(e.name.startsWith('.') || ['node_modules','public','lib','api','db','workflows','tests','scripts','docs','src'].includes(e.name))continue;
    if(e.isDirectory()){copy(path.join(dir,e.name));continue}
    if(e.name!=='index.html') continue;
    fs.mkdirSync(path.join(staging,dir),{recursive:true});
    const url=dir?'/'+dir.split(path.sep).join('/')+'/':'/';
    fs.copyFileSync(name(root,url),name(staging,url));
    files.push(url);
  }
}
test.before(()=>{
  copy();
  fs.mkdirSync(path.join(staging,'assets'),{recursive:true});
  normalize(staging);
});
test.after(()=>fs.rmSync(staging,{recursive:true,force:true}));
test('Every configured category is rendered, and every old ID survives',()=>{
  for (const [url,plan] of Object.entries(plans)){
    const s=page(url);
    for (const [kind,groups] of Object.entries(plan)) {
      assert.ok(s.includes('data-taxonomy="'+kind+'"'),url+' '+kind);
      for(const key of Object.keys(groups))assert.ok(s.includes('aria-label="'+key+'"'), url+' '+key);
    }
  }
  for(const url of files){
    const src=fs.readFileSync(name(root,url),'utf8'), dst=page(url);
    if(src===dst)continue;
    const ids=attrs(dst,'id');
    for(const id of attrs(src,'id'))assert.ok(ids.has(id),url+'#'+id);
    for(const link of dst.matchAll(/<a [^>]*data-cd-tab="([^"]+)"/g))
      assert.ok(dst.includes('data-tab="'+link[1]+'"'),url+' '+link[1]);
  }
});
test('Listed parents and children are directly reachable',()=>{
  for (const [url,target] of Object.entries(owners)){
    const [parent,fragment]=target.split('#');
    assert.ok(page(url).includes('href="'+target+'"'),url+' → '+target);
    if(fragment)assert.ok(attrs(page(parent),'id').has(fragment),target);
    const visited=new Set([url]);
    for(let p=parent;p;p=owners[p]?.split('#')[0]){
      assert.ok(!visited.has(p),url+' → '+p);
      visited.add(p);
    }
  }
  for(const [parent,urls] of Object.entries(children)){
    const html=page(parent);
    for(const child of urls){
      assert.ok(fs.existsSync(name(staging,child)),child);
      assert.ok(html.includes('href="'+child+'"')||html.includes("href='"+child+"'"),parent+' → '+child);
    }
  }
});
test('Production rendering does not duplicate links, groups, or styles',()=>{
  const digest=()=>{const h=createHash('sha256');for(const u of files)h.update(page(u));return h.digest('hex')};
  const first=digest();
  normalize(staging);
  assert.equal(digest(),first);
});

test('School types, destinations and parent visas stay at separate levels',()=>{
  const study='/zh/services/categories/study/', visa='/zh/services/categories/visa/';
  const pub='/zh/public-school-alliance/', priv='/zh/private-school-alliance/';
  const nz='/zh/services/new-zealand-schools/';
  const entries=(url,tab)=>Array.from(page(url).matchAll(/<article class="cd-card" data-tab="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g))
    .filter(m=>m[1]===tab).map(m=>m[2]);
  const links=cards=>cards.map(c=>c.match(/<a class="cd-p" href="([^"]+)"/)[1]);
  const schools=entries(study,'school-admissions');
  assert.deepEqual(links(schools),[pub,priv]);
  for (const path of [nz,'/zh/services/uk-affordable-private-school/','/zh/services/uk-affordable-state-school/']){
    assert.ok(!page(study).includes('href="'+path+'"'),path);
    assert.ok(page('/zh/site-directory/').includes('href="'+path+'"'),path);
  }
  for(const [index,base] of [pub,priv].entries()){
    const countries=attrs(schools[index].match(/<nav class="school-destinations"[^>]*>(.*?)<\/nav>/)[1],'href');
    assert.ok(countries.size>0);
    for(const path of countries){
      assert.ok(path.startsWith(base) && page(base).includes('href="'+path+'"'),path);
      assert.ok(fs.existsSync(name(staging,path)),path);
    }
    assert.ok(page(base).includes('href="'+study+'#school-admissions"'));
    const target=nz+'#topic-'+(index?'2':'0');
    assert.ok(page(base+'new-zealand/').includes('href="'+target+'"'));
    assert.ok(attrs(page(nz),'id').has(target.split('#')[1]));
  }
  assert.ok(page(priv+'united-kingdom/').includes('href="/zh/services/uk-affordable-private-school/"'));
  assert.ok(page(pub+'uk/').includes('href="/zh/services/uk-affordable-state-school/"'));
  const parents=links(entries(visa,'parent-visa'));
  assert.deepEqual(parents,['/zh/immigration-alliance/uk/#parent-of-child-student','/zh/services/us-k12-accompany/','/zh/services/australia-family-study/']);
  for(const url of parents){
    assert.ok(!page(study).includes('href="'+url+'"'));
    assert.ok(page('/zh/site-directory/').includes('href="'+url+'"'));
    const [target,id]=url.split('#');
    if(id)assert.ok(attrs(page(target),'id').has(id));
    else assert.ok(page(target).includes('href="'+visa+'#parent-visa"'));
  }
});

test('Every staged standard footer uses canonical credentials and approved compact typography',()=>{
  const sync=require('../lib/navigation/credentials.cjs');
  for(const url of files){
    const html=page(url);
    if(!/<footer\b[^>]*class="[^"]*\bsite-footer\b[^"]*"[^>]*>/i.test(html)||!html.includes('class="footer-legal"'))continue;
    assert.equal((html.match(/class="footer-creds"/g)||[]).length,1,url);
    assert.equal((html.match(/id="otc-footer-credentials-layout"/g)||[]).length,1,url);
    assert.equal((html.match(/class="creds-item"/g)||[]).length,11,url);
    assert.equal(sync(html),html,url);
  }
});
