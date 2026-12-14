const { mkdirSync, writeFileSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const product = require('../content/hsuhk-fin2001.json');
const render = require('../content/hsuhk-fin2001.cjs');

const destination = resolve(__dirname, '..', product.path.slice(1), 'index.html');
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, render(), 'utf8');
