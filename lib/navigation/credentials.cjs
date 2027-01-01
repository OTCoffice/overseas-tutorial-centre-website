'use strict';
// Single source of truth for the approved, compact OTC footer credentials.
// Keep full qualifications separate from training completion. Do not list hours.
// New entries require verified evidence; a training completion is not certification.
const PAGE = '/zh/services/otc-credentials/';
const BADGES = '/assets/badges/';
const qualifications = [
  {zh:['澳洲 QEAC','#15434'],en:['QEAC (Australia)','#15434'],image:BADGES+'qeac-15434-dark.png',width:46,altZh:'澳洲 QEAC',altEn:'QEAC (Australia)'},
  {zh:['英國顧問培訓證書','British Council #122644'],en:['UK Agent and Counsellor','British Council #122644'],image:BADGES+'thumb-british-council-122644.png',width:33,altZh:'英國顧問培訓證書',altEn:'UK Agent and Counsellor'},
  {zh:['美國 USCG','ICEF USCG #1229'],en:['US Course Graduate','ICEF USCG #1229'],image:'https://www.icef.com/academy/wp-json/badge/v1/embed/a2aTr000000ilknIAA',width:46,altZh:'ICEF Academy Badge: USCG #1229',altEn:'ICEF Academy Badge: USCG #1229',anchor:'#uscg-1229'}
];
const training = [
  {zh:['澳洲北領地代理培訓','Study NT 結業證書'],en:['Northern Territory Agent','Study NT certificate']},
  {zh:['加拿大代理課程','ICEF CCEA 完成培訓'],en:['Canada Agent Course','ICEF CCEA training completed']},
  {zh:['法國留學顧問培訓','ICEF ASF 完成培訓'],en:['Advising for Study in France','ICEF ASF training completed'],anchor:'#asf-training'},
  {zh:['日本代理培訓','ICEF JEAC 完成培訓'],en:['Japan Education Agent Course','ICEF JEAC training completed'],anchor:'#jeac-training'},
  {zh:['馬耳他代理培訓','ICEF MATC 完成培訓'],en:['Malta Agent Training Course','ICEF MATC training completed'],anchor:'#matc-training'},
  {zh:['愛爾蘭代理培訓','ICEF IEAC 完成培訓'],en:['Ireland Education Agent Course','ICEF IEAC training completed'],anchor:'#ieac-training'},
  {zh:['紐西蘭代理課程','ICEF NZEAC 完成培訓'],en:['New Zealand Agent Course','ICEF NZEAC training completed']},
  {zh:['英語教學培訓','British Council 結業'],en:['TeachingEnglish Training','British Council training completed']}
];

const layout = `<style id="otc-footer-credentials-layout">
html body .site-footer .footer-legal .footer-creds{display:block!important;width:100%!important;max-width:1120px!important;flex:1 0 100%!important;margin:8px auto 10px!important;padding:12px 0 9px!important;text-align:left!important;box-sizing:border-box!important;border-top:1px solid rgba(231,221,198,.3)!important;color:#f7f3e9!important;line-height:1.35!important;font-size:11px!important;font-weight:400!important}
html body .site-footer .footer-creds .footer-creds-heading{display:block;font-size:11px!important;font-weight:400!important;letter-spacing:normal;color:#f7f3e9!important;margin:0 0 8px!important}
html body .site-footer .footer-creds .creds-group{display:block!important;margin:0 0 8px!important;min-width:0!important}
html body .site-footer .footer-creds .creds-group-title{display:block;font-size:11px!important;font-weight:400!important;color:#dfc77f!important;margin:0 0 4px!important}
html body .site-footer .footer-creds .creds-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important;align-items:stretch!important;min-width:0!important}
html body .site-footer .footer-creds .creds-verified .creds-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}
html body .site-footer .footer-creds .creds-item{display:flex!important;align-items:center!important;gap:7px!important;min-width:0!important;min-height:39px!important;box-sizing:border-box!important;padding:5px 8px!important;border:1px solid rgba(231,221,198,.22)!important;background:rgba(255,255,255,.035)!important;border-radius:3px!important;color:#fff!important;text-decoration:none!important;text-align:left!important;line-height:1.35!important}
html body .site-footer .footer-creds .creds-item:hover{background:rgba(255,255,255,.10)!important;border-color:#dfc77f!important}
html body .site-footer .footer-creds .creds-item:focus-visible{outline:2px solid #dfc77f!important;outline-offset:2px!important}
html body .site-footer .footer-creds .creds-item img{width:36px!important;height:36px!important;object-fit:contain!important;flex:0 0 36px!important;background:transparent!important;border-radius:2px!important}
html body .site-footer .footer-creds .creds-text{display:block!important;min-width:0;max-width:100%;overflow-wrap:anywhere}
html body .site-footer .footer-creds .creds-text b{display:block!important;font-size:11px!important;font-weight:400!important;color:#f9f6ef!important;line-height:1.35!important}
html:root body:is(body,#otc-compact-layout) .site-footer .footer-legal .footer-creds :is(.footer-creds-heading,.creds-group,.creds-group-title,.creds-grid,.creds-item,.creds-text,.creds-text b,.creds-text span){text-align:left!important;letter-spacing:normal!important;font-size:11px!important;font-weight:400!important}
html body .site-footer .footer-creds .creds-text span{display:block!important;font-size:11px!important;font-weight:400!important;color:#d5deea!important;line-height:1.35!important;opacity:1!important}
@media(max-width:850px){html body .site-footer .footer-creds .creds-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media(max-width:600px){html body .site-footer .footer-creds .creds-grid,html body .site-footer .footer-creds .creds-verified .creds-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important}
html body .site-footer .footer-creds .creds-item{padding:5px 6px!important;min-height:38px!important;gap:5px!important}
html body .site-footer .footer-creds .creds-item img{width:29px!important;height:29px!important;flex-basis:29px!important}}
</style>`;

