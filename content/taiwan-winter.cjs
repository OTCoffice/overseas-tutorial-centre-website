const fs = require('node:fs');
const path = require('node:path');
const { pageShell } = require('../site');
const page = require('./taiwan-winter.json');

module.exports = () => {
  const body = fs.readFileSync(path.join(__dirname, 'taiwan-winter-body.html'), 'utf8');
  const html = pageShell({
    title: page.titleZh,
    lang: 'zh-Hant',
    locale: 'zh',
    path: page.path,
    description: page.summaryZh,
    image: page.shareImageZh + '?v=' + page.socialImageVersion,
    imageWidth: page.socialImageWidth,
    imageHeight: page.socialImageHeight,
    imageAlt: '台灣冬校｜2027 高中營隊與大學研習',
    bodyClass: 'winter',
    body: body + '<script defer src="/assets/taiwan-winter-20261213.js"></script>',
  });

  // This approved page includes its own responsive styles for the shared site shell.
  return html
    .replace(/<link rel="stylesheet" href="[^"]*styles\.css\?[^"]*">/, '<link rel="stylesheet" href="/assets/taiwan-winter-20261213.css">')
    .replace('<body class="winter">', '<body class="winter" id="otc-compact-layout">');
};
