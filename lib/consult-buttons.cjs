// 澳洲簽證頁與簽證交流頁：每張卡、每個版塊都有「立即諮詢」（2027-01-02 使用者要求）。可重複執行。
const fs=require('fs'),path=require('path');
const CSS='<style id="consult-css">html body .otc-consult,html body .otc-consult:visited{display:inline-flex!important;align-items:center;justify-content:center;background:#8b2e2e!important;color:#fff!important;border-radius:4px;padding:5px 12px!important;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}html body .cd-btns .otc-consult{flex:1 1 0;border-radius:0;min-height:36px}html body .cdm-foot{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between}</style>';
const btn=t=>`<a class="otc-consult" href="https://wa.me/447947991572?text=${encodeURIComponent('你好，想諮詢：'+t)}" target="_blank" rel="noopener">立即諮詢</a>`;
const text=s=>s.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
function add(html){
  html=html.replace(/<article\b[^>]*class="[^"]*cd-card[^"]*"[^>]*>[\s\S]*?<\/article>/g,card=>{
    if(/otc-consult|立即諮詢|諮詢代辦|wa\.me/.test(card))return card;
    const b=btn(text((card.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)||[,''])[1]));
    for(const cls of ['cd-btns','cdm-foot']){
      const re=new RegExp(`(<div class="${cls}">[\\s\\S]*?)(</div>)`);
      if(re.test(card))return card.replace(re,(m,a,z)=>a+b+z);
    }
    return card.replace('</article>',`<div class="cd-btns">${b}</div></article>`);
  });
  html=html.replace(/(<section\b[^>]*(?:class="otc-study-note"|id="english")[^>]*>)([\s\S]*?)(<\/section>)/g,(m,o,body,c)=>body.includes('otc-consult')?m:o+body+`<p>${btn(text((body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)||[,'澳洲移民'])[1]))}</p>`+c);
  if(html.includes('class="otc-consult"')&&!html.includes('id="consult-css"'))html=html.replace('</head>',CSS+'</head>');
  return html;
}
module.exports=root=>{
  const dirs=['zh/immigration-alliance/australia','zh/services/categories/visa',...fs.readdirSync(path.join(root,'zh/services')).filter(n=>n.startsWith('australia-')).map(n=>'zh/services/'+n)];
  for(const d of dirs){const f=path.join(root,d,'index.html');if(fs.existsSync(f)){const s=fs.readFileSync(f,'utf8'),n=add(s);if(n!==s)fs.writeFileSync(f,n);}}
};
