// Public factual catalogue search, separate from admission qualification checks.
// Registry fees are estimates; no admission or current-intake status inferred.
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
 const q=typeof req.query?.q==='string'?req.query.q.trim():'';
 const includeHistory=req.query?.history==='1';
 const rawPage=typeof req.query?.page==='string'?Number(req.query.page):1;
 const query=req.query||{};
 const allowed=new Set(['country','q','history','page','otcEducation']);
 if(Object.keys(query).some(k=>!allowed.has(k))||(query.otcEducation!==undefined&&query.otcEducation!=='catalogue')||(query.q!==undefined&&typeof query.q!=='string')||(query.history!==undefined&&!['0','1'].includes(query.history))||(query.page!==undefined&&(typeof query.page!=='string'||! /^(?:[1-9][0-9]{0,2}|1000)$/.test(query.page)))||!/^[A-Z]{2}$/.test(country)||q.length>100||/[\x00-\x1f\x7f]/.test(q)||!Number.isInteger(rawPage)||rawPage<1||rawPage>1000)return res.status(400).json({error:'請核對國家、搜尋字詞或頁碼'});
 try{
  const sql=await getSql();
  if(!sql)return res.status(503).json({error:'升學數據庫尚未啟用'});
  const term='%'+q.replace(/[\\%_]/g,'\\$&')+'%';
  const rows=await sql`SELECT c.source_system,c.external_code,c.provider_code,c.institution_name,c.country,c.programme_name,c.award_label,c.subject_label,c.intake_year,c.duration_weeks,c.tuition,c.currency,c.fee_basis,c.registration_status,c.official_url,c.checked_on,r.source_url,r.licence FROM otc_education.catalogue_entries c JOIN otc_education.releases r ON r.id=c.release_id WHERE c.country=${country} AND (c.programme_name ILIKE ${term} OR c.institution_name ILIKE ${term}) AND (c.registration_status IN ('listed','registered_nonexpired') OR (${includeHistory} AND c.registration_status='historical_listed')) ORDER BY c.institution_name,c.programme_name,c.id LIMIT 51 OFFSET ${(rawPage-1)*50}`;
  return res.status(200).json({rows:rows.slice(0,50),hasMore:rows.length>50,notice:'此處為課程名錄，歷史資料須另行核實當年度招生；並非錄取資格或正式招生確認。資料庫目前為部分覆蓋。'});
 }catch{res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'暫時無法查詢課程名錄'})}
};
}
module.exports=createHandler();
module.exports.createHandler=createHandler;
