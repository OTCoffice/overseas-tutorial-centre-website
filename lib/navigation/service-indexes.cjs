// Assign individual service cards by their destination. Each card has one
// home in this index. Keep the fragment URLs used by header links and bookmarks.
const fs=require('node:fs');
const path=require('node:path');
const indexes=require('./service-indexes.json');
module.exports=function serviceIndexes(root) {
  for(const [route,groups] of Object.entries(indexes)){
    const file=path.join(root,route,'index.html');
    let src=fs.readFileSync(file,'utf8');
    if(src.includes('data-service-index="grouped"'))continue;
    const byURL=new Map();
    const controls=[];
    const totals=new Map();
    for(const [key,{label,urls}] of Object.entries(groups)){
      totals.set(key,0);
      for (const url of urls) {
        if(byURL.has(url))throw Error('Two categories for '+url);
        byURL.set(url,key);
      }
      controls.push('<button type="button" class="cd-tab" data-tab="'+key+'">'+label+'</button>');
    }
    src=src.replace(/<article class="cd-card\b[^>]*>[\s\S]*?<\/article>/g,item=>{
      // A detail template may contain other links before the service action.
      const action=item.match(/<a class="cd-p" [^>]*href="([^"]+)"/) || item.match(/<a [^>]*href="([^"]+)"/);
      const url=action?.[1]?.replaceAll('&amp;','&');
      const key=byURL.get(url) ?? item.match(/data-tab="([^"]+)"/)?.[1];
      if(!groups[key])throw Error('Choose a category for '+url+' in '+route);
      const n=totals.get(key);
      totals.set(key,n+1);
      item=item.replace(/<span id="([^"]+)"><\/span>/g,(m,id)=>groups[id]?'':m)
        .replace(/ data-tab="[^"]+"/,' data-tab="'+key+'" data-sec="'+key+'"')
        .replace(/<span class="cd-region">[^<]+<\/span>/,'<span class="cd-region">'+groups[key].label+'</span>');
      return item;
    });
    src=src.replace(/<div class="cd-bar">\s*(<button [^>]*data-tab="all"[^>]*>[\s\S]*?<\/button>)[\s\S]*?(?=<input class="cd-search")/,
      '<div class="cd-bar" data-service-index="grouped">$1'+controls.join(''));
    // The main group renderer collects a heading with its first card.
    for(const [key,count] of totals) {
      if(!count)throw Error('Empty '+key+' in '+route);
      const start='<article class="cd-card" data-tab="'+key+'"';
      if(!src.includes(start))throw Error('Missing category '+key);
      const heading='<div class="cd-sec" data-sec="'+key+'" role="heading" aria-level="4" id="'+key+'"><strong>'+groups[key].label+'</strong><em>'+count+' 項</em></div>';
      src=src.replace(start,heading+'\n'+start);
    }
    fs.writeFileSync(file,src);
  }
};
