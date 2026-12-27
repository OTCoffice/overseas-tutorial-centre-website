const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { renderStudyNote } = require('../content/study-topic-note.cjs');
const items = [
  ['academic-appeal-service', 'academic-appeal-support'],
  ['europe-exchange-service', 'europe-exchange-support'],
  ['phd-application-coaching', 'phd-application-coaching'],
  ['malaysia-study-directory', 'malaysia-study']
];
(async () => {
  const report = [];
  fs.mkdirSync('/tmp/otc-qa/screenshots', {recursive:true});
  const browser = await chromium.launch({headless:true});
  for (const [file, slug] of items) {
    const a = require('../content/'+file+'.json'), note = a.prospectNote;
    const html = fs.readFileSync(path.join(__dirname, '../zh/services', slug, 'index.html'), 'utf8');
    const rebuilt = require('../content/'+file+'.cjs')();
    assert(html.includes(renderStudyNote(note)), slug + ' output differs from source note');
    assert(rebuilt.includes(renderStudyNote(note)), slug + ' renderer would lose note');
    for (const width of [320,375,390,1280]) {
      const page = await browser.newPage();
      await page.setViewportSize({width,height:900});
      const address = 'http://127.0.0.1:8765/zh/services/'+slug+'/#'+note.id;
      const res = await page.goto(address,{waitUntil:'domcontentloaded'});
      assert.equal(res.status(),200);
      const el=page.locator('#'+note.id); await el.waitFor(); 
      const v=await el.evaluate(e=>{const r=e.getBoundingClientRect();
        return {noteWidth:Math.round(r.width),x:Math.round(r.x),
          noteOverflow:e.scrollWidth-e.clientWidth,viewportOverflow:document.documentElement.scrollWidth-innerWidth,
          linkCount:e.querySelectorAll('a[href^="https://"]').length,uniqueId:document.querySelectorAll('#'+e.id).length,
          heading:e.querySelector('h2').textContent,hash:location.hash,
          noteBackground:getComputedStyle(e).backgroundColor,
          noteFont:getComputedStyle(e.querySelector('p')).fontSize,
          parentLink:document.querySelector('.page-parent-link')?.getAttribute('href'),
          utilityBars:document.querySelectorAll('.page-utility-bar').length};});
      report.push({slug,width,...v});
      console.log(JSON.stringify({slug,width,...v}));
      assert(v.noteWidth <= width && v.x >= -1 && v.noteOverflow <= 1 && v.uniqueId === 1, slug+' '+width+' '+JSON.stringify(v));
      assert.equal(v.linkCount,note.sources.length);
      assert.equal(v.hash,'#'+note.id);
      assert(v.parentLink, slug+' parent missing');
      assert.equal(v.utilityBars,1,slug+' utility bars');
      assert.equal(v.noteBackground,'rgb(247, 245, 237)');
      if(width===375||width===1280) {
        await el.scrollIntoViewIfNeeded(); await page.screenshot({path:'/tmp/otc-qa/screenshots/'+slug+'-'+width+'.png'});
      }
      await page.close();
    }
  }
  await browser.close();
  fs.writeFileSync('/tmp/otc-qa/screenshots/report.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exit(1);});
