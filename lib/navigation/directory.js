// Filtering remains owned by the page. Keep group headings in sync and make
// direct links reveal their targets, including after a different filter was used.
(() => {
  const hero=document.querySelector('#hero-facts');
  const directory=document.querySelector('.cd-bar[data-taxonomy]')?.closest('.cd');
  const tabs=directory ? [...directory.querySelectorAll('.cd-tab')] : [];
  const grid=directory?.querySelector('.cd-grid');
  if (grid) {
    // Use the standard detail dialog for the second level of school navigation.
    if(directory.dataset.category==='study') {
      const labelSchools=()=>{
        for(const card of grid.querySelectorAll('.cd-card[data-sec="school-admissions"]')){
          const button=card.querySelector('.cd-more-btn');
          if(button && card.querySelector('template.cd-more')?.content.querySelector('.school-destinations')){
            button.textContent='按國家選校';
            button.setAttribute('aria-label',card.querySelector('h3').textContent+'，按國家選校');
          }
        }
      };
      if(document.readyState==='complete')labelSchools();
      else document.addEventListener('DOMContentLoaded',labelSchools,{once:true});
    }
    const sections=[];
    for(const child of grid.children) {
      if(child.classList.contains('otc-section')) sections.push({title:child,cards:[]});
      if(child.classList.contains('cd-card')) sections.at(-1)?.cards.push(child);
    }
    const isIndex=directory.querySelector('[data-service-index]');
    const categories=isIndex?[...grid.querySelectorAll('.cd-sec')]:[];
    const indexedCards=isIndex?[...grid.querySelectorAll('.cd-card')]:[];
    // Three of the older service indexes have static controls without handlers.
    const search=directory.querySelector('.cd-search');
    if(isIndex && search && !search.oninput && tabs.every(b=>!b.onclick)){
      let tab='all';
      const filter=()=>{
        const query=search.value.trim().toLowerCase();
        let n=0;
        for(const item of indexedCards){
          const match=(tab==='all'||tab===item.dataset.tab)&&(item.textContent+' '+(item.dataset.keywords||'')).toLowerCase().includes(query);
          item.style.display=match?'':'none';
          if(match)n++;
        }
        for(const button of tabs)button.classList.toggle('on',button.dataset.tab===tab);
        directory.querySelector('.cd-count').textContent=String(n);
        directory.querySelector('.cd-empty').style.display=n?'none':'block';
      };
      tabs.forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;filter()}));
      search.addEventListener('input',filter);
    }
    const update=()=>{
      for(const heading of categories) {
        const siblings=indexedCards.filter(c=>c.dataset.sec===heading.dataset.sec&&c.style.display!=='none'&&!c.hidden);
        const hide=!siblings.length;
        if(heading.hidden!==hide)heading.hidden=hide;
        if(heading.style.display!==(hide?'none':''))heading.style.display=hide?'none':'';
        const count=heading.querySelector('em');
        if(count)count.textContent=siblings.length+' 項';
      }
      for (const {title,cards} of sections) {
        const hide=!cards.some(c=>!c.hidden && c.style.display!=='none' && getComputedStyle(c).display!=='none');
        if(title.hidden!==hide)title.hidden=hide;
      }
      for(const b of tabs)b.setAttribute('aria-pressed',String(b.classList.contains('on')));
    };
    update();
    new MutationObserver(update).observe(directory,{attributes:true,subtree:true,attributeFilter:['style','hidden','data-lv']});
    directory.addEventListener('click',e=>{if(e.target.closest('.cd-tab,.lvf button'))update()});
  }
  function reveal(target) {
    for (let n=target;n;n=n.parentElement) if(n.tagName==='DETAILS') n.open=true;
    if(!directory?.contains(target))return;
    const search=directory.querySelector('.cd-search');
    if(search?.value){search.value='';search.dispatchEvent(new Event('input',{bubbles:true}))}
    const section=target.closest('.cd-sec,.cd-card');
    if(!section)return;
    const card=section.matches('.cd-card') ? section : section.nextElementSibling;
    if(card && getComputedStyle(card).display==='none')directory.querySelector('.lvf button[data-lv=""]')?.click();
    const button=tabs.find(b=>b.dataset.tab===card?.dataset.tab);
    if (button && (section.style.display==='none'||card.style.display==='none'||section.hidden||card.hidden)) button.click();
  }
  hero?.addEventListener('click',event=>{
    const a=event.target.closest('a[href^="#"]');
    if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(a.hash.startsWith('#sec-type-')) document.querySelector('.gu-views button[data-view="type"]')?.click();
    const dest=document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if(dest)reveal(dest);
  },true);
  window.addEventListener('hashchange',()=>{
    const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(target && directory?.contains(target)){reveal(target);target.scrollIntoView({block:'start'})}
  });
})();
