// 簽證／移民類頁面頁底小字聲明（2026-12-10 使用者要求）：
// OTC 只做前期陪跑準備，進入正式申請程序由專職執業律師或持牌移民顧問接手；OTC 不作法律代理。
// 放在分享條前，小字灰色，不顯眼。可重複執行；頁面重建後再跑。
// 用法：node scripts/apply-legal-note.cjs [路徑片段]
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const only = process.argv[2] || '';
const NOTE = '<p class="otc-legal-note" id="otc-legal-note" style="max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98">說明：OTC 負責前期準備（路線評估、文件清單、翻譯認證安排、材料整理與進度跟進）。進入正式申請或代理程序後，由專職執業律師或持牌移民顧問接手；OTC 不擔任法律代理，也不提供法律意見。</p>';
const SKIP = [/^zh\/insights\//, /^zh\/services\/pte-coaching\//];
const TITLE = /簽證|簽|居留|移民|入籍|永居|綠卡|工簽|擔保|公民|護照/;
function walk(d, out) {
  for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    const p = d + '/' + e.name;
    if (e.isDirectory()) walk(p, out); else if (e.name === 'index.html') out.push(p);
  }
  return out;
}
let n = 0;
for (const f of walk('zh', [])) {
  if (only && !f.includes(only)) continue;
  if (SKIP.some(r => r.test(f))) continue;
  let s = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const t = ((s.match(/<title>([^<]*)/) || [])[1] || '').split('｜').slice(0, 2).join('｜');
  const c = ((s.match(/aria-label="麵包屑">([\s\S]{0,400}?)<\/nav>/) || [])[1] || '');
  if (!(f.startsWith('zh/immigration-alliance/') || /移民聯盟|簽證/.test(c) || TITLE.test(t))) continue;
  s = s.replace(/<p class="otc-legal-note"[^>]*>[\s\S]*?<\/p>/g, '');
  const i = s.indexOf('<div class="page-utility-bar"');
  if (i < 0) continue;
  s = s.slice(0, i) + NOTE + s.slice(i);
  fs.writeFileSync(path.join(ROOT, f), s);
  n++;
}
console.log('legal note pages:', n);
