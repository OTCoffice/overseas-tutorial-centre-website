// 規則卡通用轉換（2026-12-06）：把已渲染的 .cd-card 轉成結論色標＋小方塊＋要點小格＋數字標色。
// 用法：html = require('./rule-card.cjs').richify(html, { verdict: {卡片id或標題: 'ok'|'no'|'tbd'} })
const NO = /不可|不能|不算|不收|不用買|不保證|保證成功|禁止|警惕|防騙|須離境|綁|拒|取消|風險|過期|截止|限制|不延|買擔保|稅/;
const OK = /可以|可先|可申|可轉|可帶|能轉|免費|免|適用|自由|永居|升級|入籍|團聚|主路|推薦|開放|直接|首選|互惠/;
const num = s => s.replace(/((?:[€£$¥]|AUD|NZD|SGD|CAD|HK\$|S\$|A\$)\s?[\d,.]+[\d]*(?:\s?(?:萬|千))?|[\d,.]*\d+(?:\.\d+)?\s?(?:%|分|個月|個工作日|週|周|天|年|歲|小時|時|萬|人|項|級|次))/g, '<b class="ap-num">$1</b>');
const strip = s => s.replace(/<[^>]+>/g, '').trim();
function verdictOf(badge, title, opt) {
  const o = (opt.verdict || {});
  if (o[title]) return o[title];
  const k = badge + ' ' + title;
  if (NO.test(k)) return 'no';
  if (OK.test(k)) return 'ok';
  if (/看情況|視情況|分情況|待|未定|擬/.test(k)) return 'tbd';
  return 'info';
}
function richify(html, opt = {}) {
  return html.replace(/<article class="(cd-card[^"]*)"([^>]*)>([\s\S]*?)<\/article>/g, (m, cls, attrs, body) => {
    if (/ap-head|ap-v /.test(body)) return m;
    const id = (attrs.match(/id="([^"]+)"/) || [])[1] || '';
    const top = body.match(/<div class="cd-top">([\s\S]*?)<\/div>/);
    const region = top ? strip((top[1].match(/<span class="cd-region">([\s\S]*?)<\/span>/) || [, ''])[1]) : '';
    const badge = top ? strip((top[1].match(/<span class="cd-badge">([\s\S]*?)<\/span>/) || [, ''])[1]) : '';
    const h3 = (body.match(/<h3>([\s\S]*?)<\/h3>/) || [, ''])[1];
    const title = strip(h3);
    const v = (opt.verdict || {})[id] || verdictOf(badge, title, opt);
    const chip1 = strip((body.match(/<div class="cd-chips">\s*<span>([\s\S]*?)<\/span>/) || [, ''])[1]);
    const label = badge || chip1 || ({ ok: '可以', no: '注意', tbd: '看情況', info: '要點' })[v];
    let out = body;
    if (top) out = out.replace(top[0], `<div class="cd-top ap-head"><span class="ap-uni">${region}</span><span class="ap-v ${v}">${label}</span></div>`);
    else out = `<div class="cd-top ap-head"><span class="ap-uni"></span><span class="ap-v ${v}">${label}</span></div>` + out;
    out = out.replace(/<div class="cd-chips">([\s\S]*?)<\/div>/, (_, c) => `<div class="ap-tags">${c}</div>`);
    out = out.replace(/<dl class="em-facts">([\s\S]*?)<\/dl>/, (_, c) => {
      const rows = [...c.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map(r => `<dt>${r[1]}</dt><dd>${num(r[2])}</dd>`).join('');
      return `<div class="ap-g"><b>要點</b><dl>${rows}</dl></div>`;
    });
    out = out.replace(/<(p|div) class="cd-desc">([\s\S]*?)<\/\1>/, (_, t, c) => `<${t} class="cd-desc ap-body">${num(c)}</${t}>`);
    return `<article class="${cls}"${attrs}>${out}</article>`;
  });
}

