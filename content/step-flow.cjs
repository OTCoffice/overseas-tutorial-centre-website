// 流程步驟橫排（2026-12-05）：卡片 steps:[{label,key,text,tag}]，key 可含 <em> 標紅。
const P='html:root body:is(body,#otc-compact-layout)';
const CSS=`<style id="otc-step-flow">
${P} .fn-steps{display:grid;grid-template-columns:repeat(var(--fn-n,5),minmax(0,1fr));gap:10px;margin:4px 0 10px!important;padding:0!important;list-style:none}
${P} .fn-step{display:flex;flex-direction:column;background:#fff;border:1px solid #e4dcc8;border-radius:6px;padding:10px 11px!important;margin:0!important}
${P} .fn-no{display:inline-block;background:#1b263d;box-shadow:0 2px 0 #ae9340;color:#fff;font-size:11px!important;font-weight:700;line-height:1;padding:3px 5px;border-radius:3px;margin:0 6px 0 0}
${P} .fn-label{font-size:12px!important;color:#364152;font-weight:600}
${P} .fn-key{font-size:14px!important;font-weight:700;color:#1b263d;margin:8px 0 6px;line-height:1.35}
${P} .fn-key em{font-style:normal;color:#74333a;font-size:inherit!important;font-weight:inherit}
${P} .cd .cd-flow .cd-btns{display:none!important}
${P} .fn-step p{font-size:12px!important;line-height:1.6!important;color:#5b6472;margin:0 0 8px!important}
${P} .fn-tag{margin-top:auto;display:block;text-align:center;background:#f9f6ee;border:1px solid #e4dcc8;color:#1b263d;font-size:11px!important;font-weight:600;border-radius:3px;padding:4px 6px}
${P} .fn-tag a{color:inherit;font-weight:600;text-decoration:none}
${P} .cd .cd-flow{background:#fbf9f4}
@media(max-width:900px){${P} .fn-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:340px){${P} .fn-steps{grid-template-columns:1fr}}
</style>`;
const e=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const keyHtml=s=>e(s).replace(/&lt;em&gt;/g,'<em>').replace(/&lt;\/em&gt;/g,'</em>');
function renderSteps(steps){
  return `<ol class="fn-steps" style="--fn-n:${steps.length}">`+steps.map((s,i)=>`<li class="fn-step"><div><span class="fn-no">${String(i+1).padStart(2,'0')}</span><span class="fn-label">${e(s.label)}</span></div><div class="fn-key">${keyHtml(s.key)}</div><p>${e(s.text)}</p>${s.tag?`<span class="fn-tag">${e(s.tag)}</span>`:''}</li>`).join('')+'</ol>';
}
module.exports={STEP_CSS:CSS,renderSteps};
