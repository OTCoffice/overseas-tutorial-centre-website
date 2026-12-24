'use strict';
const fs = require('node:fs');
const path = require('node:path');
const services = require('./custom-services.json');

// Keep the original filtering controls, anchors and data keys. The shared
// masters script treats each direct child of .ms-options as a button.
const masters = {
  'korea-masters-application': {
    '學科規劃': { '學科方向':['行銷碩士','語言文學與東亞文化','國際商貿','傳媒碩士','商管碩士','設計碩士','教育碩士','理工碩士','美容碩士','時尚碩士'], '選科參考':['專業選擇'] },
    '院校比較': { '院校分區':['首爾院校','地方國立'], '選校參考':['選校方法'] }
  },
  'uk-university-application': {
    '院校比較': { '重點院校':['五所名校'], '其他院校按地區':['倫敦其他院校','英格蘭其他院校','蘇格蘭等地'] }
  },
  'korea-arts-management': {
    '學科規劃': { '課程內容':['課程比較'], '畢業出路':['職涯方向'] },
    '院校比較': { '兩校比較':['慶熙中央'], '院校地區':['首爾院校','其他地區'], '院校類型':['藝術院校'] }
  },
  'japan-it': {
    '學科規劃': { '研究規劃':['研究方向'], '畢業出路':['職涯規劃'] },
    '院校比較': { '課程層級':['修士課程'], '授課語言':['英語課程'] }
  },
  'italy-media-masters': {
    '學科規劃': { '碩士方向':['傳媒方向'], '後續升學':['博士規劃'] }
  },
  'affordable-france-public-masters': {
    '學科規劃': { '選科參考':['課程方向'], '修讀方式':['學徒碩士'] }
  },
  'masters-country-planning': {
    '學科規劃': { '選科與認可':['文社跨科','學科認證'], '在學經歷':['交換實習'] }
  }
};
const standaloneHeroes = [
  'france-international-trade-masters', 'german-course', 'germany-dual-goettingen',
  'high-school-to-degree', 'japan-gijinkoku-change', 'mainland-kaoyan',
  'uk-global-talent-support', 'university-application-advisory'
];
const menus = {
  'diploma-to-degree-abroad': ['id="uk-section"', {
    '平價升學':['malaysia','korea','masters'],
    '英國地區':['london','central','north','south','wales'],
    '入學資格':['othm','china','limited'],
    '升學途徑':['scotland','otherDegree','transfer'],
    '授課方式與地點':['online','partner','overseas'],
    '其他升學地區':['au','other'],
    '簽證與工作':['rules']
  }],
  'taiwan-australia-study': ['aria-label="類別"', {
    '申請背景':['高職','學測'], '課程層級':['預科','學士']
  }],
  'chinese-major-masters': ['id="pick-background"', {
    '申請條件':['中文相關','中文能力','相關學科','任何學科','師範對口','不限本科','中文授課背景','漢學背景','學分審核','語言能力'],
    '學科方向':['語文教育','文史方向','區域研究','翻譯方向','中國方向'],
    '課程類型':['授課碩士','研究型'], '課程資料':['研究方向','歷年課表']
  }]
};

// Abort on drift so new controls are never silently dropped on regeneration.
function arrange(name, parts, key, groups, wrap) {
  const entries = new Map(parts.map(item => [key(item),item]));
  if (entries.size !== parts.length) throw new Error(name+' duplicate labels');
  const result = Object.entries(groups).map(([label, keys]) => {
    const content = keys.map(k => {
      if (!entries.has(k)) throw new Error(name+' missing '+k);
      const part = entries.get(k);
      entries.delete(k);
      return part;
    }).join('');
    return wrap(label,content);
  });
  if (entries.size) throw new Error(name+' unclassified '+[...entries.keys()].join(', '));
  return result.join('');
}

