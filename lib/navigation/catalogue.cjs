'use strict';
// Reorganize the original public directory only. The manifest classifies links,
// never creates them. A new source row needs an explicit group before release.
const fs = require('node:fs');
const path = require('node:path');
const topics = require('./catalogue-map.json');
const legacy = { learning:'topic-0', tools:'topic-1', publishing:'topic-2', institutions:'topic-3' };
const deep = {
  '/zh/nursing/':'nursing',
  '/zh/services/chinese-major-abroad/':'chinese-major',
  '/zh/services/art-masters-uk-hk/':'art-masters',
  '/zh/subject-planning/social-work/':'social-work',
  '/zh/public-school-alliance/':'public-schools',
  '/zh/work-travel-alliance/':'working-holiday-alliance'
};
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const styles = `
#otc-catalogue{--c-ink:#192c44;--c-gold:#ae863a;--c-rule:#ded8cb;color:var(--c-ink);padding-top:18px}
#otc-catalogue [hidden]{display:none!important}
#otc-catalogue :is(section,details,h2),#otc-catalogue{scroll-margin-top:112px}
#otc-catalogue .dc-tools{display:flex;align-items:center;flex-wrap:wrap;gap:7px 12px;margin:0 0 12px}
#otc-catalogue .dc-tools label{font-weight:600}
#otc-catalogue .dc-tools input{box-sizing:border-box;max-width:100%;width:220px;height:30px;padding:4px 8px;border:1px solid #a59b89;border-radius:4px;background:#fff;font-size:12px}
#otc-catalogue .dc-tools input:focus{font-size:16px}
#otc-catalogue output{font-size:12px;color:#51627a;font-variant-numeric:tabular-nums}
#otc-catalogue button{border:1px solid #bdb6a8;background:#fff;color:var(--c-ink);border-radius:4px;font-size:12px;cursor:pointer;min-height:30px;padding:4px 10px}
#otc-catalogue .directory-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
#otc-catalogue .directory-nav a{display:flex;align-items:center;justify-content:space-between;gap:4px;color:#20354d;background:#f4f0e7;text-decoration:none;border:1px solid #ded7c8;border-left:3px solid #b49251;border-radius:5px;line-height:1.5;padding:9px 10px;font-size:13px;overflow-wrap:anywhere}
#otc-catalogue .directory-nav a:nth-child(4n+2){border-left-color:#57769c;background:#eff3f8}
#otc-catalogue .directory-nav a:nth-child(4n+3){border-left-color:#478376;background:#edf5f0}
#otc-catalogue .directory-nav a:nth-child(4n){border-left-color:#b36a4d;background:#faf1eb}
#otc-catalogue .dc-total{font-size:12px;font-weight:400;color:#5f6b7b;font-variant-numeric:tabular-nums;white-space:nowrap}
#otc-catalogue .dc-note{font-size:12px;line-height:1.6;color:#5f6a76;margin:10px 0 16px}
#otc-catalogue .dc-head{display:flex;align-items:baseline;gap:10px;margin:22px 0 9px}
html:root body #otc-catalogue .dc-head h2{font-size:16px!important;font-weight:700!important;margin:0!important;line-height:1.45;color:var(--c-ink)}
#otc-catalogue .dc-head a{margin-left:auto;color:#485975;font-size:12px;text-decoration:none;white-space:nowrap}
#otc-catalogue .dc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 10px;align-items:start}
#otc-catalogue .dc-group{background:#fff;border:1px solid var(--c-rule);border-radius:5px;min-width:0;margin:0;padding:0}
#otc-catalogue .dc-group[open]{grid-column:1/-1}
#otc-catalogue .dc-group summary{cursor:pointer;display:flex;align-items:center;gap:8px;color:var(--c-ink);font-size:13px;font-weight:500;line-height:1.5;padding:8px 11px;list-style:none}
#otc-catalogue .dc-group summary::-webkit-details-marker{display:none}
#otc-catalogue .dc-group summary .dc-total{margin-left:auto}
#otc-catalogue .dc-group summary:after{content:"+";font-size:15px;line-height:1;color:#73592d}
#otc-catalogue .dc-group[open]>summary{background:#f4f2eb;font-weight:700}
#otc-catalogue .dc-group[open]>summary:after{content:"−"}
#otc-catalogue .directory-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 16px;list-style:none;margin:0;padding:0 12px 5px}
#otc-catalogue .directory-list li{display:block;min-width:0;padding:8px 0;border:0;border-top:1px solid #ebe6dc;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
#otc-catalogue .directory-list a{color:#1b466c;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#b1c2d1}
#otc-catalogue .directory-list small{display:block;font-size:12px;color:#596a71;margin-top:3px}
#otc-catalogue :is(a,summary,button):hover{text-decoration:underline;text-underline-offset:3px}
#otc-catalogue :is(input,button,a,summary):focus-visible{outline:2px solid #966b27;outline-offset:2px}
#otc-catalogue .dc-empty{padding:14px;background:#f3f5f9}
@media(max-width:880px){#otc-catalogue :is(.dc-grid,.directory-list){grid-template-columns:repeat(2,minmax(0,1fr))}#otc-catalogue .directory-nav{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:630px){
 #otc-catalogue{padding:12px;max-width:100%;box-sizing:border-box}
 #otc-catalogue .directory-nav{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
 #otc-catalogue :is(.directory-nav a,.dc-group summary){padding:7px;font-size:12px}
 #otc-catalogue .dc-tools{gap:6px}
 #otc-catalogue .dc-tools label{width:100%;font-size:13px}
 #otc-catalogue .dc-tools input{max-width:calc(100% - 64px)}
 #otc-catalogue .dc-tools output{flex-basis:100%}
 #otc-catalogue .dc-grid{gap:5px}
 #otc-catalogue .directory-list{grid-template-columns:minmax(0,1fr)}
 #otc-catalogue .dc-group summary{gap:4px;min-height:24px}
 #otc-catalogue .dc-head{margin-top:16px}
}
@media(max-width:355px){#otc-catalogue .dc-grid{grid-template-columns:minmax(0,1fr)}}
`;
function searchCatalogue() {
  const el=document.getElementById('otc-catalogue');
  if (!el) return;
  const search=el.querySelector('#directory-filter'), total=el.querySelector('output');
  const conv=new Map(Array.from('亞來個倫備傳價內冊別則創劃劇劍動務區協吳問單國圓團執報場奧學實審寫專尋對導屆島師庫後徵愛慶應掛採換擔據擬攝數斷於時書會東條業構樂標樣橋機檔檢檻櫃櫥歐歷測準溫漢潔灣營爾獅獎獸環產畢畫療發監盧碩碼礎積競節範築簡簽籌約紅納紐純級紹組統經綜維網緊線編練總織繪續羅義習聯聲職脫腦臘臨臺與舖華萊薦薩藍藝藥蘇蘭號術製規視覺覽觀訂計訊訓記訪設訴診評詞詢試誌認語課調請諮證議護讀讓貝財買費貿資質購賽較輔輯轉辦農連進遊運達選醫銜銷錄長門開間閻關陳陽階際隱雙電韋韓項預頓領題顧飲養馬駐驛體魯麥齡',(c,i)=>[c,'亚来个伦备传价内册别则创划剧剑动务区协吴问单国圆团执报场奥学实审写专寻对导届岛师库后征爱庆应挂采换担据拟摄数断于时书会东条业构乐标样桥机档检槛柜橱欧历测准温汉洁湾营尔狮奖兽环产毕画疗发监卢硕码础积竞节范筑简签筹约红纳纽纯级绍组统经综维网紧线编练总织绘续罗义习联声职脱脑腊临台与铺华莱荐萨蓝艺药苏兰号术制规视觉览观订计讯训记访设诉诊评词询试志认语课调请谘证议护读让贝财买费贸资质购赛较辅辑转办农连进游运达选医衔销录长门开间阎关陈阳阶际隐双电韦韩项预顿领题顾饮养马驻驿体鲁麦龄'[i]]));
  const key=text=>Array.from(text.normalize('NFKC').toLowerCase(),ch=>conv.get(ch)||ch).join('')
    .replace(/[\s|·、・,，/-]+/g,'').replace(/纽西兰/g,'新西兰').replace(/澳大利亚/g,'澳洲')
    .replace(/意大利/g,'义大利').replace(/谘询/g,'咨询');
  const sections=Array.from(el.querySelectorAll('.dc-topic'),section=>{
    const head=section.querySelector('h2').textContent;
    const nav=el.querySelector('.directory-nav a[href="#'+section.id+'"]');
    const groups=Array.from(section.querySelectorAll('details'),group=>{
      const title=group.querySelector('summary span').textContent;
      const rows=Array.from(group.querySelectorAll('[data-directory-row]'),row=>{
        const link=row.querySelector('a');
        const url=(row.querySelector('[data-original-page]')||link).getAttribute('href');
        return {row, text:key([head,title,link.textContent,group.id==='chinese-major'?'汉语言文学':'',url].join(' '))};
      });
      return {group,rows,badge:group.querySelector('.dc-total')};
    });
    return {section,nav,groups,badge:section.querySelector('.dc-head .dc-total')};
  });
  function filter(){
    const words=search.value.trim().split(/\s+/).map(key).filter(Boolean);
    let found=0;
    for(const {section,nav,groups,badge} of sections){
      let count=0;
      for(const {group,rows,badge:groupBadge} of groups){
        let n=0;
        for(const {row,text} of rows){
          row.hidden=!words.every(word=>text.includes(word));
          if(!row.hidden)n++;
        }
        group.hidden=!n;
        group.open=!!words.length&&n>0;
        groupBadge.textContent=n;
        count+=n;
      }
      section.hidden=nav.hidden=!count;
      badge.textContent=count+' 項';
      nav.querySelector('.dc-total').textContent=count;
      found+=count;
    }
    total.textContent=(words.length?'找到 ':'共 ')+found+' 項';
    el.querySelector('.dc-empty').hidden=found!==0;
  }
  search.addEventListener('input',filter);
  el.querySelector('[data-clear-index]').addEventListener('click',()=>{search.value='';filter();search.focus();});
  function reveal(){
    const node=document.getElementById(location.hash.slice(1));
    if(!node||!el.contains(node))return;
    if(node.closest('[hidden]')){search.value='';filter();}
    if(node.matches('details')){node.open=true;node.scrollIntoView({block:'start'});}
  }
  if(search.value)filter();
  window.addEventListener('hashchange',reveal);
  reveal();
}

