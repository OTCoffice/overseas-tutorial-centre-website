'use strict';
// Custom catalogues that do not use .cd-bar or #hero-facts. Keep each existing
// anchor/button intact, including IDs, analytics, counts, and event hooks.
const fs = require('node:fs');
const path = require('node:path');

const styles = {
  nav: `
nav[data-otc-split="nav"]{display:grid!important;grid-template-columns:minmax(0,1fr);gap:6px!important;max-width:100%}
nav[data-otc-split="nav"] .os-row{display:grid;grid-template-columns:5em minmax(0,1fr);align-items:baseline;gap:6px}
nav[data-otc-split="nav"] .os-key{font-size:12px;font-weight:600;line-height:1.5;color:#6a5227;border-left:2px solid #b6934b;padding-left:7px}
nav[data-otc-split="nav"] .os-links{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 17px}
nav[data-otc-split="nav"] .os-links a{display:inline-block;line-height:1.8;max-width:100%;text-decoration:none;overflow-wrap:anywhere}
nav[data-otc-split="nav"] .os-links a:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:3px}
nav[data-otc-split="nav"] .os-path a+a:before{content:"›";margin-right:12px;color:#7a653d}
@media(max-width:700px){nav[data-otc-split="nav"] .os-row{grid-template-columns:57px minmax(0,1fr)}nav[data-otc-split="nav"] .os-links{gap:3px 12px}}
`,
  hero: `
aside[data-otc-split="hero"] .os-row{display:flex;align-items:baseline;grid-column:1/-1;gap:8px;width:100%;min-width:0}
aside[data-otc-split="hero"] .os-key{font-size:12px;line-height:1.5;flex:0 0 4.2em;color:#efd99d}
aside[data-otc-split="hero"] .os-links{display:flex;gap:6px;flex-wrap:wrap;flex:1 1 0%;min-width:0}
aside[data-otc-split="hero"] .os-links>a{display:flex;flex-direction:column;flex:1 1 100px;min-width:0;min-height:0;gap:2px;justify-content:center;box-sizing:border-box;border:1px solid #ffffff35;border-left:2px solid #d9b86b;border-radius:4px;background:#ffffff13;padding:7px 10px;font-size:12px;line-height:1.45;color:#fff;text-decoration:none}
aside[data-otc-split="hero"] .os-row:nth-child(2) .os-links>a{border-left-color:#73c4b0}
aside[data-otc-split="hero"] .os-links>a:is(:hover,:focus-visible){background:#ffffff27}
aside[data-otc-split="hero"] .os-links>a:before,aside[data-otc-split="hero"] .os-links>a:after{display:none!important;content:none!important}
aside[data-otc-split="hero"] .os-links>a strong{font-weight:400}
aside[data-otc-split="hero"] .os-links>a span{color:#f3f0e8}
@media(max-width:700px){
aside[data-otc-split="hero"] .os-row{align-items:center;gap:5px}
aside[data-otc-split="hero"] .os-links{gap:4px}
aside[data-otc-split="hero"] .os-links>a{flex:0 0 auto;width:max-content;max-width:100%;height:22px;padding:0 6px;white-space:nowrap}
aside[data-otc-split="hero"] .os-links>a span{display:none!important}
}
`,
  saved: `
#destinations .dest-options[data-otc-split="saved"]{align-items:center}
#destinations .dest-options .os-kind{display:flex;align-items:center;flex-wrap:wrap;gap:inherit}
#destinations .dest-options .os-saved{display:inline-flex;border-inline-start:1px solid #c7c3b9;padding-inline-start:7px;margin-inline-start:2px}
@media(max-width:390px){#destinations .dest-options .os-saved{padding-inline-start:4px;margin-inline-start:0}}
`,
  courses: `
.country-subnav-grid[data-otc-split="courses"] .os-row{display:block;grid-column:1/-1;margin:15px 0 5px}
.country-subnav-grid[data-otc-split="courses"] .os-key{display:block;font-size:14px;line-height:1.4;font-weight:700;color:#223452;padding-inline-start:8px;border-inline-start:3px solid #b6934b}
.country-subnav-grid[data-otc-split="courses"] .os-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(248px,100%),1fr));gap:0 20px}
.country-subnav-grid[data-otc-split="courses"] .os-links a{padding-block:10px}
.country-subnav-grid[data-otc-split="courses"] .os-links strong{display:block;margin-bottom:4px}
`
};
const focus = '[data-otc-split] :is(a,button):focus-visible{outline:2px solid #bb8c2e;outline-offset:2px}';