function groupMasters(html, name) {
  for (const [category,groups] of Object.entries(masters[name])) {
    const row = new RegExp('<div class="ms-options" data-category="'+category+'"[^>]*>([\\s\\S]*?)</div>');
    html = html.replace(row, (original,content) => {
      const buttons = content.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) || [];
      if (!buttons[0]?.includes('data-group=""')) throw new Error(name+' invalid reset');
      const reset = buttons.shift().replace(/>全部(?:學科|院校)<\/button>/, '>全部項目</button>');
      const makeRow = (label,body) => '<div class="ms-options otc-subrow" data-category="'+category+'" role="group" aria-label="'+category+'・'+label+'" data-otc-title="'+label+'" hidden>'+body+'</div>';
      return makeRow('篩選範圍',reset) + arrange(name,buttons, b => b.replace(/<[^>]+>/g,'').trim(),groups,makeRow);
    });
  }
  return html;
}

function groupSelect(html, name) {
  const [target,groups] = menus[name];
  const select = new RegExp('(<select\\b[^>]*'+target+'[^>]*>)([\\s\\S]*?)</select>');
  html = html.replace(select, (original,start,body) => {
    if (body.includes('<optgroup')) return original;
    const options = body.match(/<option\b[^>]*>[\s\S]*?<\/option>/g) || [];
    const first = options.shift();
    if (!/value="(?:all|)"/.test(first)) throw new Error(name+' invalid first option');
    const grouped = arrange(name,options, o=>o.match(/value="([^"]+)"/)?.[1] || o.replace(/<[^>]+>/g,'').trim(), groups,
      (label,items)=>'<optgroup label="'+label+'">'+items+'</optgroup>');
    const rebuilt = start+first+grouped+'</select>';
    return name==='chinese-major-masters' ? rebuilt.replaceAll('所有背景','背景與課程條件') : rebuilt;
  });
  if (name==='diploma-to-degree-abroad' && !html.includes("section.querySelectorAll('optgroup')")) {
    // Re-evaluate the headings after the existing option-availability pass.
    html = html.replace('section.hidden=available.size<2;', "for(const g of section.querySelectorAll('optgroup'))g.hidden=!g.querySelector('option:not([hidden])');\n   section.hidden=available.size<2;");
  }
  return html;
}

function groupHero(html, name) {
  const groups = services['/zh/services/'+name+'/'].hero;
  const pattern = name==='mainland-kaoyan' ? /(<nav aria-label="考研分類">)([\s\S]*?)<\/nav>/ :
    /(<aside class="(?:service-hero-panel|oah-facts)"[^>]*>)([\s\S]*?)<\/aside>/;
  return html.replace(pattern, (original,start,body) => {
    const links = body.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || [];
    if (name==='high-school-to-degree') {
      const cards = html.match(/<article\b[^>]*class="cd-card[^"]*"[^>]*>/g) || [];
      for (let i=0;i<links.length;i++) {
        const key = links[i].match(/data-hf-sub="([^"]+)"/)[1];
        const count = cards.filter(c=>c.includes('data-subject="'+key+'"')).length;
        if (!count) throw new Error(name+' empty filter '+key);
        links[i] = links[i].replace(/（\d+ 項）/,'（'+count+' 項）');
      }
    }
    const inner = arrange(name,links,a=>a.match(/<(?:strong|span)>([^<]+)/)[1].trim(),groups,
      (label,items)=>'<div class="otc-group" role="group" aria-label="'+label+'"><span class="otc-caption">'+label+'</span><div class="otc-items">'+items+'</div></div>');
    const open = start.includes('class="') ? start.replace(/class="([^"]+)"/,'class="$1 otc-groups otc-special"') : start.replace('<nav ','<nav class="otc-groups otc-special" ');
    return open + inner + (start.startsWith('<nav') ? '</nav>' : '</aside>');
  });
}

