const st = require('./card-page-styles.cjs');
const data = require('./japan-employment-service.json');
module.exports = () => {
  // 題頭色塊寫各分區的實際說明
  let html = st.apHead(require('./website-gap-page.cjs')(data)).replace('</head>', st.apcss + st.rulecss + '</head>');
  for (const t of data.directory.tabs) html = html.replace(new RegExp('(data-gap-tab="' + t.id + '"><strong>[^<]*</strong><span>)[^<]*'), '$1' + t.note);
  return html;
};
