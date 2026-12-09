// 用法：node scripts/render-publishing-house.cjs → zh/publishing/index.html，然後跑 hero-facts
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '../zh/publishing/index.html');
fs.writeFileSync(out, require('../content/publishing-house.cjs')());
console.log('ok', out);