function update(source) {
  const main=source.match(/<main class="consolidated-page"[^>]*>([\s\S]*?)<\/main>/);
  if(!main)throw Error('Missing site directory main');
  const records=new Map();
  for(const match of main[1].matchAll(/<li\b[^>]*\bdata-directory-row\b[^>]*>[\s\S]*?<\/li>/g)){
    const item=match[0];
    const url=Array.from(item.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),m=>m[1]).at(-1);
    if(!url || records.has(url))throw Error('Duplicate site directory entry: '+url);
    const text=item.replace('中文內容／學習工具','中文內容')
      .replace(/(<a href="\/zh\/nursing\/[^"]+\/">)(新加坡|紐西蘭|加拿大|愛爾蘭)<\/a>/,'$1$2護理</a>');
    records.set(url,text);
  }
  // Original page had a standalone section for Greece outside the searchable list.
  const greece=main[1].match(/<section class="band"><h2>(<a href="\/zh\/countries\/greece\/">[^<]*<\/a>)<\/h2><p>([^<]*)<\/p><\/section>/);
  if(greece)records.set('/zh/countries/greece/','<li data-directory-row>'+greece[1]+'<small>'+greece[2]+'</small></li>');
  const n=records.size;
  const nav=[],sections=[];
  for(const {id,label,groups} of topics){
    const blocks=[];
    let count=0;
    for(const [title,urls] of groups){
      const rows=[];
      for(const url of urls){
        if(!records.has(url))continue; // never publish a destination absent from the source
        rows.push(records.get(url));
        records.delete(url);
      }
      if(!rows.length)continue;
      count+=rows.length;
      const anchor=deep[urls[0]];
      blocks.push('<details class="dc-group"'+(anchor?' id="'+anchor+'"':'')+'><summary><span>'+esc(title)+'</span><span class="dc-total">'+rows.length+'</span></summary><ul class="directory-list">'+rows.join('')+'</ul></details>');
    }
    if(!count)continue;
    nav.push('<a href="#'+id+'"><span>'+esc(label)+'</span><span class="dc-total">'+count+'</span></a>');
    sections.push('<section class="dc-topic" id="'+id+'"><div class="dc-head"><h2'+(legacy[id]?' id="'+legacy[id]+'"':'')+'>'+esc(label)+'</h2><span class="dc-total">'+count+' 項</span><a href="#otc-catalogue">回到目錄 ↑</a></div><div class="dc-grid">'+blocks.join('')+'</div></section>');
  }
  if(records.size)throw Error('Classify new rows in catalogue-map.json: '+[...records.keys()].join(' '));
  if(!n)throw Error('Refusing to replace an empty directory');
  const next='<main class="consolidated-page" id="otc-catalogue">'
    +'<div class="dc-tools"><label for="directory-filter">搜尋目錄</label><input type="search" id="directory-filter" placeholder="例如：香港 護理、中文出路" autocomplete="off"><button type="button" data-clear-index>清除</button><output for="directory-filter" aria-live="polite">共 '+n+' 項</output></div>'
    +'<nav class="directory-nav" aria-label="按主題瀏覽">'+nav.join('')+'</nav>'
    +'<p class="dc-note">選擇主題後，展開小組查看專頁。搜尋支援繁簡中文，多個關鍵字之間請留空格。標有「中文自動翻譯」的項目也可直接查看原頁。</p>'
    +'<p class="dc-empty" hidden>沒有符合的項目。請換個關鍵字，或清除搜尋後按主題瀏覽。</p>'
    +sections.join('')+'<script>('+searchCatalogue.toString()+')();</script></main>';
  const css='<style id="otc-catalogue-style">'+styles+'</style>';
  const old=/<style id="otc-catalogue-style">[\s\S]*?<\/style>/;
  const body=source.replace(main[0],()=>next);
  return old.test(body)?body.replace(old,()=>css):body.replace('</head>',()=>css+'</head>');
}
module.exports=function catalogue(root){
  const file=path.join(root,'zh/site-directory/index.html');
  if(!fs.existsSync(file))return [];
  const source=fs.readFileSync(file,'utf8'),next=update(source);
  if(next===source)return [];
  if(next!==update(next))throw Error('Directory output not idempotent');
  fs.writeFileSync(file,next);
  return ['/zh/site-directory/'];
};

