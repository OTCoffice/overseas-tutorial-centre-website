// Supplemental guidance belongs inside the existing subject page, outside the card count.
const style = `<style>
html body section.otc-study-note{max-width:1080px;margin:20px auto;padding:14px 16px!important;background:#f7f5ed;border:1px solid #ded8c9;border-left:3px solid #ae9340;scroll-margin-top:96px;overflow-wrap:anywhere;box-sizing:border-box}
html body section.otc-study-note h2{margin:0 0 8px!important;padding:0!important;border:0!important;color:#1b263d;font-size:16px;line-height:1.5}
html body section.otc-study-note p{margin:6px 0;font-size:13px;line-height:1.75;color:#354154}
html body section.otc-study-note p:last-child{margin:10px 0 0;font-size:12px;color:#52626e}
html body section.otc-study-note a,.cd .cd-card a.study-link{color:#74333a;text-decoration:underline;text-underline-offset:3px}
html body section.otc-study-note a:focus-visible,.cd .cd-card a.study-link:focus-visible{outline:2px solid #236b72;outline-offset:2px}
@media(max-width:700px){html body section.otc-study-note{margin:14px auto;padding:11px 12px!important}html body section.otc-study-note p{font-size:12px}}
html body section.otc-study-note time{display:inline-block;white-space:nowrap}
</style>`;
function renderStudyNote(note) {
  const { id, heading, paragraphs, sources, verified } = note;
  const links = sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`).join(' ｜ ');
  const [year, month, day] = verified.split('-');
  const body = paragraphs.map(text => `<p>${text}</p>`).join('');
  return `<section class="otc-study-note" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${heading}</h2>${body}<p>${links}　<time datetime="${verified}">核對於 ${year} 年 ${Number(month)} 月 ${Number(day)} 日</time></p></section>`;
}
module.exports = { renderStudyNote, style };
