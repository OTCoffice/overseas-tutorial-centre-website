// Read-only database access. No profile persistence or third-party forwarding.
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 if(!process.env.OTC_EDUCATION_DATABASE_URL)return res.status(503).json({error:'升學數據庫尚未啟用'});
 try{
  if(JSON.stringify(req.body||{}).length>10000)return res.status(413).end();
  const {validateProfile,assess}=await import('../lib/education-engine.mjs');
  let p;try{p=validateProfile(req.body)}catch{return res.status(400).json({error:'請核對背景資料及成績制度'})}
  const {neon}=await import('@neondatabase/serverless');
  const sql=neon(process.env.OTC_EDUCATION_DATABASE_URL);
  const rows=await sql`SELECT p.*,i.name AS institution_name,i.country FROM otc_education.programmes p JOIN otc_education.institutions i ON i.id=p.institution_id WHERE i.status='active' AND i.country=ANY(${p.countries}::text[]) AND p.level=${p.level} AND p.intake_year=${p.intakeYear} AND p.review_status='approved' AND p.subjects && ${p.subjects}::text[] ORDER BY p.id LIMIT 101`;
  const results=rows.slice(0,100);
  const rules=results.length?await sql`SELECT * FROM otc_education.requirements WHERE programme_id=ANY(${results.map(x=>x.id)}::text[]) AND qualification_country=${p.qualificationCountry} AND intake_year=${p.intakeYear} AND review_status='approved'`:[];
  const evidence=results.length?await sql`SELECT programme_id,qualification_country,intake_year,criterion,facts,official_url,checked_on FROM otc_education.admission_evidence WHERE programme_id=ANY(${results.map(x=>x.id)}::text[]) AND (qualification_country IS NULL OR qualification_country=${p.qualificationCountry}) AND intake_year=${p.intakeYear} AND review_status='approved' AND checked_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY programme_id,criterion,id`:[];
  return res.status(200).json({results:results.map(c=>({name:c.name,institution:c.institution_name,country:c.country,durationMonths:c.duration_months,tuition:c.tuition,currency:c.currency,feeYear:c.fee_year,admissionEvidence:evidence.filter(e=>e.programme_id===c.id),...assess(p,c,rules.filter(r=>r.programme_id===c.id))})),truncated:rows.length>100,notice:'僅涵蓋已核對指定入學年度的課程；招生證據僅供參考，未核定條件須個別審核，空結果不代表沒有適合院校。'});
 }catch{console.error('OTC education catalogue query failed');return res.status(503).json({error:'暫時無法核對資料，請稍後重試'})}
};
