// Opt-in hero revision for explicitly approved pages; no global redesign.
const {heroFacts}=require('./hero-facts.cjs');
const facts=require('./hero-facts.json');
const routes=new Set(['/zh/services/chinese-major-conversion/','/zh/services/chinese-major-masters/','/zh/services/runxue/','/zh/services/australia-study/','/zh/services/new-zealand-study/','/zh/services/internship-coaching/','/zh/services/europe-exchange-support/','/zh/services/chsi-report-guide/']);
module.exports=function refineHero(html,route){
 if(!routes.has(route))return html;
 if(!html.includes('data-hero-refined='))html=html.replace('class="page-hero services-hero"','class="page-hero services-hero" data-hero-refined="true"');
 const link='<link rel="stylesheet" href="/assets/recent-hero.css?v=20261213a">';
 if(!html.includes('/assets/recent-hero.css'))html=html.replace('</head>',link+'</head>');
 return heroFacts(html,facts[route.replace(/\/$/,'')]||facts[route]);
};
