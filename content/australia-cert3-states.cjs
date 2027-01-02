// 護理三級：各州院校專頁（2027-01-02 使用者要求：州名做成按鈕，點入專頁，專頁內分類）。
// buttons() 給總頁用；執行 node content/australia-cert3-states.cjs 依總頁外框生成八個州頁。
const fs = require('fs'), path = require('path');
const STATES = [['nsw', '新州', 'NSW', '新南威爾士州', 'syd'], ['vic', '維州', 'VIC', '維多利亞州', 'mel'], ['qld', '昆州', 'QLD', '昆士蘭州', 'qld'], ['wa', '西澳', 'WA', '西澳大利亞州'], ['sa', '南澳', 'SA', '南澳大利亞州', 'adl'], ['tas', '塔州', 'TAS', '塔斯馬尼亞州'], ['act', '首都', 'ACT', '首都領地'], ['nt', '北領地', 'NT', '北領地']];
const BASE = '/zh/services/australia-cert3-care/';
const pick = (a, s) => ({ big: a.cards.filter(c => c[0] === '選院校' && (c[4] || {}).group === s[4] && s[4]), minis: a.minis.filter(m => m.group === s[0]) });
const total = (a, s) => { const p = pick(a, s); return p.big.length + p.minis.length; };

function buttons(a) {
  return `<section class="c3s" id="states"><style>html body .c3s{max-width:1120px;margin:0 auto;padding:4px 20px;scroll-margin-top:90px}html body .c3s h2{font-size:18px;margin:14px 0 8px}html body .c3s div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}html body .c3s a{display:flex;flex-direction:column;gap:2px;background:#1b263d;color:#fff;text-decoration:none;border-radius:8px;border-bottom:3px solid #ae9340;padding:14px 16px}html body .c3s a:hover{background:#74333a}html body .c3s a b{font-size:16px}html body .c3s a span{font-size:12px;color:#e3c97f}@media(max-width:700px){html body .c3s div{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>
<h2>各州院校</h2><div>${STATES.map(s => `<a href="${BASE}${s[0]}/"><b>${s[1]}專頁</b><span>${s[2]}・${total(a, s)} 所 →</span></a>`).join('')}</div></section>
<script>(()=>{const m=location.hash.match(/^#(nsw|vic|qld|qldx|wa|sa|tas|act|nt|mel|syd|adl)$/);if(m)location.replace('${BASE}'+({qldx:'qld',mel:'vic',syd:'nsw',adl:'sa'}[m[1]]||m[1])+'/')})();</script>`;
}

const CATS = [['top', '重點・公立'], ['f1', 'A$8,000 以下'], ['f2', 'A$8,001–12,000'], ['f3', 'A$12,000 以上'], ['f0', '學費見官網']];
const band = m => {
  if (/公立|理工/.test(m.title)) return 'top';
  const n = +((m.fee || '').match(/A\$([\d,]+)/) || [, '0'])[1].replace(/,/g, '');
  return !n ? 'f0' : n <= 8000 ? 'f1' : n <= 12000 ? 'f2' : 'f3';
};

