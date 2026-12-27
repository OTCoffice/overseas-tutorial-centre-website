
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {renderStudyNote}=require('../content/study-topic-note.cjs');
const theatre=require('../content/subject-study-hub.cjs'),travel=require('../content/travel-planning.cjs'),travelNote=require('../content/travel-planning.json').prospectNote;
const items=[{slug:'travel-planning',route:'/zh/services/travel-planning/',note:travelNote,render:travel},{slug:'subject-planning',route:'/zh/subject-planning/',note:theatre.theatreNote,render:theatre.render}];
(async()=>{
const report=[];fs.mkdirSync('/tmp/otc-qa/screenshots',{recursive:true});
const browser=await chromium.launch({headless:true});
for(const {slug,route,note,render} of items){
const html=fs.readFileSync(path.join(__dirname,'..',route,'index.html'),'utf8');
assert(html.includes(renderStudyNote(note)),slug+' output vs source note differences');
assert(render().includes(renderStudyNote(note)),slug+' renderer lost note');
const cover=html.match(/property="og:image" content="([^"]+)"/)?.[1];assert(cover,slug+' cover missing');
const coverPath=new URL(cover).pathname;assert(fs.existsSync(path.join(__dirname,'..',coverPath)),slug+' local cover absent');
for(const width of [320,375,390,1280]){
const page=await browser.newPage({viewport:{width,height:900}});
const res=await page.goto('http://127.0.0.1:8765'+route+'#'+note.id,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200);
const el=page.locator('#'+note.id);await el.waitFor();
const v=await el.evaluate(e=>{const r=e.getBoundingClientRect();return{noteWidth:Math.round(r.width),x:Math.round(r.x),noteOverflow:e.scrollWidth-e.clientWidth,viewportOverflow:document.documentElement.scrollWidth-innerWidth,linkCount:e.querySelectorAll('a[href^="https://"]').length,uniqueId:document.querySelectorAll('#'+e.id).length,heading:e.querySelector('h2').textContent,hash:location.hash,noteBackground:getComputedStyle(e).backgroundColor,parentLink:document.querySelector('.page-parent-link')?.getAttribute('href'),utilityBars:document.querySelectorAll('.page-utility-bar').length}});
report.push({slug,width,...v});console.log(JSON.stringify({slug,width,...v}));assert(v.noteWidth<=width&&v.x>=-1&&v.noteOverflow<=1&&v.uniqueId===1,slug+' malformed note');assert.equal(v.linkCount,note.sources.length);assert.equal(v.hash,'#'+note.id);assert(v.parentLink,slug+' parent link absent');assert.equal(v.utilityBars,1);assert.equal(v.noteBackground,'rgb(247, 245, 237)');
if(width===375||width===1280){await el.scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/otc-qa/screenshots/'+slug+'-'+width+'.png'})}
await page.close();
}}
await browser.close();fs.writeFileSync('/tmp/otc-qa/screenshots/report.json',JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
