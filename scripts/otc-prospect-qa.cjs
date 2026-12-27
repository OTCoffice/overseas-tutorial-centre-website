
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {renderTopicNote,notes}=require('../content/otc-topic-notes.cjs');
const items=[{slug:'taiwan-posting',route:'/zh/services/categories/careers/jobs/',key:'taiwan'},{slug:'ual-hong-kong',route:'/zh/services/hong-kong-design-jobs/',key:'ual'},{slug:'china-architecture',route:'/zh/subject-planning/architecture/mainland-china/',key:'architecture'}];
assert(require('../content/career-hubs.cjs')('careers/jobs').includes(renderTopicNote('taiwan')),'career renderer lost note');
(async()=>{
const report=[];fs.mkdirSync('/tmp/otc-qa/screenshots',{recursive:true});
const browser=await chromium.launch({headless:true});
for(const {slug,route,key} of items){
const note=notes[key];
const html=fs.readFileSync(path.join(__dirname,'..',route,'index.html'),'utf8');
assert(html.includes(renderTopicNote(key)),slug+' output vs source note differences');
const cover=html.match(/property="og:image" content="([^"]+)"/)?.[1];assert(cover,slug+' cover missing');
const coverPath=new URL(cover).pathname;assert(fs.existsSync(path.join(__dirname,'..',coverPath)),slug+' local cover absent');
for(const width of [320,375,390,1280]){
const page=await browser.newPage({viewport:{width,height:900}});
const res=await page.goto('http://127.0.0.1:8765'+route+'#'+note.id,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200);
const el=page.locator('#'+note.id);await el.waitFor();
const v=await el.evaluate(e=>{const r=e.getBoundingClientRect();return{noteWidth:Math.round(r.width),x:Math.round(r.x),noteOverflow:e.scrollWidth-e.clientWidth,viewportOverflow:document.documentElement.scrollWidth-innerWidth,linkCount:e.querySelectorAll('a[href^="https://"]').length,uniqueId:document.querySelectorAll('#'+e.id).length,heading:e.querySelector('h2').textContent,hash:location.hash,noteBackground:getComputedStyle(e).backgroundColor,parentLink:document.querySelector('.page-parent-link')?.getAttribute('href'),utilityBars:document.querySelectorAll('.page-utility-bar').length}});
report.push({slug,width,...v});console.log(JSON.stringify({slug,width,...v}));assert(v.noteWidth<=width&&v.x>=-1&&v.noteOverflow<=1&&v.uniqueId===1&&v.viewportOverflow<=1,slug+' malformed note or horizontal overflow');assert.equal(v.linkCount,note.sources.length);assert.equal(v.hash,'#'+note.id);assert(v.parentLink,slug+' parent link absent');assert.equal(v.utilityBars,1);assert.equal(v.noteBackground,'rgb(247, 245, 237)');
if(width===375||width===1280){await el.scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/otc-qa/screenshots/'+slug+'-'+width+'.png'})}
await page.close();
}}
await browser.close();fs.writeFileSync('/tmp/otc-qa/screenshots/report.json',JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
