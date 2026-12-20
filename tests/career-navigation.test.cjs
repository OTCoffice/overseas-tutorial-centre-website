const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {parents,learning,careers,jobs,regions,countries}=require('../content/career-navigation.cjs');
const links=require('../content/career-links.cjs');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const page=url=>read(url+'index.html');
function check(url){
  const [route,anchor]=url.split('#'),html=page(route);
  if(anchor) assert.equal(html.split(' id="'+anchor+'"').length,2,url);
  assert.ok(!/<meta http-equiv="refresh"/i.test(html),url);
}
test('Both home paths, service cards and old section links',()=>{
  for(const url of [careers,jobs,learning]){
    assert.ok(page('/').includes('href="'+url+'"'),url);
    assert.ok(page('/zh/services/').includes('href="'+url+'"'),url);
    assert.ok(read('sitemap.xml').includes('https://overseasuk.com'+url+'<'),url);
    assert.ok(!page(url).includes('undefined'));
  }
  assert.ok(!page(learning).includes('澳洲求職'));
  assert.ok(!page(careers).includes('高三英語'));
  assert.ok(page(learning).includes("'#careers':'"+jobs+"'"));
  assert.ok(page(learning).includes("'#internships':'"+careers+"#internships'"));
});
test('Every canonical parent is reachable, consistent and links back',()=>{
  for(const [url,parent] of Object.entries(parents)){
    check(parent);
    const h=page(url);
    assert.ok(h.includes('class="page-parent-link" href="'+parent+'"'),url);
    const crumb=h.match(/<nav class="otc-career-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(crumb?.includes('href="'+parent+'"'),url);
    for (const [tag] of h.matchAll(/<a [^>]*>[^<]*返回上級[^<]*<\/a>/g)) assert.ok(tag.includes('href="'+parent+'"'),url);
    assert.ok(page(parent.split('#')[0]).includes('href="'+url+'"'),url);
  }
});
test('Country and continent destinations include working deep links and consistent return links',()=>{
  for(const id of Object.keys(regions)) check(jobs+'#'+id);
  for(const c of countries){
    const url=jobs+'#'+c.id;
    check(url);
    for(const from of [careers,'/zh/countries/']) assert.ok(page(from).includes('href="'+url+'"'),from+': '+url);
    for(const [,to] of c.links){
      check(to);
      assert.ok(page(jobs).includes('href="'+to+'"'),to);
      if(!to.includes('#'))assert.ok(page(to).includes('href="'+url+'"'),to);
    }
  }
});
test('One utility bar per service, after content. Updates are idempotent',()=>{
  for(const url of links.routes){
    const h=page(url);
    assert.equal(h.split('class="page-utility-bar"').length,2,url);
    assert.ok(h.indexOf('class="page-utility-bar"')>h.lastIndexOf('</main>'),url);
    assert.ok(h.indexOf('class="page-utility-bar"')<h.indexOf('class="site-footer"'),url);
    assert.ok(links.apply(h,url)===h,url);
  }
});
