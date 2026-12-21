// Apply the reviewed taxonomy to static HTML at build time. Preserve the source
// links, search controls, deep links and tab keys used by the individual pages.
const fs = require('node:fs');
const path = require('node:path');
const plans = require('./groups.json');
const text = s => s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const key = (s,k) => s.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))?.[1];
const label = a => {
  const part = s => a.match(new RegExp('class="hf-'+s+'"[^>]*>([^<]*)'))?.[1] || '';
  return [part('label'),part('value')].map(text).filter(Boolean);
};
function block(s, re, update) {
  const m = re.exec(s);
  if (!m) throw Error('Missing '+re);
  const tag = m[1], start = m.index + m[0].length;
  const tags = new RegExp('</?'+tag+'\\b[^>]*>', 'gi');
  tags.lastIndex=start;
  for (let depth=1, t; (t=tags.exec(s)); ) {
    depth+=t[0][1]==='/'?-1:1;
    if (!depth) return s.slice(0,m.index)+update(m[0],s.slice(start,t.index))+s.slice(t.index);
  }
  throw Error('Unclosed '+tag);
}
function arrange(groups, items, names) {
  const remaining = items.slice();
  const result = Object.entries(groups).map(([title,list])=>{
    const parts = list.map(v=>{
      const index = remaining.findIndex(s=>names(s).includes(v));
      if(index<0) throw Error('Missing '+v+' in '+JSON.stringify(remaining.map(names)));
      return remaining.splice(index,1)[0];
    });
    return {title,parts};
  });
  if(remaining.length) throw Error('Unassigned links '+remaining.map(names));
  return result;
}
function rows(groups) {
  return groups.map(({title,parts})=>'<div class="otc-group" role="group" aria-label="'+title+'"><span class="otc-caption">'+title+'</span><div class="otc-items">'+parts.join('')+'</div></div>').join('\n');
}
function mark(tag){
  return tag.replace(/class="/,'class="otc-groups ').replace('aria-label="重點數字"','aria-label="分類導覽"');
}
// Group whole sections and articles as units. A heading that spans filters
// stays with its cards. Never serialize or rebuild the contents of a card.
function grid(s,groups) {
  const order = new Map();
  for (const group of groups) for(const button of group.parts) order.set(key(button,'data-tab'),[]);
  const units=[...s.matchAll(/<div class="cd-sec"[^>]*>[\s\S]*?<\/div>|<article\b[^>]*class="cd-card\b[^>]*>[\s\S]*?<\/article>/g)];
  let title='',cursor=0;
  for(const m of units){
    if(s.slice(cursor,m.index).trim())throw Error('Unrecognized grid item');
    cursor=m.index+m[0].length;
    if(m[0].startsWith('<div')){
      title+=m[0]+'\n';
      continue;
    }
    const tab=key(m[0],'data-tab');
    if(!order.has(tab)) throw Error('Unknown card category '+tab);
    order.get(tab).push(title+m[0]);
    title='';
  }
  if(title||s.slice(cursor).trim())throw Error('Unassigned grid content');
  return '\n'+groups.map(({title,parts})=>{
    const cards=parts.flatMap(b=>order.get(key(b,'data-tab')));
    if(!cards.length && parts.length===1 && key(parts[0],'data-tab')==='報讀須知')return '';
    if(!cards.length)throw Error('Empty group '+title);
    return (groups.length>1?'<div class="otc-section" role="heading" aria-level="3">'+title+'</div>\n':'')+cards.join('\n');
  }).join('\n')+'\n';
}
function groupPage(s,plan) {
  if (plan.hero && !/id="hero-facts"[^>]*data-taxonomy/.test(s)) {
    s=block(s,/<(aside|div)\b[^>]*\bid="hero-facts"[^>]*>/,(tag,body)=>{
      const links=body.match(/<a\b[^>]*>[\s\S]*?<\/a>/g)||[];
      if(links.join('').replace(/\s/g,'')!==body.replace(/\s/g,''))throw Error('Unexpected hero content');
      const sections=arrange(plan.hero,links,label);
      return mark(tag).replace(/>$/,' data-taxonomy="hero">')+rows(sections);
    });
  }
  if(plan.tabs&&!s.includes('data-taxonomy="tabs"')){
    let chosen,cd;
    s=block(s,/<(div)\b[^>]*class="(?:cd-bar|em-tabs)(?: [^"]*)?"[^>]*>/,(tag,body)=>{
      cd=tag.includes('cd-bar');
      const buttons=body.match(/<button\b[^>]*>[\s\S]*?<\/button>/g)||[];
      const all=buttons.filter(b=>text(b)==='全部'||key(b,'data-tab')==='all');
      const tools=body.replace(/<button\b[^>]*>[\s\S]*?<\/button>/g,'').trim();
      chosen=arrange(plan.tabs,buttons.filter(b=>!all.includes(b)),b=>[text(b)]);
      return mark(tag).replace(/>$/,' data-taxonomy="tabs">')+
        (all.length||tools?'<div class="otc-find">'+all.join('')+tools+'</div>':'')+rows(chosen);
    });
    if(cd) s=block(s,/<(div) class="cd-grid"[^>]*>/,(tag,body)=>tag+grid(body,chosen));
  }
  return s;
}
module.exports = function directories(root) {
  const changed = [];
  for(const [route,plan] of Object.entries(plans)){
    const file = path.join(root,route,'index.html');
    if (!fs.existsSync(file)) continue; // retired or redirected page
    const original=fs.readFileSync(file,'utf8');
    try{
      const output=groupPage(original,plan);
      if(output!==original){fs.writeFileSync(file,output);changed.push(route)}
    }catch(e){throw Error(route+' '+e.message)}
  }
  return changed;
};
module.exports.groupPage=groupPage;