function group(label, links, trail=false) {
  return '<div class="os-row" role="group" aria-label="'+label+'"><div class="os-key" aria-hidden="true">'+label+'</div><div class="os-links'+(trail?' os-path':'')+'">'+links.join('')+'</div></div>';
}

function attr(s,name) {
  return s.match(new RegExp(String.raw`\s${name}=["']([^"']+)["']`))?.[1] || '';
}

// Assign by destination, never by the rendered order. Reject unclassified
// links so a future addition cannot silently disappear during a build.
function grouped(body, spec, file) {
  const anchors = body.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
  if (body.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi,'').trim()) throw Error('Unexpected catalogue content: '+file);
  const rows = spec.map(([title, keys, trail]) => {
    const members=keys.map(key=>{
      const i=anchors.findIndex(a=>attr(a,'href')===key);
      if (i<0) throw Error('Missing '+key+' in '+file);
      return anchors.splice(i,1)[0];
    });
    return group(title,members,trail);
  });
  if (anchors.length) throw Error('Unclassified links in '+file+': '+anchors.map(a=>attr(a,'href')).join(' '));
  return rows.join('');
}

function adjust(html, rel) {
  const sections = new Set();
  const work = '/zh/work-travel-alliance/';
  const schools = '/zh/public-school-alliance/';
  function block(tag, cls, kind, render, test=()=>true) {
    // Start at the specific opening tag because the same element may be nested.
    const target = new RegExp(String.raw`(<${tag}\b(?=[^>]*\sclass=["']${cls}["'])[^>]*>)([\s\S]*?)(<\/${tag}>)`,'gi');
    html=html.replace(target,(match,start,body,end)=>{
      if (attr(start,'id')==='hero-facts' || !test(start,body)) return match;
      sections.add(kind);
      if (attr(start,'data-otc-split')===kind) return match;
      return start.slice(0,-1)+' data-otc-split="'+kind+'">'+render(body)+end;
    });
  }
  if (rel===work) {
    block('nav','wt-nav','nav',body=>grouped(body,[
      ['目的地',['#oceania','#north-america','#europe','#asia','#latin-america']],
      ['項目指南',['#program-types','#fees']],
      ['其他選擇',['/zh/services/working-holiday-alternatives/','/zh/services/au-pair-support/','#extended']],
      ['交流社群',['#community']]
    ],rel));
    block('aside','service-hero-panel','hero',body=>grouped(body,[
      ['尋找項目',[work+'#destinations',work+'#program-types']],
      ['參加準備',['#fees',work+'#community']]
    ],rel));
  } else if (rel.startsWith(work)) {
    block('nav','(?:wt-nav|nl-nav)','nav',body=>{
      const links=body.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) || [];
      const parents=links.map(a=>attr(a,'href')).filter(h=>h===work || h.startsWith(work+'#'));
      const local=links.map(a=>attr(a,'href')).filter(h=>h.startsWith('#'));
      if (!parents.length || !local.length) throw Error('Unexpected navigation: '+rel);
      return grouped(body,[['上級目錄',parents,true],['本頁內容',local]],rel);
    });
  } else if (rel.startsWith(schools)) {
    block('nav','country-nav','nav',body=>{
      const destinations=(body.match(/<a\b[^>]*>/gi)||[]).map(a=>attr(a,'href')).filter(h=>h.startsWith(schools)&&h!==schools);
      return grouped(body,[['總覽',[schools]],['按國家',destinations]],rel);
    },(start,body)=>body.includes('href="'+schools+'"'));
  } else if (rel==='/zh/volunteer-alliance/austria/') {
    // Only the Austria programme navigation. Leave the alliance shortcuts alone.
    block('nav','country-nav','nav',body=>grouped(body,[
      ['志工項目',['#at-esc','#at-local','#at-nature']],
      ['機構專題',['#austria-un']],
      ['行前準備',['#entry-visa']]
    ],rel),(start,body)=>body.includes('#at-esc'));
  } else if (rel==='/zh/government-scholarships/') {
    block('aside','service-hero-panel','hero',body=>grouped(body,[
      ['按地區',['#region-0','#region-1','#region-2']],
      ['其他資助',['#other-funding']]
    ],rel));
  } else if (rel==='/zh/countries/') {
    block('aside','service-hero-panel','hero',body=>grouped(body,[
      ['目的地',['#destinations']],
      ['申請服務',['/zh/services/university-application-advisory/','/zh/services/phd-application-coaching/','/zh/services/visa-application-support/']]
    ],rel));
    block('div','dest-options','saved',body=>{
      const saved=body.match(/<button\b[^>]*data-kind="saved"[^>]*>[\s\S]*?<\/button>/);
      if (!saved) throw Error('Missing saved filter: '+rel);
      return '<span class="os-kind" role="group" aria-label="按需要篩選">'+body.replace(saved[0],'').trim()+'</span><span class="os-saved" role="group" aria-label="個人工具">'+saved[0]+'</span>';
    });
  } else if (rel==='/zh/countries/iceland/') {
    block('div','country-subnav-grid','courses',body=>{
      const links=body.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi)||[];
      function take(label) {
        const i=links.findIndex(a=>a.includes('<strong>'+label+'</strong>'));
        if (i<0) throw Error('Missing Iceland course: '+label);
        return links.splice(i,1)[0];
      }
      const output=group('英語授課學位',['英文本科','英文碩士'].map(take))
        + group('學科方向',['科技與工程','農業、海洋與環境','藝術、設計與創意'].map(take))
        + group('短期課程',[take('交換與短期學習')]);
      if (links.length || body.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi,'').trim()) throw Error('Unclassified Iceland courses');
      return output;
    });
  }
  if (!sections.size) return html;
  const css=[focus,...[...sections].map(k=>styles[k].trim())].join('\n');
  const style='<style id="otc-special-nav">\n'+css+'\n</style>';
  const old=/<style id="otc-special-nav">[\s\S]*?<\/style>/;
  if (!/<\/head>/i.test(html)) throw Error('No head: '+rel);
  return old.test(html)?html.replace(old,style):html.replace(/<\/head>/i,style+'\n</head>');
}

module.exports=function applySpecials(root) {
  const files=[];
  function add(rel) {
    const entry=path.join(root,rel,'index.html');
    if (!fs.existsSync(entry)) return;
    const before=fs.readFileSync(entry,'utf8');
    const after=adjust(before,rel);
    if (before!==after) {
      if (adjust(after,rel)!==after) throw Error('Navigation is not idempotent: '+rel);
      files.push({entry,after,rel});
    }
  }
  function walk(rel) {
    const dir=path.join(root,rel);
    if (!fs.existsSync(dir)) return;
    add(rel);
    for(const x of fs.readdirSync(dir,{withFileTypes:true})) if (x.isDirectory()) walk(rel+x.name+'/');
  }
  walk('/zh/work-travel-alliance/');
  walk('/zh/public-school-alliance/');
  ['/zh/volunteer-alliance/austria/','/zh/government-scholarships/','/zh/countries/','/zh/countries/iceland/'].forEach(add);
  for (const f of files) fs.writeFileSync(f.entry,f.after);
  return files.map(f=>f.rel);
};
