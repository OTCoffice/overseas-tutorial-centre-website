// One parent for the breadcrumb and both return links, even for legacy flat URLs.
const {parents,countries,careers,learning,jobs,careerRows}=require('./career-navigation.cjs');
const labels={'/zh/services/':'服務總台',[learning]:'課程教學',[careers]:'求職與實習',[jobs]:'海外求職'};
for(const [id,title] of careerRows) labels[careers+'#'+id]=title;
const countryLinks={};
for (const country of countries) {
  for (const [,url] of country.links) {
    if (url.includes('#')) continue;
    (countryLinks[url]??=new Set()).add(country);
  }
}
const au='/zh/australia-job-search-coaching/';
const extra={'/zh/services/australia-study/':au,'/zh/immigration-alliance/australia/':au,'/zh/services/australia-working-holiday/':au};
const routes=[...new Set([...Object.keys(parents),...Object.keys(countryLinks),...Object.keys(extra)])];
const link=(url,label)=>`<a href="${url}">${label}</a>`;
function navigation(route,title){
  const owner=parents[route],trail=[];
  if(owner){
    const path=owner.split('#')[0];
    if(path===jobs||owner.startsWith(careers+'#')) trail.push(link(careers,labels[careers]));
    if(owner!=='/zh/services/') trail.push(link(owner,labels[owner]));
    trail.unshift(link('/zh/services/',labels['/zh/services/']));
    trail.push(`<span aria-current="page">${title}</span>`);
  }
  const local=[...(countryLinks[route]||[])].map(c=>link(jobs+'#'+c.id,c.name+'求職與實習'));
  if(extra[route]) local.unshift(link(extra[route],'澳洲求職 →'));
  const related=local.length?`<span class="otc-location">${local.join(' · ')}</span>`:'';
  return `<nav class="otc-career-nav" aria-label="${owner?'麵包屑':'相關求職資訊'}">${trail.join(' / ')}${related}</nav>`;
}
function apply(html,route) {
  const owner=parents[route];
  if(!owner && !countryLinks[route] && !extra[route]) return html;
  const title=(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'').replace(/<[^>]+>/g,'').trim();
  const nav=navigation(route,title);
  const old=/<nav class="otc-career-nav"[^>]*>[\s\S]*?<\/nav>/;
  const crumb=/<nav aria-label="麵包屑"[^>]*>[\s\S]*?<\/nav>/;
  if(old.test(html)) html=html.replace(old,()=>nav);
  else if(owner && crumb.test(html)) html=html.replace(crumb,()=>nav);
  else if(route==='/zh/immigration-alliance/australia/') html=html.replace('<section class="cd band"',nav+'<section class="cd band"');
  else if(route==='/zh/services/mainland-kaoyan/') html=html.replace(/(<main id="ky"><section class="page-hero [\s\S]*?<\/section>)/,'$1'+nav);
  else if(/<main\b/.test(html)) html=html.replace(/<main\b[^>]*>/,m=>m+nav);
  else html=html.replace(/(<section class="(?:page-hero |otc-auto-hero)[\s\S]*?<\/section>)/,'$1'+nav);
  if(!html.includes('class="otc-career-nav"')) return html;
  if(!html.includes('/assets/career-links.css')) html=html.replace('</head>','<link rel="stylesheet" href="/assets/career-links.css?v=20261220"></head>');
  if(owner) {
    const backTitle='返回上級：'+labels[owner];
    html=html.replace(/<a\b[^>]*>(?:←\s*)?返回(?:上級(?:頁面)?|上頁|中文首頁|課程教學|服務總覽)<\/a>/g,tag=>{
      if(!/page-parent-link|btn-back|oah-back|obb-back|btn-secondary/.test(tag)) return tag;
      if(tag.includes('page-parent-link')) return `<a class="page-parent-link" href="${owner}">返回${labels[owner]}</a>`;
      return tag.replace(/ href="[^"]+"/,' href="'+owner+'"').replace(/ title="[^"]*"/,'').replace(' data-otc-back','')
        .replace(/>[^<]*<\/a>$/, ' title="'+backTitle+'">← 返回上級</a>');
    });
    html=html.replace(/<a class="page-parent-link"[^>]*>[^<]*<\/a>/g,`<a class="page-parent-link" href="${owner}">返回${labels[owner]}</a>`)
      .replace(/(<span class="obb-up">上一層：)<a [^>]+>[^<]*<\/a>/g,'$1'+link(owner,labels[owner]));
  }
  // Some of the older standalone renderers still put the share bar above the hero.
  const bar=html.match(/<div class="page-utility-bar" data-page-share>[\s\S]*?data-page-copy-link=[\s\S]*?<\/button>\s*<\/div>\s*<\/div>\s*<\/div>/);
  if(bar && bar.index<html.indexOf('class="otc-career-nav"') && html.includes('<footer class="site-footer"')){
    html=html.replace(bar[0],'').replace('<footer class="site-footer"',()=>bar[0]+'\n<footer class="site-footer"');
  }
  return html.replace(/^[ \t]+$/gm,'');
}
module.exports={apply,routes,labels};
