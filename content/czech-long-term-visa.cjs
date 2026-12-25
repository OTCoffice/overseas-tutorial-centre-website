const st = require('./card-page-styles.cjs');
module.exports = () => st.apHead(require('./website-gap-page.cjs')(require('./czech-long-term-visa.json'))).replace('</head>', st.apcss + st.rulecss + '</head>');