function build(root) {
  const { renderCardDirectory } = require('./card-directory.cjs');
  const a = require('./australia-cert3-care.json');
  const S = require('./card-page-styles.cjs');
  const shell = fs.readFileSync(path.join(root, BASE, 'index.html'), 'utf8');
  for (const s of STATES) {
    const [id, zh, code, full] = s, p = pick(a, s), n = total(a, s), url = BASE + id + '/';
    const big = p.big.map(c => ({ tab: 'top', title: c[1], region: c[2], desc: c[3], ...(c[4] || {}), group: 'top' }));
    const cards = [...big, ...p.minis.map(m => { const t = band(m); return { ...m, tab: t, group: t }; })];
    const cats = CATS.filter(c => cards.some(x => x.tab === c[0]));
    const ordered = cats.flatMap(c => cards.filter(x => x.tab === c[0]));
    // 12 所以內的州直接分區列出；超過則一次只看一類。
    const small = n <= 12;
    let dir = renderCardDirectory({ title: `${zh}院校`, subtitle: `${full}共 ${n} 所。`, groupTitle: `${zh}院校`, groups: cats.map(([i, l]) => ({ id: i, label: l, desc: '', anchor: i })), tabs: cats.map(([i, l]) => ({ id: i, label: `${l}（${cards.filter(x => x.tab === i).length}）` })), searchPlaceholder: '搜尋 校名', tipLabel: '先說清楚', tip: '學費為院校公開參考價，報讀前以書面報價和 CRICOS 登記為準；標「學費見官網」的院校可代查。', cards: ordered });
    dir = dir.replace('<main class="cd" id="directory">', '<section class="cd" id="directory" data-nofold>').replace('</main>', '</section>')
      .replace(/<button type="button" class="cd-tab on" data-tab="all">[^<]*<\/button>/, small ? '<button type="button" class="cd-tab on" data-tab="all">全部</button>' : '')
      .replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
    if (!small) {
      // 預設開第一類；搜尋時跨全部類別。
      dir += `<script>(()=>{const r=document.querySelector('#directory'),q=r.querySelector('.cd-search'),tabs=[...r.querySelectorAll('.cd-tab')];let last=tabs[0];tabs.forEach(b=>b.addEventListener('click',()=>{last=b;q.value=''}));const typed=q.oninput;q.oninput=()=>{const k=q.value.trim().toLowerCase();if(!k){last.click();return}tabs.forEach(b=>b.classList.remove('on'));let c=0;r.querySelectorAll('.cd-card').forEach(x=>{const ok=(x.textContent+' '+(x.dataset.keywords||'')).toLowerCase().includes(k);x.style.display=ok?'':'none';if(ok)c++});r.querySelectorAll('.cd-sec').forEach(h=>h.style.display='none');r.querySelector('.cd-empty').style.display=c?'none':'block'};tabs[0].click()})();</script>`;
    }
    const others = `<nav class="c3o" aria-label="其他州" style="max-width:1120px;margin:0 auto;padding:0 20px 24px;font-size:13px;line-height:2.2">其他州：${STATES.filter(x => x !== s).map(x => `<a href="${BASE}${x[0]}/">${x[1]}專頁</a>`).join('｜')}</nav>`;
    const title = `${zh}三級護理院校｜${full} ${n} 所 CHC33021 學費｜海外督導 OTC`, desc = `${full}（${code}）CHC33021 個人照護三級院校 ${n} 所，按學費分類，可搜尋校名、立即諮詢。`;
    const img = `/assets/social/australia-cert3-care-${id}-share-20270102.png`;
    const hero = `<section class="page-hero services-hero" data-share-image="${img}?v=20270102-1" data-share-width="1200" data-share-height="600" aria-label="${zh}專頁"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 護理三級</div><h1>${zh}專頁</h1><h2>${full}・CHC33021 院校</h2><p class="hero-sub">${n} 所院校，按學費分類。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent(`你好，想諮詢${full}三級護理院校。\n英文成績：\n預算：\n入學時間：`)}">立即諮詢</a><a class="btn btn-secondary btn-back" href="${BASE}#states" title="返回上級：護理三級">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="重點數字"></aside></div></div></section>`;
    const main = `<main class="consolidated-page"><nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / <a href="${BASE}">護理三級</a> / ${zh}專頁</nav>\n${dir}\n${others}\n </main>`;
    let h = shell
      .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g, `$1${desc}"`)
      .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${title}"`)
      .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*"/g, `$1${zh}三級護理院校"`)
      .replace(/australia-cert3-care-share-20270102\.png/g, `australia-cert3-care-${id}-share-20270102.png`)
      .replace(/(href=")\.\.\/\.\.\/\.\.\//g, '$1/').replace(/(src=")\.\.\/\.\.\/\.\.\//g, '$1/')
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
      .replace(/<section class="page-hero services-hero"[\s\S]*?<\/aside><\/div><\/div><\/section>/, () => hero)
      .replace(/<main class="consolidated-page">[\s\S]*<\/main>/, () => main)
      .replace('</head>', S.apcss + S.rulecss + '<style>html body .cd .cd-grouphead{display:none}</style></head>');
    // 分享連結、canonical、複製連結、上級連結改指向本州頁。
    h = h.replace(/(<link rel="canonical" href="|<meta property="og:url" content="|data-page-copy-link=")https:\/\/overseasuk\.com\/zh\/services\/australia-cert3-care\/"/g, `$1https://overseasuk.com${url}"`)
      .replace(/https%3A%2F%2Foverseasuk\.com%2Fzh%2Fservices%2Faustralia-cert3-care%2F/g, encodeURIComponent('https://overseasuk.com' + url))
      .replace(/<div class="page-utility-inner">[\s\S]*?<div class="page-share-actions"/, m => m.replace(/(class="page-parent-link" href=")[^"]*"/, `$1${BASE}"`))
      .replace(/((?:intent\/tweet\?text=|intent\/post\?text=|wa\.me\/\?text=|&(?:amp;)?text=|data-email-subject="|data-email-body=")[^"&]*)/g, m => m.replace(encodeURIComponent('澳洲三級護理證書 CHC33021｜183 所院校學費、入學要求、學簽與出路｜海外督導 OTC'), encodeURIComponent(title)));
    if (!h.includes(main) || !h.includes(`<h1>${zh}專頁</h1>`)) throw Error('shell markers changed');
    fs.mkdirSync(path.join(root, url), { recursive: true });
    fs.writeFileSync(path.join(root, url, 'index.html'), h.replace(/[ \t]+$/gm, ''));
    const sm = path.join(root, 'sitemap.xml'); let x = fs.readFileSync(sm, 'utf8');
    if (!x.includes(`<loc>https://overseasuk.com${url}</loc>`)) fs.writeFileSync(sm, x.replace('</urlset>', `  <url><loc>https://overseasuk.com${url}</loc></url>\n</urlset>`));
    const sf = path.join(root, 'search/index.html'), src = fs.readFileSync(sf, 'utf8'), m = src.match(/(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/), list = JSON.parse(m[2]);
    if (!list.some(e => e.url === url)) { list.unshift({ type: 'Page', title, url, desc }); fs.writeFileSync(sf, src.replace(m[0], () => m[1] + JSON.stringify(list).replace(/</g, '\\u003c') + m[3])); }
    console.log(id, n, cats.map(c => c[1] + ':' + cards.filter(x => x.tab === c[0]).length).join(' '));
  }
}
module.exports = { buttons, build, STATES };
if (require.main === module) build(path.resolve(__dirname, '..'));
