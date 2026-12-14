(() => {
  const $ = selector => document.querySelector(selector);
  const form = $('.filter');
  const query = $('#query'), region = $('#region'), degree = $('#degree'), field = $('#field');
  const dialog = $('dialog[aria-labelledby="detail-title"]');
  const chosen = new Set();
  let comparing = false;
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/台/g,'臺').replace(/\s+/g,'');
  const aliases = {tnua:'北藝大TNUA',hkapa:'香港演藝HKAPA',uk0:'溫布頓倫藝',uk4:'皇家戲劇',wits2:'威特沃特斯蘭德',ucln:'阿爾伯塔',ubc:'英屬哥倫比亞卑詩',ntuuk:'諾丁漢特倫特',kt:'韓藝綜K-Arts',bhtnow:'柏林工藝BHT'};
  const cards = [...document.querySelectorAll('.cd-card')].map(node => {
    const {region,degree,roles} = node.dataset;
    const key = node.id.slice(7);
    const country = region;
    const template = node.querySelector('template');
    const index = normalize([node.textContent,template.content.textContent,aliases[key]||'',country,degree,roles].join(' '));
    const pick = node.querySelector('.pick');
    const name = node.querySelector('h3').textContent;
    pick.addEventListener('click', () => {
      if(chosen.has(node)) chosen.delete(node);
      else if(chosen.size<3) chosen.add(node);
      if(!chosen.size) comparing=false;
      update();
    });
    node.querySelector('.cdx-btn').addEventListener('click',() => {
      $('#detail-title').textContent=name;
      $('#detail-content').replaceChildren(template.content.cloneNode(true));
      dialog.showModal();
      dialog.scrollTop=0;
    });
    return {node, index, region, degree, roles, pick};
  });
  function update(){
    const terms=query.value.trim().split(/\s+/).map(normalize);
    let shown=0;
    for(const card of cards){
      const picked=chosen.has(card.node);
      const match=comparing ? picked :
        (!region.value || region.value===card.region)
        && (!field.value || card.roles.includes(field.value))
        && (!degree.value || degree.value===card.degree)
        && terms.every(word=>card.index.includes(word));
      card.node.hidden=!match;
      if(match) shown++;
      card.pick.setAttribute('aria-pressed',String(picked));
      card.pick.disabled=!picked && chosen.size===3;
      card.pick.textContent=picked?'✓ 已選':'＋ 比較';
    }
    $('#total').textContent=shown+' / '+cards.length+' 所';
    $('.empty').hidden=shown!==0;
    $('.comparison').hidden=!chosen.size;
    $('#selected').textContent='已選 '+chosen.size+' / 3 所';
    $('#shortlist').textContent=comparing?'返回篩選':'只看已選';
  }
  function clearFilters(){
    query.value=region.value=degree.value=field.value='';
    comparing=false;
  }
  form.hidden=false;
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',()=>{comparing=false;update();});
  form.addEventListener('reset',e=>{e.preventDefault();clearFilters();update();});
  $('#shortlist').addEventListener('click',()=>{comparing=!comparing;update();});
  $('#unpick').addEventListener('click',()=>{chosen.clear();comparing=false;update();});
  dialog.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')) dialog.close();});
  document.querySelectorAll('[data-field], #hero-facts a').forEach(a=>a.addEventListener('click',()=>{
    if(!['#topic-1','#masters'].includes(a.hash))return;
    clearFilters();
    if(a.hash==='#masters') degree.value='碩士';
    if(a.dataset.field) field.value=a.dataset.field;
    update();
  }));
  if(location.hash==='#masters') degree.value='碩士';
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#masters'){clearFilters();degree.value='碩士';update();}
  });
  update();
})();
