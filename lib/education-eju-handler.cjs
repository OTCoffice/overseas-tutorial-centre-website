// EJU lookup uses only the dedicated read-only education connection. No applicant records, logging or third-party forwarding.
async function defaultSql(){if(!process.env.OTC_EDUCATION_DATABASE_URL)return null;const {neon}=await import('@neondatabase/serverless');return neon(process.env.OTC_EDUCATION_DATABASE_URL)}
function createHandler({getSql=defaultSql,now=()=>new Date()}={}){
 return async function(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'POST required'});
  try{
   const sql=await getSql();if(!sql)return res.status(503).json({error:'升學數據庫尚未啟用'});
   const p=req.body;
   const allowed=new Set(['intakeYear','session','japanese','writing','math','mathCourse','general','science','scienceSubjects','language','english','faculty']);
   const englishKeys=new Set(['test','date','certificateAvailable','scoreProvided']);
   if(!p||typeof p!=='object'||Array.isArray(p)||JSON.stringify(p).length>4000||Object.keys(p).some(k=>!allowed.has(k))||p.english!=null&&(typeof p.english!=='object'||Array.isArray(p.english)||Object.keys(p.english).some(k=>!englishKeys.has(k)))||p.faculty!=null&&(typeof p.faculty!=='string'||p.faculty.length>100||/[\x00-\x1f\x7f]/.test(p.faculty)))return res.status(400).json({error:'請只提供 EJU 科目、分數及匿名查詢條件'});
   const {validateEjuProfile,evaluateEjuRoute,ejuHistoricalEvidence}=await import('./education-eju-engine.mjs');
   const errors=validateEjuProfile(p);if(errors.length)return res.status(400).json({error:'請核對 EJU 成績',details:errors});
   const faculty=p.faculty||'';
   const rows=await sql`SELECT r.*,i.name AS institution_name FROM otc_education.eju_routes r JOIN otc_education.institutions i ON i.id=r.institution_id WHERE i.country='JP' AND i.status='active' AND r.intake_year=${p.intakeYear} AND (${faculty}='' OR r.faculty=${faculty}) AND r.review_status='approved' AND r.checked_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY i.name,faculty,department,round LIMIT 101`;
   const page=rows.slice(0,100);
   const history=page.length?await sql`SELECT * FROM otc_education.eju_history WHERE institution_id=ANY(${[...new Set(page.map(r=>r.institution_id))]}::text[]) AND review_status='approved' AND cohort_end<${p.intakeYear} ORDER BY cohort_end DESC,id LIMIT 501`:[];
   const time=now();
   return res.status(200).json({results:page.map(r=>({institution:r.institution_name,faculty:r.faculty,department:r.department,selectionType:r.selection_type,subjects:r.rules.subjects,english:r.rules.english,thresholds:r.rules.thresholds,requiredSessions:r.allowed_sessions,checkedOn:r.checked_on,sourceLocation:r.source_location,...evaluateEjuRoute(p,r,time),history:ejuHistoricalEvidence(r,history.slice(0,500))})),truncated:rows.length>100,historyTruncated:history.length>500,notice:'僅顯示已獨立覆核的指定年度資料；歷年成績非錄取門檻。資料不足或沒有結果不代表沒有合適院校。出願日期、校內考及其他資格須另行核實。'});
  }catch{return res.status(503).json({error:'暫時無法核對 EJU 資料'})}
 };
}
module.exports=createHandler();module.exports.createHandler=createHandler;