const escapeHTML = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function renderCredentials(locale='zh'){
  const isZh = /^zh(?:-|$)/i.test(locale);
  const language = isZh ? 'zh' : 'en';
  const cell = item => {
    const [name,detail] = item[language];
    const badge = item.image ? '<img src="'+escapeHTML(item.image)+'" alt="'+escapeHTML(isZh?item.altZh:item.altEn)+'" width="'+item.width+'" height="46">' : '';
    return '<a class="creds-item" href="'+PAGE+(item.anchor||'')+'">'+badge+'<span class="creds-text"><b>'+escapeHTML(name)+'</b><span>'+escapeHTML(detail)+'</span></span></a>';
  };
  const group = (cls,label,items) => '<span class="creds-group '+cls+'" role="group" aria-label="'+escapeHTML(label)+'"><span class="creds-group-title">'+escapeHTML(label)+'</span><span class="creds-grid">'+items.map(cell).join('')+'</span></span>';
  return '<span class="footer-creds"><span class="footer-creds-heading">'+(isZh?'顧問培訓與證書（海外督導 OTC）':'Counsellor training (Overseas Tutorial Centre Ltd)')+'</span>'+group('creds-verified',isZh?'資格與證書':'Qualifications & certificates',qualifications)+group('creds-training',isZh?'已完成培訓':'Completed training',training)+'<!--/footer-creds--></span>';
}

const hasClass = (tag,name) => (tag.match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2]||'').split(/\s+/).includes(name);
const localeOf = html => {
  const tag = html.match(/<html\b[^>]*>/i)?.[0] || '';
  const lang = tag.match(/\blang\s*=\s*(["'])(.*?)\1/i)?.[2];
  // Prefer the declared page language over old footer copy (some Chinese files had English footer data).
  return lang || (/顧問培訓與證書|聯絡與出版信息/.test(html)?'zh':'en');
};
function findCredentialSpans(footer,from){
  const spans=[];
  const re=/<span\b[^>]*>|<\/span\s*>/gi;
  re.lastIndex=from;
  let depth=0,start=-1,match;
  while((match=re.exec(footer))){
    if(start<0){
      if(!match[0].startsWith('</')&&hasClass(match[0],'footer-creds')){
        start=match.index;
        depth=1;
      }
      continue;
    }
    if(match[0].startsWith('</'))depth--;
    else depth++;
    if(depth===0){
      spans.push({start,end:re.lastIndex});
      start=-1;
    }
  }
  if(start>=0)throw new Error('Unclosed footer-creds span: refusing to replace unrelated footer content');
  return spans;
}
function syncCredentials(html){
  // Work only inside standard site footers. Independent log-in tools and embedded
  // documents without a site footer must remain unchanged.
  let touched=false;
  const locale=localeOf(html);
  const markup=renderCredentials(locale);
  let result=html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer\s*>/gi,footer=>{
    const opening=footer.match(/^<footer\b[^>]*>/i)[0];
    if(!hasClass(opening,'site-footer'))return footer;
    const legal=Array.from(footer.matchAll(/<div\b[^>]*>/gi)).find(match=>hasClass(match[0],'footer-legal'));
    if(!legal)return footer;
    touched=true;
    const at=legal.index+legal[0].length;
    const spans=findCredentialSpans(footer,at);
    // Remove all copies, whether legacy markerless, old badges, or already canonical.
    // Reinsert exactly once immediately inside footer-legal; preserve all other text.
    let output=footer;
    for(const span of spans.reverse())output=output.slice(0,span.start)+output.slice(span.end);
    return output.slice(0,at)+markup+output.slice(at);
  });
  if(!touched)return html;
  const styles=/<style\b[^>]*\bid\s*=\s*(["'])otc-footer-credentials-layout\1[^>]*>[\s\S]*?<\/style\s*>/gi;
  let seen=false;
  result=result.replace(styles,()=>seen?'':(seen=true,layout));
  if(!seen){
    if(!/<\/head\s*>/i.test(result))throw new Error('Standard footer requires an HTML head for approved credentials style');
    result=result.replace(/<\/head\s*>/i,match=>layout+'\n'+match);
  }
  return result;
}
function syncTree(root,{fragment='',check=false}={}){
  const fs=require('node:fs');
  const path=require('node:path');
  const excluded=new Set(['node_modules','public','lib','api','db','scripts','tests','docs','workflows','content','src']);
  const changed=[];
  let inspected=0,standard=0;
  function visit(dir){
    for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
      if(entry.name.startsWith('.')||excluded.has(entry.name))continue;
      const file=path.join(dir,entry.name);
      if(entry.isDirectory()){visit(file);continue}
      if(!entry.isFile()||!entry.name.toLowerCase().endsWith('.html'))continue;
      const rel=path.relative(root,file).split(path.sep).join('/');
      if(fragment&&!rel.includes(fragment))continue;
      const original=fs.readFileSync(file,'utf8');
      inspected++;
      const updated=syncCredentials(original);
      if(updated.includes('class="footer-creds-heading"'))standard++;
      if(original===updated)continue;
      changed.push(rel);
      if(!check)fs.writeFileSync(file,updated);
    }
  }
  visit(root);
  return {inspected,standard,changed};
}

module.exports=syncCredentials;
module.exports.renderCredentials=renderCredentials;
module.exports.layout=layout;
module.exports.syncTree=syncTree;
