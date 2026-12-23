const {apcss,rulecss,apHead}=require('./card-page-styles.cjs');
const notes=['校門口、市中心、沿線','宿舍與月租行情','期限、押金、退租','擔保、房補、月票','治安、付款、清單','初評、協助、範圍'];
module.exports=()=>{let i=0;return apHead(require('./website-gap-page.cjs')(require('./france-rental-support.json'))).replace(/<span>查看相關資料<\/span>/g,()=>'<span>'+notes[i++]+'</span>').replace('</head>',apcss+rulecss+'</head>');};