// programmes 款卡片：p.rich = {v, vt, en, groups:[[標題,[[dt,dd,class]]]], hl}，替換 cd-top 至 cd-more 之間的內容。
const escH = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function programmeRich(cardHtml, p) {
  if (!p || !p.rich) return cardHtml;
  const r = p.rich;
  const top = `<div class="cd-top ap-head"><span class="ap-uni">${escH(p.region)}</span><span class="ap-v ${r.v}">${escH(r.vt)}</span></div>`;
  const h3 = `<h3>${escH(p.code)} <span>${escH(p.title)}</span> <span class="ap-en">${escH(r.en)}</span></h3>`;
  const tags = (p.chips || []).length ? `<div class="ap-tags">${p.chips.map(x => `<span>${escH(x)}</span>`).join('')}</div>` : '';
  const groups = r.groups.map(([t, rows]) => `<div class="ap-g"><b>${escH(t)}</b><dl>${rows.map(([a, b, c]) => `<dt>${escH(a)}</dt><dd${c ? ` class="${c}"` : ''}>${b ? escH(b) : '✓'}</dd>`).join('')}</dl></div>`).join('');
  const body = `${top}\n${h3}\n${tags}<p class="cd-desc ap-body">${escH(p.intro)}</p>${groups}<p class="ap-hl"><b>一句話：</b>${escH(r.hl)}</p>\n`;
  const a = cardHtml.indexOf('<div class="cd-top">'), b = cardHtml.indexOf('<template class="cd-more">');
  if (a < 0 || b < 0) return cardHtml;
  return cardHtml.slice(0, a) + body + cardHtml.slice(b);
}

// 把 desc 開頭的 <p class="ap-top">…<p class="ap-en"> 移入卡頂與 h3（renderCardDirectory 輸出用）。
function liftTop(html) {
  return html.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span>(?:<span class="cd-badge[^"]*">[^<]*<\/span>)?<\/div>\s*<h3>([^<]*)<\/h3>([\s\S]*?<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
}
const css = '<style id="rule-card-auto">html:root body .ap-v{flex:none;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:4px;white-space:nowrap;color:#fff!important}html:root body .ap-v.ok{background:#2f6b4f!important}html:root body .ap-v.no{background:#74333a!important}html:root body .ap-v.tbd{background:#ae9340!important}html:root body .ap-v.info{background:#1b263d!important}html:root body .cd-card:has(.ap-v.ok){border-top:3px solid #2f6b4f!important}html:root body .cd-card:has(.ap-v.no){border-top:3px solid #74333a!important}html:root body .cd-card:has(.ap-v.tbd){border-top:3px solid #ae9340!important}html:root body .cd-card:has(.ap-v.info){border-top:3px solid #1b263d!important}html body .cd .ap-num,html body .ap-num{font-weight:700;color:#74333a}html body .cd .ap-body{font-size:12.5px;line-height:1.6;color:#374151;-webkit-line-clamp:unset!important;display:block!important;max-height:none!important;overflow:visible!important}html body .cd-card .ap-tags span{font-size:12px;padding:2px 8px;border:1px solid #e3d9bf;background:#fbf8f0;border-radius:4px;color:#1b263d}html body .cd-card .ap-tags{display:flex;flex-wrap:wrap;gap:6px}html body .cd-card .ap-g{margin:6px 0 0;padding:7px 9px;background:#f7f5ef;border-radius:5px}html body .cd-card .ap-g>b{display:block;font-size:11px;color:#ae9340;letter-spacing:.06em;margin-bottom:3px}html body .cd-card .ap-g dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12.5px;line-height:1.55}html body .cd-card .ap-g dt{color:#6b7280;white-space:nowrap}html body .cd-card .ap-g dd{margin:0;color:#1b263d}html body .cd-card .ap-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}html body .cd-card .ap-uni{font-size:12px;font-weight:700;color:#1b263d}html body .cd-card h3 .ap-en{font-family:Georgia,serif;font-weight:600;font-size:.85em;color:#74333a;margin-left:4px}html body .cd-card .ap-g dd.ap-yes{font-weight:700;color:#2f6b4f}html body .cd-card .ap-g dd.ap-no{font-weight:700;color:#74333a}html body .cd-card .ap-g dd.ap-tbd{font-weight:700;color:#8a6d1f}html body .cd-card .ap-g dd.ap-fee{font-weight:700;color:#74333a}html body .cd-card .ap-g dd.ap-score{font-weight:600;color:#1b263d}html body .cd-card .ap-hl{font-size:12.5px;margin:6px 0 0;color:#374151}html body .cd-card .ap-hl b{color:#74333a}</style>';
module.exports = { richify, css, programmeRich, liftTop };
