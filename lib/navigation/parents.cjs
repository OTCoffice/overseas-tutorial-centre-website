'use strict';
const fs = require('node:fs');
const path = require('node:path');
const owners = require('./parent-map.json');
const missing = require('./parent-downlinks.json');
const srv = '/zh/services/', cats = srv + 'categories/', subjects = '/zh/subject-planning/';
const review = '/zh/insights/', schools = '/zh/private-school-alliance/';
const anchor = /<a\b[^>]*>[\s\S]*?<\/a>/gi;
const href = /\bhref\s*=\s*(["'])([^"']*)\1/i;
const article = /<article\b[^>]*>[\s\S]*?<\/article>/gi;
const card = /<article\b[^>]*\bclass="cd-card(?: [^"]*)?"[^>]*>[\s\S]*?<\/article>/gi;
const bare = url => url.split('#')[0];
const slug = url => bare(url).split('/').at(-2);
const text = value => value.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const attr = value => value.replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const has = (src, target) => src.includes('href="'+target+'"') || src.includes("href='"+target+"'");
const replaceInner = (a, label) => a.replace(/>[\s\S]*?<\/a>/i,'>'+label+'</a>');
const mainParent = /(?:^|\s)(?:page-parent-link|btn-back|oah-back|obb-back|hero-back|hero-parent|parent-link)(?:\s|$)/;
const compactLabels = {
  '/zh/language-school-alliance/canada/all/':'加拿大語校目錄',
  '/zh/summer-school-alliance/uk/':'英國寒暑校', '/zh/private-school-alliance/australia/':'澳洲私校',
  '/zh/school-entrance-exams/':'國際中小學入學考試', '/zh/exam-prep/':'美國私校考試輔導',
  '/zh/countries/belgium/':'比利時留學', '/zh/services/japan-sgu-planning/':'日本英授課程',
  '/zh/insights/study/':'留學升學', '/zh/insights/settlement/':'移居安家'
};
// A few older pages have an ordinary breadcrumb rather than the shared hero.
// Upgrade that link in place. Do not insert a second breadcrumb or alter the header.
const crumbs = {
  '/zh/exam-prep/':['← 課程與學習','← 國際中小學入學考試'],
  '/zh/exam-prep/isee/':['美國私校考試輔導'], '/zh/exam-prep/ssat/':['美國私校考試輔導'],
  '/zh/school-entrance-exams/':['課程與學習','留學規劃'],
  '/zh/immigration-info/planner/':['返回移民資訊'],
  '/zh/services/chsi-document-follow-up/':['服務總覽','學信報告'],
  '/zh/services/global-migration-route-library/':['← 返回 OTC 服務總覽','← 返回移民資訊'],
  '/zh/subject-planning/chinese-medicine-hong-kong/':['學科選擇','學科規劃']
};
function patchParent(source, page, target, label) {
  let n=0, crumb=crumbs[page];
  const update = (a, up=false) => {
    const caption=text(a), classes=a.match(/\bclass="([^"]*)"/i)?.[1] || '';
    if (crumb && caption===crumb[0] && !classes && !n) {
      a=replaceInner(a.replace('<a ','<a class="page-parent-link" '),crumb[1]||caption);
    } else if (!up && !mainParent.test(classes) && !/返回上級|返回上层|返回上層|上一層[：:]|^Back to parent/.test(caption)) return a;
    if (!href.test(a)) return a;
    n++;
    a=a.replace(href,'href="'+target+'"')
       .replace(/\btitle="[^"]*"/,'title="返回上級：'+attr(label)+'"');
    if (up) return replaceInner(a,attr(label));
    if (/^返回(?:中文首頁|服務導覽|留學與服務|服務總覽)$/.test(caption)) return replaceInner(a,'返回上級頁面');
    if (caption==='Back to home') return replaceInner(a,'Back to parent page');
    return a;
  };
  const result=source.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<span class="obb-up">[\s\S]*?<\/span>|<a\b[^>]*>[\s\S]*?<\/a>/gi, block=>{
    if (block.startsWith('<script')) return block;
    if (block.startsWith('<span')) return block.replace(anchor,a=>update(a,true));
    return update(block);
  });
  if (!n) throw Error('No parent on '+page);
  return result;
}
const additions = {
  'japan-care-study':['職業培訓','日本','日本介護','介護福祉士課程、修學貸款和實習機構支援。'],
  'affordable-study-abroad':['平價留學','多國','平價留學','比較大學學費、獎學金、帶薪培訓和簽證資金要求。'],
  'chinese-major-abroad':['人文社科','人文','中文系出路','比較海外中文教學、漢學研究、語言翻譯及跨科碩士的申請方向。','hum',['教中文','碩士選科']],
  'special-education-masters':['人文社科','教育','特殊教育碩士','比較融合教育、自閉症及讀寫障礙方向，了解跨科申請條件。','hum',['融合教育','跨科申請']],
  'uk-pharmacy-mpharm':['醫學健康','藥學','英國藥學','比較英國 MPharm 課程、入學要求、選校及面試安排。','med',['MPharm','英國']],
  'english-foundation-pathway':['languages','語言考試','英語基礎','按英語程度選擇學習內容和練習。','languages'],
  'healthbridge':['institutional-support','機構合作','海醫匯','醫療及照護機構合作、健康教育與雙語內容製作。'],
  'custom-lesson-plans-teaching-materials':['editorial','出版研究','教材訂製','為學校和教師訂製教案、教材與課堂練習。'],
  'uk-company-registration-business-bank-account':['business','跨境商務','英國公司','公司註冊、身分核驗及商業銀行開戶文件。'],
  'tuition-deposit-refund':['application-documents','申請文件','學費押金退款','準備大學退款申請、補交文件及跟進進度。'],
  'volunteer-alliance':['study-exchange','短期交流','志工聯盟','按目的地查找志工項目、主辦機構與申請資料。']
};
function cardsFor(src, page) {
  if (page===cats+'visa/') src=src.replace(card,c=>/href="\/zh\/services\/chinese-major-(?:abroad|masters|conversion)\/"/.test(c)?'':c);
  for (const u of missing[page]||[]) {
    if (has(src,u)) continue;
    const [tab,region,title,desc,sec,chips] = additions[slug(u)];
    const marker='data-tab="'+tab+'"';
    const found=[...src.matchAll(card)].filter(m=>m[0].includes(marker) && (!sec || m[0].includes('data-sec="'+sec+'"'))).at(-1);
    if (!found) throw Error('Missing card group '+page+' '+tab);
    const at=found.index+found[0].length;
    const html='<article class="cd-card" '+marker+(sec?' data-sec="'+sec+'"':'')+'>\n'+
      '<div class="cd-top"><span class="cd-region">'+region+'</span></div>\n<h3>'+title+'</h3>\n'+
      (chips?'<div class="cd-chips">'+chips.map(t=>'<span>'+t+'</span>').join('')+'</div>\n':'')+
      '<div class="cd-desc">'+desc+'</div>\n<div class="cd-btns"><a class="cd-p" href="'+u+'">'+
      (page===subjects?'查看專頁':'查看詳情 →')+'</a></div>\n</article>';
    src=src.slice(0,at)+'\n'+html+src.slice(at);
  }
  const cards=src.match(card)||[];
  src=src.replace(/(<span class="cd-count">)\d+/,(_,before)=>before+cards.length);
  return src.replace(/<div class="cd-sec"[^>]*>[\s\S]*?<\/div>|<a href="#[^"]+"><strong class="hf-value">[^<]*<span class="hf-count">[^<]*<\/span>/g, s=>{
    const sec=s.match(/(?:data-sec="|href="#(?:sec-)?)([a-z-]+)"/)?.[1];
    const count=sec && cards.filter(c=>c.includes('data-sec="'+sec+'"')).length;
    return count?s.replace(/\d+ 項/g,count+' 項'):s;
  });
}
function categoryCounts(src, read) {
  const count=(category,tab=null)=>(read(cats+category+'/').match(card)||[]).filter(c=>!tab||c.includes('data-tab="'+tab+'"')).length;
  const business=count('publishing','business')+count('publishing','digital');
  const total={study:count('study'),visa:count('visa'),living:count('living'),professional:count('publishing')-business,business,partners:count('partners')};
  return src.replace(anchor, a=>{
    const target=a.match(href)?.[2] || '';
    if (!a.includes('class="hf-count"') || !target.startsWith('#') || !total[target.slice(1)]) return a;
    return a.replace(/\d+ 項/g,total[target.slice(1)]+' 項');
  });
}
function schoolIndex(src, page) {
  const korea=page==='/zh/countries/south-korea/', canada=page===schools+'canada/';
  const tag=korea?/<details class="ks-school[^"]*"[^>]*>[\s\S]*?<\/details>/g:article;
  const labels=korea?/<small>([^<]+)<\/small>/:canada?/<h3>([^<]+)<\/h3>/:/<p class="cdm-en">([^<]+)<\/p>/;
  return src.replace(tag, item=>{
    const name=item.match(labels)?.[1];
    if (!name) return item;
    const key=name.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const url=missing[page].find(t=>slug(t)===key);
    if (!url || has(item,url)) return item;
    const start='<a href="'+url+'">';
    if (korea) return item.replace(/<\/div>\s*<\/details>$/,start+'院校及申請資料 →</a></div></details>');
    if (canada) return item.replace(/<\/p>\s*<\/article>$/,' · '+start+'院校介紹 →</a></p></article>');
    return item.replace(/(<h3 class="cdm-zh">)([^<]+)<\/h3>/,'$1'+start+'$2</a></h3>');
  });
}
// Some stories were linked only in a notice above their department's article list.
// Put them into the list as well. Dates are the original article dates where shown.
const stories = {
  study:[
    ['hong-kong-minor-homestay-guardian-guide','2026-10-14','香港 · 住宿及監護'],
    ['us-summer-work-travel-final-year-eligibility-check-2026','2026-09-27','美國 · 暑期工作'],
    ['australia-transfer-release-guide','2026-09-15','澳洲 · 轉校'],
    ['university-of-windsor-msml-sport-management-internship-2026','2026-08-17','加拿大 · 體育管理'],
    ['greece-study-information','專題','希臘 · 升學']
  ],
  settlement:[
    ['career-contract-signing-checklist','2026-09-16','就業 · 合約'],
    ['politics-of-visa-refusal-opt-reentry-anonymous-case','2026-09-14','美國 · OPT 入境'],
    ['opt-sponsorship-job-application','專題','美國 · OPT 求職']
  ],
  licensing:[]
};
function journal(src, category, label) {
  const lists=/<div class="zh-review-column-list">([\s\S]*?)<\/div>/g;
  const seen=new Set();
  let index=0, sequence=0;
  const n=[...src.matchAll(lists)].length;
  if (!n) throw Error('No review index in '+category);
  src=src.replace(lists,(block,content)=>{
    const entries=[];
    for (const a of content.match(anchor)||[]) {
      const url=a.match(href)?.[2];
      if (!url || seen.has(url)) continue;
      entries.push(a); seen.add(url);
    }
    if (++index===n) {
      for (const [suffix,date,topic] of stories[category]) {
        const url=review+suffix+'/';
        if (seen.has(url)) continue;
        const row='<a href="'+url+'"><b>00</b><span>'+date+'</span><strong>'+attr(label(url))+'</strong><em>'+topic+'</em></a>';
        const i=date==='專題'?-1:entries.findIndex(a=>(a.match(/<span>(\d{4}-\d\d-\d\d)<\/span>/)?.[1]||'')<date);
        if (i<0) entries.push(row); else entries.splice(i,0,row);
        seen.add(url);
      }
    }
    const html=entries.map(a=>a.replace(/<b>\d+<\/b>/,()=>'<b>'+String(++sequence).padStart(2,'0')+'</b>')).join('\n');
    return '<div class="zh-review-column-list">'+html+'</div>';
  });
  const count=seen.size;
  return {count,src:src.replace(/版面完整文章清單，共 \d+ 篇/, '版面完整文章清單，共 '+count+' 篇')};
}
const childLabels = {
  'about':'關於海外督導', 'otc-credentials':'機構資歷', 'study-in-belgium':'比利時升學指南',
  'the-dewey-schools':'The Dewey Schools', 'concord-college':'Concord College',
  'st-clares-oxford':'St Clare’s Oxford', 'tasis-england':'TASIS England',
  'uk':'英國私校選校案例', 'bilingual-study-support-market-report':'雙語教輔市場調查',
  'btec-level-3-business-assignment-writing-toolkit':'BTEC Level 3 商科作業寫作工具箱',
  'ai-intake':'AI 初步問訊台','application-service-standards':'申請服務標準',
  'academic-appeals':'學術申訴系統','chsi-document-follow-up':'學信網文件催辦',
  'uk-admissions-rules':'英國各科錄取條件','course-selection-alliance':'選課聯盟',
  'courses':'社工課程總覽','pgl-2027-camps':'PGL 英國英語營地',
  'usa-summer-work-travel':'暑期工作申請與海外支援','japan-working-holiday':'打工度假申請'
};
const groups = {
  'about':'機構資料','belgium':'升學資料','uk':'院校介紹','vietnam':'院校介紹',
  'united-kingdom':'選校參考','publishing':'雙語教輔','services':'服務諮詢與標準',
  'academic-appeal-support':'申訴工具','chsi-report-guide':'文件跟進',
  'uk-university-application':'入學要求','study-planning':'選課規劃',
  'us-swt-work-travel-support':'申請服務','japan':'申請服務'
};
const relatedStyle='<style id="otc-related-index-style">.otc-related-index{box-sizing:border-box;display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 18px;max-width:1100px;margin:20px auto;padding:14px 18px;border-top:1px solid #c9d7df;font-size:14px;line-height:1.65;text-align:left}.otc-related-index strong{color:#193e56}.otc-related-index a{display:inline-block;text-decoration:underline;text-underline-offset:3px;color:#095d72;overflow-wrap:anywhere}</style>';
function addInline(src,page,targets) {
  const extra=targets.filter(url=>!has(src,url));
  if (!extra.length) return src;
  if (page==='/') return src.replace(/(<div class="footer-col footer-about">\s*<strong>[^<]*<\/strong>)/,'$1\n            <p><a href="/zh/about/">關於海外督導</a></p>');
  const links=extra.map(url=>{
    const name=slug(url);
    const label=name.endsWith('-europe')?'私校分區概況':childLabels[name];
    if (!label) throw Error('Unlabelled index entry '+url);
    return '<a href="'+url+'">'+label+'</a>';
  }).join('');
  if (page===subjects+'social-work/hong-kong/') return src.replace('<nav aria-label="延伸資料">','<nav aria-label="延伸資料">'+links);
  const group=page==='/zh/summer-school-alliance/uk/'?'英語營地':groups[slug(page)] || '地區資料';
  const nav='<nav class="otc-related-index" aria-label="'+group+'"><strong>'+group+'</strong>'+links+'</nav>';
  if (!src.includes('id="otc-related-index-style"')) src=src.replace('</head>',relatedStyle+'</head>');
  const at=src.lastIndexOf('</main>');
  if (at<0) throw Error('Missing main '+page);
  return src.slice(0,at)+nav+'\n'+src.slice(at);
}
module.exports = function updateParents(root) {
  const original=new Map(),pending=new Map();
  const file=u=>path.join(root,bare(u).slice(1),'index.html');
  const read=u=>{
    u=bare(u);
    if (pending.has(u)) return pending.get(u);
    if (!original.has(u)) original.set(u,fs.readFileSync(file(u),'utf8'));
    return original.get(u);
  };
  const label=u=>{
    const title=compactLabels[bare(u)] || text(read(u).match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
    if (!title) throw Error('Missing heading '+u);
    return title;
  };
  for (const [page,parent] of Object.entries(owners)) pending.set(page,patchParent(read(page),page,parent,label(parent)));
  for (const page of [subjects,srv+'runxue/',...['study','visa','learning','partners','publishing'].map(k=>cats+k+'/')]) {
    pending.set(page,cardsFor(read(page),page));
  }
  pending.set(srv,categoryCounts(read(srv),read));
  const counts={};
  for (const key of Object.keys(stories)) {
    const page=review+key+'/';
    const {src,count}=journal(read(page),key,label);
    pending.set(page,src); counts[page]=count;
  }
  pending.set(review,read(review).replace(article, a=>{
    const page=a.match(/class="zh-review-department-open" href="([^"]+)"/)?.[1];
    return counts[page]?a.replace(/\d+ 篇/g,counts[page]+' 篇'):a;
  }));
  for (const [page,targets] of Object.entries(missing)) {
    let src=read(page);
    if (['/zh/countries/south-korea/',schools+'canada/','/zh/universities/australia/'].includes(page)) src=schoolIndex(src,page);
    else if (page!==subjects && !page.startsWith(cats) && !page.startsWith(review)) src=addInline(src,page,targets);
    for (const child of targets) {
      if (!has(src,child)) throw Error('Missing child link '+page+' to '+child);
      if (!fs.existsSync(file(child))) throw Error('Child does not exist '+child);
    }
    pending.set(page,src);
  }
  const changed=[];
  for (const [url,html] of pending) {
    if (html===original.get(url)) continue;
    fs.writeFileSync(file(url),html); changed.push(url);
  }
  return changed;
};
if (require.main===module) {
  if (!process.argv[2]) throw Error('Pass the static site root');
  console.log('Parent navigation pages changed',module.exports(process.argv[2]).length);
}
