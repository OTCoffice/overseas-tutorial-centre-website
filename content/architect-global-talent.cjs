const render = require('./canada-ee-page.cjs');
const data = require('./architect-global-talent.json');
module.exports = () => render(data)
  .replace('<a href="/zh/services/canada-express-entry/">加拿大EE</a> / ', '')
  .replace('<a class="page-parent-link" href="/zh/services/canada-express-entry/">', '<a class="page-parent-link" href="/zh/services/artist-visa/">');
