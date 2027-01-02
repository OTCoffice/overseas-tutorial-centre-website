'use strict';
// The site has several independent renderers. Normalize the staged HTML once,
// after all of them, so rerunning one renderer cannot undo a directory fix.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const edits = require('./links.json');
const counts = require('./counts.cjs');
const syncCredentials = require('./credentials.cjs');
const read = file => fs.readFileSync(file, 'utf8');
function repairLinks(root) {
  let changed=0;
  function visit(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      const file = path.join(dir,entry.name);
      if (entry.isDirectory() && !entry.name.startsWith('.')) visit(file);
      if (!entry.isFile() || entry.name!=='index.html') continue;
      const route = '/'+path.relative(root,file).split(path.sep).join('/').slice(0,-10);
      const original=read(file);
      let s=original.replace(/href="\/zh\/services\/university-application-advisory\/(\?[^"#]*)?#otc-apply-form"/g,
        'href="/university-applications/$1#otc-apply-form"');
      for (const [from,to] of Object.entries(edits.links[route]||{}))
        s=s.replaceAll('href="'+from+'"','href="'+to+'"');
      for (const [from,to] of Object.entries(edits.html[route]||{}))
        if (!to || !s.includes(to) || !to.includes(from)) s=s.replaceAll(from,to);
      s=counts(s);
      if (s!==original){fs.writeFileSync(file,s);changed++}
    }
  }
  visit(root);
  return changed;
}
function sharedAssets(root,routes) {
  const asset=(name,data)=>{
    const hash=createHash('sha256').update(data).digest('hex').slice(0,12);
    const file=path.join(root,'assets',name);
    if(!fs.existsSync(file)||read(file)!==data)fs.writeFileSync(file,data);
    return '/assets/'+name+'?v='+hash;
  };
  const local=name=>read(path.join(__dirname,name));
  const css=asset('otc-directories.css',local('directory.css')+'\n'+local('custom.css'));
  const js=asset('otc-directories.js',local('directory.js'));
  const style='<link id="otc-navigation-css" rel="stylesheet" href="'+css+'">';
  const script='<script id="otc-navigation-js" defer src="'+js+'"></script>';
  for (const route of routes) {
    const file=path.join(root,route,'index.html');
    if(!fs.existsSync(file))continue;
    const original=read(file);
    let s=original.replace(/<link id="otc-navigation-css"[^>]*>|<script id="otc-navigation-js"[^>]*><\/script>/g,'');
    s=s.replace('</head>',style+(s.includes('data-taxonomy=')?script:'')+'</head>');
    if(s!==original)fs.writeFileSync(file,s);
  }
}
module.exports=function normalize(root) {
  const links=repairLinks(root);
  const parents=require('./parents.cjs')(root);
  require('./service-indexes.cjs')(root);
  require('./catalogue.cjs')(root);
  const subjects=require('./subjects.cjs')(root);
  const special=require('./specials.cjs')(root);
  const custom=require('./custom.cjs')(root);
  require('./disciplines.cjs')(root);
  const directories=require('./group-directories.cjs')(root);
  const four=require('./four.cjs')(root);
  console.log('Four-category hierarchy', {pages:four.pages,changed:four.changed,unassigned:four.unknown.length});
  const footers=syncCredentials.syncTree(root);
  sharedAssets(root,new Set([...Object.keys(require('./groups.json')),...custom]));
  console.log('Shared footer credentials synchronized', {inspected:footers.inspected,standard:footers.standard,updated:footers.changed.length});
  console.log('Static directory build complete', {links,parents:parents?.length,subjects:subjects.length,special:special.length,custom:custom.length,directories:directories.length});
};
if (require.main===module) module.exports(path.resolve(process.argv[2]||'public'));
