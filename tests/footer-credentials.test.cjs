'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const sync=require('../lib/navigation/credentials.cjs');
const {renderCredentials}=sync;
const fixture=(lang,block='')=>'<html lang="'+lang+'"><head><title>Test</title></head><body><main id="keep">正文</main><footer class="site-footer"><div class="footer-inner">contact</div><div class="footer-legal">'+block+'<span id="copyright">copyright</span><a href="/zh/confidentiality/">資料保密</a></div></footer></body></html>';
const old='<span class="footer-creds" style="display:flex"><span>Old heading</span><span><a href="/obsolete"><span><b>美國代理課程</b><span>ICEF USATC 完成培訓</span></span></a><a href="/obsolete"><span><b>TeachingEnglish</b><span>British Council 12 小時</span></span></a></span><!--/footer-creds--></span>';
const matches=(html,re)=>(html.match(re)||[]).length;
function verify(html,locale){
  assert.ok(html.includes(renderCredentials(locale)));
  assert.equal(matches(html,/class="footer-creds"/g),1);
  assert.equal(matches(html,/id="otc-footer-credentials-layout"/g),1);
  assert.equal(matches(html,/class="creds-item"/g),11);
  const verified=html.split('creds-verified"')[1].split('creds-training"')[0];
  const training=html.split('creds-training"')[1].split('<!--/footer-creds-->')[0];
  assert.equal(matches(verified,/class="creds-item"/g),3);
  assert.equal(matches(verified,/<img\b/g),3);
  assert.equal(matches(training,/class="creds-item"/g),8);
  assert.equal(matches(training,/<(?:img|svg)\b/g),0);
  assert.doesNotMatch(training,/\d+\s*(?:小時|小时|hours?)/i);
  assert.doesNotMatch(html,/href="\/obsolete"/);
  assert.match(html,/font-size:11px!important;font-weight:400!important/);
  assert.equal(sync(html),html,'normalization is idempotent');
}
test('legacy, duplicated, markerless and missing strips become one approved Chinese footer',()=>{
  for(const block of [old,old+old,old.replace('<!--/footer-creds-->',''),'']){
    const result=sync(fixture('zh-Hant',block));
    verify(result,'zh');
    assert.ok(result.includes('<main id="keep">正文</main>'));
    assert.ok(result.includes('<span id="copyright">copyright</span><a href="/zh/confidentiality/">資料保密</a>'));
    assert.ok(result.includes('資格與證書')&&result.includes('已完成培訓'));
  }
});
test('locale is controlled by the actual HTML language, not stale footer text',()=>{
  const zh=sync(fixture('zh-Hant',renderCredentials('en')));
  const en=sync(fixture('en',renderCredentials('zh')));
  verify(zh,'zh');verify(en,'en');
  assert.ok(en.includes('Qualifications &amp; certificates')&&en.includes('Completed training'));
  assert.ok(!zh.includes('Counsellor training (Overseas Tutorial Centre Ltd)'));
});
test('replaces multiple stale layout style tags and leaves unrelated head and footer intact',()=>{
  const styles='<style id="otc-footer-credentials-layout">.footer-creds{font-size:48px}</style>';
  const result=sync(fixture('zh',old).replace('</head>',styles+styles+'<style id="unrelated">p{color:red}</style></head>'));
  verify(result,'zh');
  assert.ok(result.includes('<style id="unrelated">p{color:red}</style>'));
  assert.ok(!result.includes('font-size:48px'));
});
test('no standard footer means no changes to login or embedded documents',()=>{
  const source='<html><head></head><body><footer class="application"><div class="footer-legal">private</div></footer></body></html>';
  assert.equal(sync(source),source);
  const unclosed=fixture('zh','<span class="footer-creds">broken');
  assert.throws(()=>sync(unclosed),/Unclosed footer-creds/);
});
test('tree sync includes non-index HTML and --check makes no changes; independent tools are preserved',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'otc-footer-'));
  try{
    fs.mkdirSync(path.join(root,'client-portal','manage'),{recursive:true});
    fs.mkdirSync(path.join(root,'zh'),{recursive:true});
    fs.writeFileSync(path.join(root,'client-portal','index.html'),fixture('zh',old));
    fs.writeFileSync(path.join(root,'zh','guide.html'),fixture('zh'));
    const privateHtml='<html><head></head><body><div id="client-app"></div></body></html>';
    fs.writeFileSync(path.join(root,'client-portal','manage','index.html'),privateHtml);
    const before=sync.syncTree(root,{check:true});
    assert.deepEqual(before.changed.sort(),['client-portal/index.html','zh/guide.html']);
    assert.equal(fs.readFileSync(path.join(root,'zh','guide.html'),'utf8'),fixture('zh'));
    const applied=sync.syncTree(root);
    assert.equal(applied.changed.length,2);
    assert.equal(sync.syncTree(root,{check:true}).changed.length,0);
    assert.equal(fs.readFileSync(path.join(root,'client-portal','manage','index.html'),'utf8'),privateHtml);
  }finally{fs.rmSync(root,{recursive:true,force:true})}
});
test('freshly rendered portal and both pageShell locales use the same template directly',()=>{
  const renderPortal=require('../content/client-portal.cjs');
  const {pageShell}=require('../site.js');
  verify(renderPortal(),'zh');
  const english=pageShell({title:'Test',body:'<main>Body</main>',path:'/footer-testing/',locale:'en',lang:'en'});
  verify(english,'en');
  const chinese=pageShell({title:'測試',body:'<main>正文</main>',path:'/zh/footer-testing/',locale:'zh',lang:'zh-Hant'});
  verify(chinese,'zh');
});
