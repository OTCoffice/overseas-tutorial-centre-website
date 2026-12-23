// 2026-12-23：代辦按鈕一律「評估報價」（連 WhatsApp），頁上沒有付款連結時移除提示。
// 收費服務頁：Stripe 付款連結旁加「付款前請先下載閱讀《資料保密承諾》」（2026-12-07 使用者確認）。可重複執行。
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const NOTE='<p class="otc-pay-note" style="margin:6px 0 0;font-size:12px;line-height:1.6;color:#74333a">付款前請先下載閱讀<a href="/downloads/otc-confidentiality-undertaking.pdf" download style="color:#74333a;font-weight:700">《資料保密承諾》</a>，填妥簽名後回傳 office@overseasuk.com｜<a href="/zh/confidentiality/" style="color:#74333a">說明</a></p>';
const files=process.argv.slice(2).length?process.argv.slice(2):(()=>{const out=[];const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name==='index.html')out.push(p);}};walk(path.join(root,'zh'));return out;})();
let n=0;
for(const f of files){let s=fs.readFileSync(f,'utf8');if(!s.includes('buy.stripe.com')&&!s.includes('otc-pay-note'))continue;const o=s;
 s=s.replace(/<p class="otc-pay-note"[^]*?<\/p>/g,'');
 s=s.replace(/<div class="cd-btns">((?:(?!<\/div>)[^])*?buy\.stripe\.com(?:(?!<\/div>)[^])*?)<\/div>/g,(m)=>m+NOTE);
 s=s.replace(/<table>((?:(?!<\/table>)[^])*?buy\.stripe\.com(?:(?!<\/table>)[^])*?)<\/table>(<\/div>)?/g,(m)=>m+NOTE);
 if(s!==o){fs.writeFileSync(f,s);n++;}}
console.log('pay notes:',n,'files');
