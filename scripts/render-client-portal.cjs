const fs=require('node:fs');
fs.mkdirSync('client-portal/manage',{recursive:true});
fs.writeFileSync('client-portal/index.html',require('../content/client-portal.cjs')());
fs.writeFileSync('client-portal/manage/index.html','<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>OTC 客戶服務工作台</title><link rel="stylesheet" href="/client-portal/manage/admin.css?v=20261121-payments8"></head><body><div style="padding:12px 20px"><a href="/client-portal/eligibility/#review">留學與移居資格方案核對</a></div><div id="client-app"><p>正在載入管理工作台…</p></div><script src="/client-portal/app.js?v=20261216-portfolio" defer></script></body></html>');
