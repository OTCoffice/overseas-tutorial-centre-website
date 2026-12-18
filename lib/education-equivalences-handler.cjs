// Separate public guidance lookup, not a conversion or eligibility calculator.
async function defaultSql(){
 if(!process.env.OTC_EDUCATION_DATABASE_URL)return null;
 const {neon}=await import('@neondatabase/serverless');
 return neon(process.env.OTC_EDUCATION_DATABASE_URL);
}
function createHandler({getSql=defaultSql}={}){
 return async function(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'GET required'});
 const country=typeof req.query?.country==='string'?req.query.country.toUpperCase():'';
 const institution=typeof req.query?.institution==='string'?req.query.institution.trim():'';
 const query=req.query||{};
 const allowed=new Set(['country','institution','otcEducation']);
 if(Object.keys(query).some(k=>!allowed.has(k))||(query.otcEducation!==undefined&&query.otcEducation!=='equivalences')||(query.institution!==undefined&&typeof query.institution!=='string')||!/^[A-Z]{2}$/.test(country)||institution.length>150||/[\x00-\x1f\x7f]/.test(institution))return res.status(400).json({error:'請核對學歷來源地及院校名稱'});
 try{
  const sql=await getSql();
  if(!sql)return res.status(503).json({error:'升學數據庫尚未啟用'});
  const rows=await sql`SELECT receiving_institution,receiving_unit,qualification_country,qualification_level,target_standard,awarding_institution_scope,grade_scale,min_grade,max_grade,comparison,conditions,official_url,checked_on,intake_year FROM otc_education.qualification_equivalences WHERE qualification_country=${country} AND (${institution}='' OR receiving_institution=${institution}) AND review_status='approved' AND checked_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY receiving_institution,receiving_unit,target_standard,id LIMIT 201`;
  return res.status(200).json({rows:rows.slice(0,200),truncated:rows.length>200,notice:'僅為院校公布的學歷等值或一般最低條件。非統一成績換算；不代表課程資格、特定年度錄取條件或錄取結果。'});
 }catch{res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'暫時無法查詢學歷等值資料'})}
};
}
module.exports=createHandler();
module.exports.createHandler=createHandler;
