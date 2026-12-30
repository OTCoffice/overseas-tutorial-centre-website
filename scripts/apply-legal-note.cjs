// 簽證／移民類頁面頁底小字聲明（2026-12-10 使用者要求）：
// OTC 只做前期陪跑準備，進入正式申請程序由專職執業律師或持牌移民顧問接手；OTC 不作法律代理。
// 放在分享條前，小字灰色，不顯眼。可重複執行；頁面重建後再跑。
// 用法：node scripts/apply-legal-note.cjs [路徑片段]
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const only = process.argv[2] || '';
const NOTE = '<p class="otc-legal-note" id="otc-legal-note" style="max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98">說明：OTC 負責前期準備（路線評估、文件清單、翻譯認證安排、材料整理與進度跟進）。進入正式申請或代理程序後，由專職執業律師或持牌移民顧問接手；OTC 不擔任法律代理，也不提供法律意見。</p>';
// 2026-12-12 使用者確認：境外客戶的國別說明。澳洲、愛爾蘭可在境外代理；紐西蘭境外只豁免學生簽證；加拿大不可（沿用預設說明）。
const P = (id, t) => '<p class="otc-legal-note" id="' + id + '" style="max-width:1120px;margin:18px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98">' + t + '</p>';
const AU = P('otc-legal-note', '說明：海外督導的澳洲移民顧問身在澳洲境外，為澳洲境內及境外客戶提供簽證移民諮詢、申請材料準備與遞交代理服務。澳洲《1958年移民法》的代理註冊規定不適用於在澳洲境外提供的移民協助，海外督導並非移民代理註冊局（OMARA）註冊代理，亦不在澳洲境內提供移民協助。');
const IE = P('otc-legal-note', '說明：海外督導為身在愛爾蘭境外的客戶，提供愛爾蘭簽證及移民諮詢、申請材料準備與遞交代理服務。愛爾蘭目前不設移民顧問註冊或發牌制度；海外督導不是愛爾蘭執業律師，不提供愛爾蘭法律意見。');
const NZ = P('otc-legal-note-nz', '說明（紐西蘭）：依照紐西蘭《2007年移民顧問發牌法》，在紐西蘭境外只就學生簽證提供意見屬豁免範圍，海外督導在境外辦理紐西蘭學生簽證；工作、居留等其他紐西蘭簽證，由紐西蘭持牌移民顧問或律師辦理，海外督導只做前期準備。');
// 2026-12-30 使用者要求：德國移民政策頁的服務聲明（德國《法律服務法》將個案法律評估保留予律師）。
const DE = P('otc-legal-note', '服務聲明：海外督導（Overseas Tutorial Centre Ltd，公司編號 11060519）就德國簽證及居留事項提供的服務，限於公開規定的一般說明、按使領館公佈清單整理及核對文件齊全、填表協助、翻譯與認證安排、預約及進度跟進。上述服務屬文書及行政協助，不屬德國《法律服務法》（RDG）所指的法律服務，本公司在此範圍內依法提供服務。海外督導不就個案作法律評估，不代寫拒簽申訴，不代表客戶與簽證機關或移民局交涉；需要法律意見時，由客戶另行委託德國執業律師。簽證及居留結果由主管機關決定。身在中國大陸的客戶，出入境中介事項須由依法備案的當地機構辦理。') +
  '<p class="otc-legal-note" style="max-width:1120px;margin:8px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98"><b style="color:#364152">培訓紀錄（5 個國家）</b>　負責顧問 Maria Xiao 接受過英國、澳洲、美國、紐西蘭、加拿大的留學代理培訓。以下屬教育代理培訓，不是移民或法律執業資格，當中沒有德國課程。<a href="/zh/services/otc-credentials/">查看證書</a></p>' +
  '<p class="otc-legal-note" style="max-width:1120px;margin:8px auto 6px;padding:0 16px;font-size:11px;line-height:1.6;color:#8a8f98;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px"><span style="display:block;border:1px solid #d9dce1;border-radius:4px;padding:8px 10px"><b style="display:block;color:#364152">英國</b><span style="display:block">British Council 英國代理及顧問培訓</span><span style="display:block">認證顧問，證書 122644</span></span><span style="display:block;border:1px solid #d9dce1;border-radius:4px;padding:8px 10px"><b style="display:block;color:#364152">澳洲</b><span style="display:block">ICEF 澳洲教育代理培訓；Study NT 北領地代理培訓</span><span style="display:block">合資格顧問 QEAC 15434；北領地結業</span></span><span style="display:block;border:1px solid #d9dce1;border-radius:4px;padding:8px 10px"><b style="display:block;color:#364152">美國</b><span style="display:block">ICEF 美國代理培訓（USATC）</span><span style="display:block">2026 年 12 月通過考試</span></span><span style="display:block;border:1px solid #d9dce1;border-radius:4px;padding:8px 10px"><b style="display:block;color:#364152">紐西蘭</b><span style="display:block">ICEF 紐西蘭代理培訓（NZEAC）</span><span style="display:block">完成培訓</span></span><span style="display:block;border:1px solid #d9dce1;border-radius:4px;padding:8px 10px"><b style="display:block;color:#364152">加拿大</b><span style="display:block">ICEF 加拿大代理課程（CCEA）</span><span style="display:block">修畢課程</span></span></p>';
function pick(f, t) {
  const au = /australia/.test(f);
  const nz = /new-zealand|(^|[\/-])nz([\/-]|$)/.test(f) || /紐西蘭|新西蘭|紐國/.test(t);
  const ie = /ireland|irish/.test(f);
  if (f === 'zh/immigration-alliance/germany/index.html') return DE;
  const out = [];
  if (au) out.push(AU); else if (ie) out.push(IE); else out.push(NOTE);
  if (nz) out.push(NZ);
  return out.join('');
}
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
  s = s.slice(0, i) + pick(f, t) + s.slice(i);
  fs.writeFileSync(path.join(ROOT, f), s);
  n++;
}
console.log('legal note pages:', n);