function conversion(html) {
  // Keep the card order in sync with the page's index-based country and
  // eligibility arrays. The third Hong Kong course is a Communication MA.
  html = html.replace('data-cd-tab="香港"><span class="hf-label">香港</span><strong class="hf-value">文化與傳理</strong>',
                     'data-cd-tab="文化研究"><span class="hf-label">文化研究</span><strong class="hf-value">文學與跨文化</strong>');
  if (!html.includes('data-tab="香港">香港</button>')) return html;
  const next = html.match(/<div class="cd-sec" data-sec="教育傳播"[^>]*><strong>教育傳播<\/strong><em>6 項<\/em><\/div>/)?.[0];
  if (!next || !html.includes('MA in Communication')) throw new Error('Recheck conversion programmes');
  return html.replace('data-tab="香港">香港</button>', 'data-tab="文化研究">文化研究</button>')
    .replace(next,'')
    .replace(/data-sec="香港"([^>]*)><strong>香港<\/strong><em>3 項/, 'data-sec="文化研究"$1><strong>文化研究</strong><em>2 項')
    .replace(/<article class="cd-card" data-tab="香港" data-sec="香港" id="course-([012])">/g,(tag,i)=>{
      const subject = i==='2'?'教育傳播':'文化研究';
      return (i==='2'?next.replace('6 項','7 項')+'\n':'') + tag.replaceAll('香港',subject);
    });
}

function wireLinks(html,name) {
  if (name==='international-transfer') {
    // The generic hero handler uses replaceState, which emits no hashchange.
    const hook = "window.addEventListener('hashchange',hash);up();hash()";
    if (html.includes('function selectHeroRegion(')) return html;
    return html.replace(hook, `function selectHeroRegion(e){
      const link=e.target.closest('a[href^="#"]');
      if(!link||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      const section=document.getElementById(link.hash.slice(1))?.nextElementSibling;
      if(section?.dataset.tab)sel(section.dataset.tab);
    }
    document.getElementById('hero-facts')?.addEventListener('click',selectHeroRegion,true);
    `+hook);
  }
  if (name==='high-school-to-degree') {
    if (!html.includes("getElementById('em-reset')?.click();var b="))
      html=html.replace("var b=document.querySelector('.em-tabs button", "document.getElementById('em-reset')?.click();var b=document.querySelector('.em-tabs button");
  }
  if (!['germany-dual-goettingen','japan-gijinkoku-change','university-application-advisory'].includes(name) || html.includes('id="otc-special-links"')) return html;
  // Expose a filtered-out destination before the native fragment jump.
  return html.replace('</body>',`<script id="otc-special-links">
document.querySelector('.otc-special')?.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]');
  if(!a||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const t=document.getElementById(a.hash.slice(1));
  const dir=t?.closest('.cd');
  if(!dir)return;
  if(t.dataset.subject){
    dir.querySelector('#em-reset')?.click();
    [...dir.querySelectorAll('.em-tabs button')].find(b=>b.dataset.subject===t.dataset.subject)?.click();
  }else{
    for(const field of dir.querySelectorAll('.cd-search,.gd-status'))field.value='';
    [...dir.querySelectorAll('.cd-tab')].find(b=>b.dataset.tab===(t.dataset.tab||'all'))?.click();
  }
},true);
</script></body>`);
}

module.exports = (root) => {
  const pages = new Set([...standaloneHeroes, ...Object.keys(masters), ...Object.keys(menus),'international-transfer','chinese-major-conversion']);
  const changed = [];
  for (const name of pages) {
    const file = path.join(root,'zh','services',name,'index.html');
    if (!fs.existsSync(file)) continue;
    const before = fs.readFileSync(file,'utf8');
    let html = before;
    if (standaloneHeroes.includes(name)) html=groupHero(html,name);
    if (masters[name]) html=groupMasters(html,name);
    if (menus[name]) html=groupSelect(html,name);
    if (name==='chinese-major-conversion') html=conversion(html);
    html=wireLinks(html,name);
    if (html!==before) {
      fs.writeFileSync(file,html);
      changed.push('/zh/services/'+name+'/');
    }
  }
  return changed;
};
