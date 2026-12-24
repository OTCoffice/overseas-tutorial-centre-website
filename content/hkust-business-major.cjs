const st = require('./card-page-styles.cjs');
module.exports = () => st.apHead(require('./website-gap-page.cjs')(require('./hkust-business-major.json'))).replace('</head>', st.apcss + st.rulecss + '</head>');
