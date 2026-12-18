// Read-only occupational evidence. No salary predictions or cross-country extrapolation.
async function defaultSql(){
 if(!process.env.OTC_EDUCATION_DATABASE_URL)return null;
 const {neon}=await import('@neondatabase/serverless');
 return neon(process.env.OTC_EDUCATION_DATABASE_URL);
}
function createHandler({getSql=defaultSql,loadPsc=()=>import('./education-psc-coop.mjs')}={}){
 return async function(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'GET required'});
 if(req.query?.kind!==undefined){
  res.setHeader('Cache-Control','no-store');
  if(req.query.kind!=='psc-coop')return res.status(400).json({error:'未知職涯查詢類型'});
  try{
   const {lookupPscCoop,parsePscLookupQuery}=await loadPsc();
   let params;try{params=parsePscLookupQuery(req.query)}catch{return res.status(400).json({error:'請只填寫加拿大院校及課程名稱（非個人資料）'})}
   const sql=await getSql();
   if(!sql)return res.status(503).json({error:'升學數據庫尚未啟用'});
   return res.status(200).json(await lookupPscCoop(sql,params.institution,params.programme));
  }catch{return res.status(503).json({error:'暫時無法查詢加拿大實習資料'})}
 }
 const query=req.query||{};
 const allowed=new Set(['otcEducation','country','q']);
 const country=typeof query.country==='string'?query.country.toUpperCase():'';
 const q=typeof query.q==='string'?query.q.trim():'';
 if(Object.keys(query).some(k=>!allowed.has(k))||(query.otcEducation!==undefined&&query.otcEducation!=='outcomes')||(query.q!==undefined&&typeof query.q!=='string')||!/^[A-Z]{2}$/.test(country)||q.length>100||/[\x00-\x1f\x7f]/.test(q))return res.status(400).json({error:'請核對就業地及職業搜尋字詞'});
 try{
  const sql=await getSql();
  if(!sql)return res.status(503).json({error:'升學數據庫尚未啟用'});
  const term='%'+q.replace(/[\\%_]/g,'\\$&')+'%';
  const rows=await sql`SELECT o.country,o.subject_or_occupation,o.metric,o.value,o.unit,o.cohort,o.geography,o.source_url,o.reviewed_on,r.licence FROM otc_education.outcomes o JOIN otc_education.releases r ON r.id=o.release_id WHERE o.country=${country} AND o.subject_or_occupation ILIKE ${term} ORDER BY o.subject_or_occupation,o.metric,o.reviewed_on DESC LIMIT 201`;
  return res.status(200).json({rows:rows.slice(0,200),truncated:rows.length>200,notice:'薪酬為指定地區、年度及人群的統計；職業增長為官方預測，並非個人收入、就業或錄取保證。空結果不代表職業前景不佳。'});
 }catch{res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'暫時無法查詢職涯資料'})}
 };
}
module.exports=createHandler();
module.exports.createHandler=createHandler;
