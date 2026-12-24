const st = require('./card-page-styles.cjs');
module.exports = () => st.apHead(require('./website-gap-page.cjs')(require('./schengen-unemployed.json'))).replace('</head>', st.apcss + st.rulecss + '</head>');
