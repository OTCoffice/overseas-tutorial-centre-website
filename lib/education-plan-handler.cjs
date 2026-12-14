// Read-only database access. No profile persistence or third-party forwarding.
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 if(!process.env.OTC_EDUCATION_DATABASE_URL)return res.status(503).json({error:'升學數據庫尚未啟用'});
 try{
  if(JSON.stringify(req.body||{}).length>10000)return res.status(413).end();
  const {validateProfile,assess,resolveAwardingInstitution}=await import('../lib/education-engine.mjs');
  const {evaluateEvidence}=await import('../lib/education-evidence-engine.mjs');
  const {programmeAwards}=await import('../lib/education-awards.mjs');
  let p;try{p=validateProfile(req.body)}catch{return res.status(400).json({error:'請核對背景資料及成績制度'})}
  const {neon}=await import('@neondatabase/serverless');
  const sql=neon(process.env.OTC_EDUCATION_DATABASE_URL);
  p=await resolveAwardingInstitution(sql,p);
  const rows=await sql`SELECT p.*,i.name AS institution_name,i.country FROM otc_education.programmes p JOIN otc_education.institutions i ON i.id=p.institution_id WHERE i.status='active' AND i.country=ANY(${p.countries}::text[]) AND p.level=${p.level} AND p.intake_year=${p.intakeYear} AND p.review_status IN ('approved','pending') AND p.subjects && ${p.subjects}::text[] ORDER BY CASE WHEN p.review_status='approved' AND p.reviewed_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE THEN 0 ELSE 1 END,p.id LIMIT 101`;
  const page=rows.slice(0,100); const now=new Date(); const fresh=c=>{const age=Date.parse(now.toISOString().slice(0,10))-Date.parse(c.reviewed_on);return Number.isFinite(age)&&age>=0&&age<=365*86400000}; const results=page.filter(c=>c.review_status==='approved'&&fresh(c)); const pending=page.filter(c=>!results.includes(c));
  const rules=results.length?await sql`SELECT * FROM otc_education.requirements WHERE programme_id=ANY(${results.map(x=>x.id)}::text[]) AND qualification_country=${p.qualificationCountry} AND intake_year=${p.intakeYear} AND review_status IN ('approved','pending')`:[];
  const evidence=results.length?await sql`SELECT programme_id,qualification_country,intake_year,criterion,facts,official_url,checked_on,review_status FROM otc_education.admission_evidence WHERE programme_id=ANY(${results.map(x=>x.id)}::text[]) AND (qualification_country IS NULL OR qualification_country=${p.qualificationCountry}) AND intake_year=${p.intakeYear} AND review_status='approved' AND checked_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY programme_id,criterion,id`:[];
  const awards=results.length?await sql`SELECT id,programme_id,name,eligibility,amount,currency,intake_year,source_url,reviewed_on FROM otc_education.awards WHERE programme_id=ANY(${results.map(x=>x.id)}::text[]) AND intake_year=${p.intakeYear} AND reviewed_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY programme_id,id`:[];
  // General guidance is not an intake-specific programme rule. Never promote it to an eligibility decision.
  const guidance=results.length?await sql`SELECT receiving_institution,receiving_unit,qualification_country,qualification_level,target_standard,awarding_institution_scope,grade_scale,min_grade,max_grade,comparison,conditions,official_url,checked_on,intake_year FROM otc_education.qualification_equivalences WHERE receiving_institution=ANY(${[...new Set(results.map(x=>x.institution_name))]}::text[]) AND qualification_country=${p.qualificationCountry} AND (intake_year IS NULL OR intake_year=${p.intakeYear}) AND review_status='approved' AND checked_on BETWEEN CURRENT_DATE-365 AND CURRENT_DATE ORDER BY receiving_institution,receiving_unit,target_standard,id`:[];
  return res.status(200).json({results:results.map(c=>({name:c.name,institution:c.institution_name,country:c.country,programmeSubjects:c.subjects,durationMonths:c.duration_months,tuition:c.tuition,currency:c.currency,feeYear:c.fee_year,admissionEvidence:evidence.filter(e=>e.programme_id===c.id),numericComparisons:evaluateEvidence(p,evidence.filter(e=>e.programme_id===c.id)),awards:programmeAwards(awards,c.id,p.intakeYear,now),qualificationGuidance:guidance.filter(g=>g.receiving_institution===c.institution_name),...assess(p,c,rules.filter(r=>r.programme_id===c.id))})),pendingResults:pending.map(c=>({name:c.name,institution:c.institution_name,country:c.country,officialUrl:c.official_url,reason:'指定入學年度或核對日期尚待更新，不納入正式資格判斷'})),truncated:rows.length>100,notice:'僅涵蓋已核對指定入學年度的課程；招生證據及學歷等值指引僅供參考；院系、計分制度與指定年度適用性須核實，未核定條件須個別審核，空結果不代表沒有適合院校。'});
 }catch{console.error('OTC education catalogue query failed');return res.status(503).json({error:'暫時無法核對資料，請稍後重試'})}
};
