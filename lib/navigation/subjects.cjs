'use strict';
const fs = require('node:fs');
const path = require('node:path');

// Run after individual school/subject renderers. Scope changes to the Chinese directories.
module.exports = function updateSubjects(root) {
  const changed = [];
  const styleFile = 'assets/subject-directory.css';
  const stylesheet = '<link rel="stylesheet" href="/assets/subject-directory.css?v=20261221d" id="subject-nav-css">';
  function write(rel, content) {
    const file = path.join(root, rel);
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return;
    fs.mkdirSync(path.dirname(file), {recursive:true});
    fs.writeFileSync(file, content);
    changed.push(rel);
  }
  function edit(route, fn) {
    const rel = 'zh/' + route + '/index.html';
    const file = path.join(root, rel);
    if (!fs.existsSync(file)) return;
    const before = fs.readFileSync(file, 'utf8');
    let after = fn(before);
    if (after === before) return;
    if (after.includes('data-subject-nav=') && !after.includes('id="subject-nav-css"')) {
      after = after.replace('</head>', stylesheet + '\n</head>');
    }
    write(rel, after);
  }
  function subject(slug, fn) { edit('subject-planning' + (slug ? '/' + slug : ''), fn); }
  function threeActions(s, target, parent) {
    return s.replace(/<div class="actions">([\s\S]*?)<\/div>/, (all, body) => {
      const back = (body.match(/<a class="btn btn-secondary btn-back"[^>]*>[\s\S]*?<\/a>/) || [])[0] ||
        '<a class="btn btn-secondary btn-back" href="' + parent + '">← 返回上級</a>';
      return '<div class="actions"><a class="btn btn-primary" href="' + target + '">立即諮詢</a>' +
        back + '<a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div>';
    });
  }
  const jump = (id, label) => '<a href="#' + id + '">' + label + '</a>';
  // Preserve the original panel element and every native fragment destination.
  function panel(s, kind, groups) {
    if (s.includes('data-subject-nav=')) return s;
    return s.replace(/(<section\b[^>]*class="page-hero services-hero[^"]*"[^>]*)>/, '$1 data-subject-nav="' + kind + '">')
      .replace(/<(aside|nav) class="service-hero-panel"[^>]*>([\s\S]*?)<\/\1>/, (_, tag, old) => {
        const links = new Map(Array.from(old.matchAll(/<a\b[^>]*href="#([^"]+)"[^>]*>[\s\S]*?<\/a>/g), m=>[m[1],m[0]]));
        const rows = groups.map(([name,...items]) => {
          const content = items.map(item => {
            if (item.startsWith('<a ')) return item;
            if (!links.has(item)) throw new Error(kind + ': missing link ' + item);
            return links.get(item);
          }).join('');
          return '<div role="group" aria-label="' + name + '" class="sd-row">' +
            (groups.length > 1 ? '<span aria-hidden="true" class="sd-caption">' + name + '</span>' : '') +
            '<div class="sd-links">' + content + '</div></div>';
        }).join('');
        return '<' + tag + ' class="service-hero-panel" aria-label="本頁導覽">' + rows + '</' + tag + '>';
      });
  }

  function countryPage(s) {
    if (s.includes('data-subject-nav=') || !s.includes('class="uni-section uni-registry"')) return s;
    const section = s.match(/<section id="universities"[^>]*>[\s\S]*?<\/section>/)?.[0];
    const count = (section?.match(/<article\b/g) || []).length;
    if (!count || !s.includes('id="consultation"')) return s;
    const isCanada = s.includes('id="rotman-sauder"');
    s = threeActions(s, '#consultation', '/zh/universities/');
    s = s.replace('<section class="uni-section uni-registry">','<section id="university-registry" class="uni-section uni-registry">');
    const refs = s.match(/<section id="official"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
    const internal = /href="\/zh\//.test(refs);
    const official = /href="https?:/.test(refs);
    const label = internal ? (official ? '延伸資料' : '留學專題') : '官方資料';
    const groups = [['院校查詢',jump('universities','院校專頁 ' + count + ' 所'), jump('university-registry','官方名錄')]];
    if (isCanada) groups.push(['選校比較','rotman-sauder']);
    groups.push(['申請參考',jump('preparation','申請準備'),jump('official',label)]);
    s = panel(s, isCanada ? 'canada' : 'country', groups);
    return s.replace(/(<section id="official"[^>]*>)<h2>國別與官方資料<\/h2><div class="uni-related">([\s\S]*?)<\/div>(<\/section>)/,
      (whole, start, items, end) => {
        const groups = new Map();
        const anchors = items.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || [];
        for (const link of anchors) {
          const title = /href="https?:/.test(link) ? '官方資料' :
            /中小學申請/.test(link) ? '中小學申請' :
            /私校|寒暑校/.test(link) ? '其他升學選擇' : '留學專題';
          if (!groups.has(title)) groups.set(title, []);
          groups.get(title).push(link);
        }
        if (!groups.size) return whole;
        return start + [...groups.entries()].map(([title, links]) =>
          '<h2>' + title + '</h2><div class="uni-related">' + links.join('') + '</div>').join('\n') + end;
      });
  }
  function schoolPage(s) {
    if (s.includes('data-subject-nav=') || !s.includes('class="uni-main"') || !s.includes('id="consultation"')) return s;
    s = threeActions(s, '#consultation', '');
    const isLeeds = s.includes('id="leeds-hero"');
    const groups = isLeeds ? [['碩士課程','leeds-courses','digital-media'],['選校比較','asia-options'],
      ['申請準備','statement','universities','fees']] : [['校方資料','universities','requirements','fees']];
    if (s.includes('id="keio-kmd"')) groups.push(['課程專題',jump('keio-kmd','媒體設計碩士')]);
    s = panel(s, isLeeds ? 'leeds' : 'school', groups);
    // A link back to all schools belongs with the list of peer institutions.
    return s.replace(/(<a\b[^>]*href="\/zh\/universities\/[^/"]+\/"[^>]*>[^<]*院校名單 →<\/a>)(<\/div><\/section>\s*<section class="uni-section">)<h2>同地區院校<\/h2>/,
      '$2<div class="uni-section-head"><h2>同地區院校</h2>$1</div>');
  }
  const directory = path.join(root,'zh/universities');
  if (fs.existsSync(directory)) {
    for (const c of fs.readdirSync(directory,{withFileTypes:true})) {
      if (!c.isDirectory()) continue;
      edit('universities/'+c.name, countryPage);
      for (const school of fs.readdirSync(path.join(directory,c.name), {withFileTypes:true})) {
        if (school.isDirectory()) edit('universities/'+c.name+'/'+school.name, schoolPage);
      }
    }
  }

  // The degree and discipline are separate filters. Preserve old anchors and
  // keep the regional cascade usable when switching directly between regions.
  subject('photography', s => {
    if (s.includes('data-subject-nav=')) return s;
    const wa = s.match(/<a class="btn btn-secondary" href="(https:\/\/wa.me\/[^"]+)">諮詢招生部<\/a>/)?.[1];
    if (!wa) return s;
    s = threeActions(s, wa, '/zh/subject-planning/');
    s = panel(s, 'photo', [['選校','schools'],['選科','directions','degrees'],['申請','service']]);
    return s.replace('function filter(){let n=0;const q=search.value', 
      'function filter(){const allowed=new Set(rows.filter(r=>!region.value||r.dataset.region===region.value).map(r=>r.dataset.country));'+
      'for(const option of country.options){option.hidden=option.disabled=!!option.value&&!allowed.has(option.value)}'+
      'if(country.value&&!allowed.has(country.value))country.value="";let n=0;const q=search.value')
      .replace("for(const el of [region,country,degree,search])el.addEventListener('input',filter);",
        "for(const el of [region,country,degree,search])el.addEventListener('input',filter);window.addEventListener('pageshow',filter);");
  });
  subject('visual-communication', s => {
    if (s.includes('data-subject-nav=')) return s;
    const wa = s.match(/<a class="btn btn-primary" href="(https:\/\/wa.me\/[^"]+)">留學諮詢<\/a>/)?.[1];
    if (!wa) return s;
    s = threeActions(s, wa, '/zh/subject-planning/');
    s = panel(s, 'visual', [['選校','catalogue'],['選科','directions'],['院校專題','keio-kmd'],['申請準備','fees','materials']]);
    if (!s.includes('level.value') || !s.includes('value="系所">系所與相關方向')) return s;
    return s.replace('<option value="系所">系所與相關方向</option></select></label>',
      '</select></label><label>資料類型<select id="vc-kind" aria-label="資料類型"><option value="">全部</option><option value="course">課程</option><option value="field">系所與方向</option></select></label>')
      .replace("level=document.getElementById('vc-level'),result=","level=document.getElementById('vc-level'),kind=document.getElementById('vc-kind'),result=")
      .replace('!matchLevel(row.dataset.level,l)||', "!matchLevel(row.dataset.level,l)||(kind.value&&kind.value!==(/系所|方向/.test(row.dataset.level)?'field':'course'))||")
      .replace("level.addEventListener('change',update);","level.addEventListener('change',update);kind.addEventListener('change',update);window.addEventListener('pageshow',update);")
      .replaceAll("country.value='';level.value='';update();","country.value='';level.value='';kind.value='';update();")
      .replace("grid-template-columns:2fr 1fr 1fr auto;", "grid-template-columns:2fr 1fr 1fr 1fr auto;")
      .replace("@media(max-width:700px){.vc-filter","@media(max-width:920px){.vc-filter");
  });
  // The HKAPA entry describes a department, without a specified qualification.
  // Keep it searchable by direction and avoid implying a new degree category.
  subject('stage-design', s => s
    .replace('<option>專業方向</option>', '')
    .replace(/(<option>榮譽進階<\/option>)(<\/select>)/, '$1<option value="專業方向">未列學位</option>$2')
    .replace('aria-label="快速導覽"><a href="#topic-1">','aria-label="本頁重點"><a href="#topic-1">')
  );
  subject('poland-veterinary-sggw', s => {
    if (!s.includes('id="topic-6"') || !s.includes('href="/zh/subject-planning/">← 返回上級</a>')) return s;
    return threeActions(s, '#topic-6', '/zh/subject-planning/');
  });

  const allCards = /<article\b[^>]*\bdata-tab="[^"]+"[^>]*>[\s\S]*?<\/article>/g;
  function recount(s, sections) {
    const counts = new Map();
    const cards = s.match(allCards) || [];
    for (const card of cards) {
      const key = card.match(/\bdata-sec="([^"]+)"/)?.[1];
      if (key) counts.set(key, (counts.get(key)||0)+1);
    }
    if (!counts.size) return s;
    return s.replace(/(<span class="cd-count">)\d+(<\/span>)/, (_,a,b)=>a + cards.length + b)
      .replace(/(<div class="cd-sec" data-sec="([^"]+)"[^>]*>[\s\S]*?<em>)\d+([^<]*<\/em>)/g,
        (all,a,key,b)=>counts.has(key) ? a+counts.get(key)+b : all)
      .replace(/(<a [^>]*href="#sec-([^"]+)"[^>]*>[\s\S]*?<span class="hf-count">（)(\d+)([^<]*<\/span>)/g,
        (all,a,key,n,b)=>sections.includes(key)&&counts.has(key) ? a+counts.get(key)+b : all);
  }
  function moveToSection(s, match, before, section, tab) {
    const card = (s.match(allCards)||[]).find(c=>match.test(c));
    const target = '<div class="cd-sec" data-sec="' + before + '"';
    if (!card || !s.includes(target) || card.includes('data-sec="'+section+'"')) return s;
    const moved = card.replace(/data-tab="[^"]*"/,'data-tab="'+tab+'"').replace(/data-sec="[^"]*"/,'data-sec="'+section+'"');
    return s.replace(card,'').replace(target,()=>moved+'\n'+target);
  }
  subject('', s=>{
    if (s.includes('id="subject-support"')) return recount(s,['hum','biz','stem','med','art','fm']);
    const marker='<section class="band compact-band zh-planning-route" id="application">';
    if (!s.includes(marker)) return s;
    const guides = [], services=[];
    const draft=s.replace(allCards, card=>{
      const name=card.match(/<h3>(社科選校|商科選校|理科選校|工科選校|作品輔導)<\/h3>/)?.[1];
      const link=card.match(/href="(\/zh\/services\/(?:university-application-advisory|art-portfolio-coaching)\/)"/)?.[1];
      const intro=card.match(/<div class="cd-desc">([^<]+)<\/div>/)?.[1];
      if (!name || !link || !intro) return card;
      const id=card.match(/\s(id="[^"]+")/)?.[1];
      const line = '<p' + (id?' '+id:'') + '><a href="' + link + '"><strong>' + name + '</strong></a>　' + intro + '</p>';
      (name==='作品輔導'?services:guides).push(line);
      return '';
    });
    if (guides.length===4 && services.length===1) {
      const extra='<section class="band compact-band zh-planning-route" id="subject-support" aria-labelledby="subject-support-title"><h2 id="subject-support-title">選校參考</h2>'+
        guides.join('')+'<h2>作品集服務</h2>'+services.join('')+'</section>';
      s=draft.replace(marker,()=>extra+marker)
        .replace('理科、工科、電腦與 AI','運籌學、電腦與 AI')
        .replace('理科、工科、AI','運籌學、電腦與 AI')
        .replace('純藝、視傳、攝影、策展、舞美、作品集','純藝、視傳、攝影、策展、舞美');
    }
    return recount(s,['hum','biz','stem','med','art','fm']);
  });
  for (const slug of ['business-phd','operations-research-phd','psychology-bachelor','ecology-masters','materials','agriculture-masters','architecture','game-design','biomedical-engineering','anthropology','music-therapy','sports-leisure','finance','guangzhou-international-high-schools','mainland-masters-hk-mo-tw','uk-cancer-masters']) {
    subject(slug,s=>{
      if (s.includes('<main id="directory">') && s.includes('<main class="cd" id="directory">')) {
        s=s.replace('<main id="directory">','<main>').replace('<main class="cd" id="directory">','<section class="cd" id="directory">')
          .replace('</main><script>(()=>{const r=document.querySelector(\'.cd\')','</section><script>(()=>{const r=document.querySelector(\'.cd\')');
      }
      if(slug==='business-phd'){
        s=moveToSection(s,/id="hkpfs"/,'svc','prep','prep')
          .replace('全獎 PhD 與在職 DBA 19 個項目','全獎 PhD 與在職 DBA 18 個項目')
          .replace('商科博士精選 19 個項目','商科博士精選 18 個項目')
          .replace('城大商學院博士及 HKPFS','城大商學院博士')
          .replace('>HKPFS 月津貼<','>香港五校商學院<')
          .replace('工作年資、GMAT、全獎與 DBA、截止日、研究計劃</span>','工作年資、GMAT、全獎與 DBA、截止日、研究計劃、香港博獎</span>');
        s=recount(s,['hk','prep']);
      }
      return s;
    });
  }
  subject('intercultural-studies',s=>s.replaceAll('data-tab="其他歐洲" data-sec="eu"','data-tab="其他西歐" data-sec="eu"'));
  subject('uk-veterinary',s=>recount(moveToSection(s,/<h3>新校須知<\/h3>/,'old','route','先看定位'),['route','new']));
  subject('uk-fine-art',s=>s.replace('英國院校<span class="hf-count">（18 所）','英國院校<span class="hf-count">（18 項）'));
  for (const slug of ['gender-media-culture','netherlands-psychology']) {
    subject(slug,s=>{
      const card=(s.match(allCards)||[]).find(c=>c.includes('<h3>OTC 服務</h3>') && c.includes('data-sec="apply"'));
      const target='<h2 id="topic-2">招生部服務</h2>';
      if (!card || !s.includes(target)) return s;
      const intro=card.match(/<div class="cd-desc">([\s\S]*?)<\/div>\s*<\/article>/)?.[1];
      if(!intro) return s;
      const details='<details><summary>選校、文書與遞交安排</summary>'+intro.replace(/<dt>費用<\/dt><dd>[^<]*<\/dd>/,'')+'</details>';
      s=s.replace(card,'').replace(target,()=>target+details)
        .replaceAll('背景、文書與服務','背景與文書')
        .replaceAll('分數參考、截止時間、OTC 服務','分數參考、截止時間');
      return recount(s,['apply']);
    });
  }

  // The original school pages set the main category to "all" when a degree
  // was selected. A degree should refine the current country or programme.
  function bindSubjectLevels() {
    const root = document.querySelector('.cd');
    const bar = root?.querySelector('.lvf');
    if (!bar) return;
    const cards = [...root.querySelectorAll('article.cd-card')];
    const levels = [...bar.querySelectorAll('button[data-lv]')];
    const tabs = [...root.querySelectorAll('.cd-tab')];
    const groups = [...root.querySelectorAll('.cd-sec')];
    const total = root.querySelector('.cd-count');
    const empty = root.querySelector('.cd-empty');
    const data = new Map(levels.filter(b=>b.dataset.lv).map(b=>[b.dataset.lv,
      cards.filter(c=>c.querySelector('.lv-'+b.dataset.lv+':not(.lv-none)'))]));
    function update(level) {
      const tab=tabs.find(b=>b.classList.contains('on'))?.dataset.tab || 'all';
      const valid=new Set();
      for (const [k,rows] of data) {
        if(rows.some(c=>tab==='all'||c.dataset.tab===tab)) valid.add(k);
      }
      if (!valid.has(level)) level='';
      if (level) root.dataset.lv=level;
      else delete root.dataset.lv;
      bar.hidden=!valid.size;
      bar.style.display=valid.size?'':'none';
      for (const b of levels) {
        const key=b.dataset.lv;
        b.hidden=!!key&&!valid.has(key);
        b.style.display=b.hidden?'none':'';
        b.classList.toggle('on',key===level);
        b.setAttribute('aria-pressed',String(key===level));
      }
      const visible=cards.filter(c=>!c.hidden&&getComputedStyle(c).display!=='none');
      if(total) total.textContent=visible.length;
      if(empty) empty.style.display=visible.length?'none':'block';
      for (const heading of groups) {
        const n=visible.filter(c=>c.dataset.sec===heading.dataset.sec).length;
        heading.style.display=n?'':'none';
        const count=heading.querySelector('em');
        if(count) count.textContent=n+' 項';
      }
    }
    for (const b of levels) b.addEventListener('click',()=>update(b.dataset.lv));
    for (const b of tabs) b.addEventListener('click',()=>update(root.dataset.lv));
    root.addEventListener('input',()=>update(root.dataset.lv));
    root.querySelectorAll('.lv-fund').forEach(a=>a.addEventListener('click',()=>{
      const key=document.getElementById(a.hash.slice(1))?.closest('.cd-card')?.dataset.tab;
      const search=root.querySelector('.cd-search');
      if(search)search.value='';
      update('');
      (tabs.find(b=>b.dataset.tab===key)||tabs.find(b=>b.dataset.tab==='all'))?.click();
    }));
    update('');
  }
  for (const slug of ['australia-veterinary','curating-arts-management','film-media',
    'gender-media-culture','intercultural-studies','law','uk-fine-art','uk-veterinary']) {
    subject(slug,s=>{
      if(s.includes('id="subject-levels"')||!s.includes('class="lvf"')) return s;
      const old=Array.from(s.matchAll(/<script>([\s\S]*?)<\/script>/g))
        .find(m=>m[1].includes('r.querySelectorAll(".lvf button")')&&m[1].includes('r.dataset.lv'));
      if(!old) return s;
      if (slug==='gender-media-culture'&&!s.includes('class="lv-row lv-ug"')) {
        s=s.replace('<button type="button" data-lv="ug">本科</button>','');
      }
      // A note about an unavailable route is still visible on the school card
      // in the default view. It does not qualify the school for that filter.
      if(slug==='uk-veterinary') {
        s=s.replace(/class="lv-row lv-(pg|pd)"(?=><b class="lv-b">[^<]+<\/b><div><span class="lv-n">本校(?:無|不設))/g,
          'class="lv-row lv-$1 lv-none"');
      }
      return s.replace(/:not\(:has\(\.lv-(ug|pg|phd|pd)\)\)/g,':not(:has(.lv-$1:not(.lv-none)))')
        .replace(old[0],()=>'<script id="subject-levels">('+bindSubjectLevels.toString()+')();</script>');
    });
  }
  changed.push(...updateSocialWork(root));
  if (changed.some(f=>f.endsWith('index.html') && fs.readFileSync(path.join(root,f),'utf8').includes('data-subject-nav=')) ||
      fs.existsSync(path.join(root,styleFile))) write(styleFile,subjectCss);
  return [...new Set(changed)];
};

