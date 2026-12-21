// Only count concrete cards. Leave rating, fee, time and other non-inventory
// numbers alone. A guide can have its own panel and no result cards.
module.exports = function counts(s) {
  if (!s.includes('class="cd-grid"') || !s.includes('class="cd-tab')) return s;
  const cards = [...s.matchAll(/<article\b[^>]*class="cd-card\b[^>]*>/g)];
  if (!cards.length) return s;
  const tabs=new Map(),groups=new Map();
  for (const [tag] of cards) {
    for (const [by,attr] of [[tabs,'tab'],[groups,'sec']]) {
      const name=tag.match(new RegExp(' data-'+attr+'="([^"]+)"'))?.[1];
      if (name) by.set(name,1+(by.get(name)||0));
    }
  }
  return s.replace(/(<span class="cd-count">)\d+(<\/span>)/,(_,a,b)=>a+cards.length+b)
    .replace(/<a [^>]*data-cd-tab="([^"]+)"[^>]*>[\s\S]*?<\/a>/g,(a,k)=>{
      if (!tabs.has(k)||!a.includes('class="hf-count"'))return a;
      return a.replace(/(<span class="hf-count">（|<span class="hf-more">看 )\d+( 項)/g,(_,l,r)=>l+tabs.get(k)+r);
    })
    .replace(/<div class="cd-sec"[^>]*data-sec="([^"]+)"[^>]*>[\s\S]*?<\/div>/g,(a,k)=>
      groups.has(k)?a.replace(/<em>\d+ 項<\/em>/,'<em>'+groups.get(k)+' 項</em>'):a);
};
