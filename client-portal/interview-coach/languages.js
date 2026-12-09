import {catalogue,aliases} from './language-catalog.js';
// Translate text nodes in place: preserve forms, event handlers and original records.
const endpoint='/api/interview-coach/?translate=1';
const nodes=new WeakMap(),attributes=new WeakMap(),cache=new Map();
for(const row of catalogue)for(const source of row)for(const [i,target]of ['en','zh','yue'].entries())cache.set(target+'\0'+source,row[i]);
for(const [source,key]of Object.entries(aliases)){const row=catalogue.find(r=>r.includes(key));if(row)for(const [i,target]of ['en','zh','yue'].entries())cache.set(target+'\0'+source,row[i]);}
let language='zh',revision=0,scheduled,working=false,failed=false,dirty=false;
try{const saved=localStorage.getItem('otc-interview-language');if(['en','zh','yue'].includes(saved))language=saved;}catch{}
const bar=document.createElement('aside');bar.id='page-language';bar.setAttribute('aria-label','Page language / 頁面語言');bar.innerHTML='<div><button data-language="en">English</button><button data-language="zh">繁體中文</button><button data-language="yue">廣東話</button></div><p id="translation-note"></p><p id="translation-state" role="status" aria-live="polite"></p><button id="translation-retry" hidden>Retry translation / 重試翻譯</button>';
document.querySelector('header').after(bar);
const labels={en:{note:'Whole-page reading translation. Original answers, recordings, teacher comments and text entered in forms stay unchanged. Photos are not translated. Written Chinese remains the required answer language for the writing exercise. Translation uses the existing OpenAI text service; avoid entering sensitive data.',busy:'Translating the whole page… Please wait before testing controls.',done:'Page translation complete.',error:'Some text could not be translated. Original text is preserved. Use Retry translation.',retry:'Retry translation'},zh:{note:'整頁翻譯供理解。原始回答、錄音、老師意見及表單輸入不會被改寫，照片不會翻譯。中文筆試仍以書面中文作答。翻譯使用現有 OpenAI 文字服務，請勿輸入敏感資料。',busy:'正在翻譯整頁，請稍候再測試操作。',done:'整頁翻譯完成。',error:'部分內容未能翻譯，原文仍然保留。請按重試翻譯。',retry:'重試翻譯'},yue:{note:'整頁翻譯幫你理解；原本嘅回答、錄音、老師意見同表單輸入唔會改寫，照片唔會翻譯。中文筆試仍然要用書面中文答。翻譯會用現有 OpenAI 文字服務，請勿輸入敏感資料。',busy:'正在翻譯成頁，請等一等先再測試操作。',done:'成頁翻譯完成。',error:'有部分內容未譯到，原文仲保留住。請撳重試翻譯。',retry:'重試翻譯'}};
function header(){document.documentElement.lang={en:'en',zh:'zh-Hant',yue:'yue-Hant-HK'}[language];bar.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===language)));bar.querySelector('#translation-note').textContent=labels[language].note;bar.querySelector('#translation-retry').textContent=labels[language].retry;}
function source(node){if(!nodes.has(node))nodes.set(node,node.nodeValue);return nodes.get(node);}
function textEntries(){const entries=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){
 const p=node.parentElement;if(!p||p.closest('#page-language,script,style,textarea,input,[hidden],[data-no-translate]'))continue;
 if(p.closest('#captions,#feedback')&&!document.getElementById('stop').disabled)continue;
 const raw=source(node),text=raw.trim();if(!/[A-Za-z\u3400-\u9fff]/.test(text)||/^(https?:\/\/\S+|[\w.+-]+@[\w.-]+)$/.test(text)||text.length>6000)continue;
 const targetNode=node;entries.push({text,set(value){if(targetNode.isConnected)targetNode.nodeValue=raw.replace(text,value);}});
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){if(el.closest('#page-language,script,style,[hidden],[data-no-translate]'))continue;let map=attributes.get(el);if(!map){map={};attributes.set(el,map);}for(const attr of ['placeholder','aria-label','title']){if(!el.hasAttribute(attr))continue;map[attr]??=el.getAttribute(attr);const text=map[attr];if(text?.trim()&&/[A-Za-z\u3400-\u9fff]/.test(text))entries.push({text,set:value=>el.setAttribute(attr,value)});}}
 return entries;
}
async function translate(texts,target){const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language:target,texts})});const data=await response.json();if(!response.ok)throw Error(data.error||'Translation failed');return data.translations;}
const observe=()=>observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open']});
function apply(entries){observer.disconnect();for(const entry of entries){
 let match=entry.text.match(/^(\d+) practice credit\(s\) (available|remaining)$/);
 if(match)cache.set(language+'\0'+entry.text,{en:match[1]+' practice session(s) '+match[2],zh:'可用面試次數：'+match[1],yue:'可用面試次數：'+match[1]}[language]);
 match=entry.text.match(/^已登入：(.+)，無需再次登入。$/);
 if(match)cache.set(language+'\0'+entry.text,{en:'Signed in as '+match[1]+'. No need to sign in again.',zh:entry.text,yue:'已登入：'+match[1]+'，唔使再登入。'}[language]);
 const translated=cache.get(language+'\0'+entry.text);if(translated)entry.set(translated);}observe();}
async function refresh(){if(working){dirty=true;return;}dirty=false;working=true;const version=revision,target=language;failed=false;header();bar.querySelector('#translation-retry').hidden=true;
 try{const entries=textEntries();apply(entries);const texts=[...new Set(entries.map(e=>e.text))].filter(t=>!cache.has(target+'\0'+t));
  if(texts.length)bar.querySelector('#translation-state').textContent=labels[target].busy;
  let batch=[],size=0;const flush=async()=>{if(!batch.length)return;const selected=batch;batch=[];size=0;const result=await translate(selected,target);result.forEach((t,i)=>cache.set(target+'\0'+selected[i],t));if(version===revision)apply(textEntries());};
  for(const text of texts){if(version!==revision)break;if(batch.length>=12||size+text.length>3000)await flush();batch.push(text);size+=text.length;}if(version===revision)await flush();
  if(version===revision&&!dirty)bar.querySelector('#translation-state').textContent=labels[target].done;
 }catch(error){failed=true;if(version===revision){bar.querySelector('#translation-state').textContent=labels[target].error+' '+error.message;bar.querySelector('#translation-retry').hidden=false;}}
 finally{working=false;if(version!==revision||dirty)schedule();}
}
function schedule(){clearTimeout(scheduled);scheduled=setTimeout(()=>refresh(),650);}
const observer=new MutationObserver(mutations=>{let changed=false;for(const m of mutations){if((m.target.nodeType===1?m.target:m.target.parentElement)?.closest('#page-language'))continue;if(m.type==='characterData')nodes.delete(m.target);changed=true;}if(changed&&!failed)schedule();});
bar.onclick=e=>{const button=e.target.closest('[data-language]');if(button){language=button.dataset.language;revision++;try{localStorage.setItem('otc-interview-language',language);}catch{}header();schedule();}};
bar.querySelector('#translation-retry').onclick=()=>{failed=false;schedule();};
window.otcI18n={async confirm(text){try{let translated=cache.get(language+'\0'+text);if(!translated){[translated]=await translate([text],language);cache.set(language+'\0'+text,translated);}return window.confirm(translated);}catch{bar.querySelector('#translation-state').textContent=labels[language].error;return false;}}};
header();observe();schedule();