function updateSocialWork(root) {
  const base = path.join(root, 'zh/subject-planning/social-work');
  const changed = [];
  function edit(slug, render) {
    const file = path.join(base, slug, 'index.html');
    if (!fs.existsSync(file)) return;
    const before = fs.readFileSync(file, 'utf8');
    const after = render(before);
    if (before === after) return;
    fs.writeFileSync(file, after);
    changed.push(path.relative(root, file));
  }

  const style = `<style id="sw-nav-style">
main .sw-nav-groups{margin:12px 0;display:grid;gap:6px;grid-template-columns:minmax(0,1fr)}
main .sw-nav-groups nav{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0;line-height:1.65}
main .sw-nav-groups .sw-nav-title{font-size:13px;font-weight:600;color:#52616c}
main .sw-nav-groups a{display:inline-block;max-width:100%;overflow-wrap:anywhere}
main .sw-nav-groups a:focus-visible,.hk-sw #school-level:focus-visible{outline:2px solid #526780;outline-offset:3px}
.hk-sw #sw-match{display:inline-block;margin-left:6px;color:#52616c}
</style>`;
  function splitNav(s, pattern, title) {
    const out = s.replace(pattern, (_, cls, entries, last) => {
      const group = (label, links, attrs = '') =>
        `<nav${attrs} aria-label="${label}"><span class="sw-nav-title" aria-hidden="true">${label}</span>${links}</nav>`;
      const next = title === '學位分類' ? '申請準備' : '相關服務';
      return `<div class="sw-nav-groups">${group(title, entries, cls)}${group(next, last)}</div>`;
    });
    return out !== s && !out.includes('id="sw-nav-style"') ? out.replace('</head>', style + '</head>') : out;
  }

  edit('australia/courses', s => splitNav(s,
    /<nav( class="swc-nav") aria-label="學位分類">((?:<a [^>]+>[^<]+<\/a>){2})(<a href="#requirements">申請核對<\/a>)<\/nav>/,
    '學位分類').replace('href="#master">入行資格型碩士・', 'href="#master">碩士・'));

  edit('hong-kong/guidance', s => splitNav(s,
    /<nav()>((?:<a href="#(?:routes|registration|nonlocal)">[^<]+<\/a>){3})(<a href="#service">申請服務<\/a>)<\/nav>/,
    '升學與註冊'));

  // One school can offer several courses at the same level. Count the sections,
  // not just the distinct level tags in the school list.
  function addCourseCounts(s) {
    if (s.includes('id="sw-match"')) return s;
    const script = /<script>document\.getElementById\("school-level"\)\.addEventListener\("change",function\(\)\{[^<]+<\/script>/;
    if (!script.test(s)) return s;
    const school = /<li data-levels="([a-z ]+)"><a href="\/zh\/subject-planning\/social-work\/hong-kong\/schools\/([a-z0-9-]+)\/"><strong>[^<]+<\/strong><span>(\d+)項課程 →<\/span>/g;
    let verified = 0;
    const rows = s.replace(school, (row, tags, slug, total) => {
      const file = path.join(base, 'hong-kong/schools', slug, 'index.html');
      if (!fs.existsSync(file)) return row;
      const body = fs.readFileSync(file, 'utf8');
      const types = {Master: 'masters', Bachelor: 'bachelors', 'Higher Diploma': 'diplomas'};
      const values = Array.from(body.matchAll(/<section id="swrb-\d+"><h2>(Master|Bachelor|Higher Diploma)\b/g), m => types[m[1]]);
      if (values.length !== Number(total) || [...new Set(values)].sort().join(' ') !== tags.split(' ').sort().join(' ')) return row;
      verified++;
      return row.replace('<li ', '<li data-courses="' + values.join(' ') + '" ');
    });
    if (!verified || verified !== (s.match(/<li data-levels=/g) || []).length) return s;
    return rows.replace('</select></div><ul class="hk-schools">', '</select><output id="sw-match" for="school-level" aria-live="polite"></output></div><ul class="hk-schools">')
      .replace(script, `<script>(() => {
const select = document.getElementById('school-level');
const output = document.getElementById('sw-match');
const rows = Array.from(document.querySelectorAll('.hk-schools li[data-courses]'));
function showLevel(){
  let schools = 0, courses = 0;
  for (const row of rows) {
    const n = row.dataset.courses.split(' ').filter(k => !select.value || select.value === k).length;
    row.hidden = n === 0;
    if (n) { schools++; courses += n; row.querySelector('span').textContent = n + '項課程 →'; }
  }
  if (output) output.textContent = select.value ? '顯示 ' + schools + ' 個院校及教學單位，共 ' + courses + ' 項課程' : '';
}
select.addEventListener('change', showLevel);
window.addEventListener('pageshow', showLevel);
showLevel();
})();</script>`);
  }
  for (const slug of ['hong-kong', 'hong-kong/courses']) {
    edit(slug, s => addCourseCounts(splitNav(s,
      /<nav() aria-label="延伸資料">((?:<a [^>]+>[^<]+<\/a>){2})(<a [^>]+>OTC申請服務<\/a>)<\/nav>/,
      '延伸資料').replace('</option value="masters">碩士', '</option><option value="masters">碩士')));
  }
  edit('hong-kong/schools/saint-francis', s => s
    .replace('href="#swrb-37">社工學士及銜接課程', 'href="#swrb-37">社工學士（全日制）')
    .replace('href="#swrb-38">社工學士及銜接課程', 'href="#swrb-38">社工學士（兼讀轉換）'));

  // Match the level links to the programmes actually listed in each directory.
  for (const country of ['singapore', 'canada', 'ireland', 'new-zealand', 'uk', 'usa']) {
    edit(country + '/courses', s => {
      const titles = { '本科': '本科', '入行文憑': '研究生文憑', '已有資格者進修': '碩士', '入行資格型碩士': '碩士' };
      let levels = [];
      const out = s.replace(/<nav aria-label="課程分類">([^]*?)<\/nav>/, (nav, list) => {
        const links = list.replace(/(<a href="#level-\d+">)([^<]+)<\/a>/g, (link, prefix, name) => {
          const label = titles[name] || name;
          levels.push(label);
          return prefix + label + '</a>';
        });
        return '<nav aria-label="課程層級">' + links + '</nav>';
      });
      if (!levels.length) return s;
      return out.replace(/(<p class="hero-sub">[^<]*?)本科、入行與進修分開查閱/, (_, intro) => intro + levels.join('、'))
        .replace('<h2>入行文憑</h2>', '<h2>研究生文憑</h2>')
        .replace('<h2>已有資格者進修</h2>', '<h2>碩士（已有資格者進修）</h2>');
    });
  }
  return changed;
};

const subjectCss = `
/* Compact, separately labelled section links for school and subject guides. */
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav]{
 --sd-type:400 13px/1.55 var(--font-ui,Arial,"PingFang TC","Microsoft JhengHei",sans-serif);
}
html:root body:is(body,#otc-compact-layout) .services-hero:is(#ca-hero,#leeds-hero)[data-subject-nav]{
 --sd-type:400 12px/1.65 var(--font-ui,Arial,"PingFang TC","Microsoft JhengHei",sans-serif);
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-layout>*{min-width:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel:not(#hero-facts){
 display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:7px!important;min-width:0!important;
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-row{
 display:grid;grid-template-columns:4.5em minmax(0,1fr);width:100%;gap:6px;align-items:center;font:var(--sd-type)
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-row:only-child{display:block}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links{
 grid-column:2;grid-row:1;display:flex;flex-wrap:wrap;gap:6px;align-items:stretch;min-width:0;
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-caption{
 grid-column:1!important;grid-row:1!important;color:#f5dea3!important;font:var(--sd-type)!important;white-space:nowrap;letter-spacing:normal!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-links>a{
 position:relative!important;display:inline-flex!important;flex:0 1 auto!important;flex-direction:column!important;
 justify-content:center!important;gap:2px!important;box-sizing:border-box!important;min-width:0!important;
 max-width:100%!important;min-height:0!important;height:auto!important;padding:5px 9px 5px 12px!important;
 background:rgba(249,246,238,.075)!important;border:1px solid rgba(249,246,238,.28)!important;
 border-radius:4px!important;text-decoration:none!important;box-shadow:none!important;transform:none!important;
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links>a::before{
 content:""!important;position:absolute!important;top:50%!important;left:4px!important;width:2px!important;
 min-width:0!important;height:11px!important;display:block!important;transform:translateY(-50%)!important;
 background:#e8b84b!important;margin:0!important;padding:0!important;border:0!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links>a:nth-child(2)::before{background:#6fb7a8!important}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links>a:nth-child(3)::before{background:#e6846a!important}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links>a::after{content:none!important}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-links>a:hover{
 background:rgba(249,246,238,.16)!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-links :is(a,strong,span){
 color:#fffaf0!important;font:var(--sd-type)!important;margin:0!important;letter-spacing:0!important;grid-column:auto!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .actions{
 display:flex!important;gap:4px!important;flex-wrap:wrap!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] :is(.actions .btn,.eyebrow,.hero-sub,h2,.uni-hero-en){
 font:var(--sd-type)!important;letter-spacing:normal!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] h1{
 font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif!important;font-weight:700!important
}
html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] a:focus-visible{
 outline:2px solid #fff4bc!important;outline-offset:2px!important
}
@media(max-width:760px){
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-layout{
  grid-template-columns:minmax(0,1fr)!important;gap:12px!important
 }
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .sd-links{gap:4px}
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-links>a>span{display:none!important}
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] :is(.actions .btn,.service-hero-panel .sd-links>a){
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  box-sizing:border-box!important;width:max-content!important;max-width:100%!important;min-width:0!important;
  height:22px!important;min-height:22px!important;max-height:22px!important;flex:0 0 auto!important;
  white-space:nowrap!important;padding-block:0!important;padding-inline:5px!important;margin:0!important
 }
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] .service-hero-panel .sd-links>a{
  padding-inline:10px 5px!important;padding-block:0!important;height:22px!important;min-height:22px!important
 }
 html:root body:is(body,#otc-compact-layout) .services-hero[data-subject-nav] h1{font-size:22px!important}
}
.uni-main .uni-related+h2{margin-top:14px}
`;

