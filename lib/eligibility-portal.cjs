'use strict';
const {cleanDraft,scopeFor,validateReview,bad}=require('./eligibility-model.cjs');
function createEligibilityHandler(deps={}){return async function eligibility(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('Vary','Cookie');
 const {identity,assertSameOrigin,fail}=(deps.auth||await import('./client-auth.mjs'));
 const {sql:portalSql,role,requireAdmin,workspace,clientCase}=(deps.portal||await import('./client-portal.mjs'));
 try{
  assertSameOrigin(req);
  const user=await identity(req);
  const memberRole=await role(user);
  const action=typeof req.query?.action==='string'?req.query.action:'session';
  const scope=scopeFor(user,memberRole,req.query?.scope);
  const db=portalSql();
  if(action==='session'&&req.method==='GET')return res.json({role:memberRole,user:{id:user.id,name:user.name||'',email:user.email}});
  if(action==='draft'&&req.method==='GET'){
   const rows=await db`SELECT data,revision,review_status,review_note,updated_at,reviewed_at FROM public.otc_portal_eligibility_plans WHERE user_id=${user.id}`;
   return res.json(rows[0]||{data:{},revision:0,review_status:'待顧問核對',review_note:''});
  }
  if(action==='draft'&&req.method==='PUT'){
   if(scope==='admin')throw bad('須使用自己的方案草稿入口。',403);
   const data=cleanDraft(req.body?.data),revision=req.body?.revision;
   if(!Number.isInteger(revision)||revision<0)throw bad('版本編號無效。');
   const rows=await db`INSERT INTO public.otc_portal_eligibility_plans(user_id,data,revision) SELECT ${user.id},${JSON.stringify(data)}::jsonb,1 WHERE ${revision}=0 ON CONFLICT(user_id) DO UPDATE SET data=EXCLUDED.data,revision=otc_portal_eligibility_plans.revision+1,review_status='待顧問核對',review_note='',reviewed_at=NULL,updated_at=now() WHERE otc_portal_eligibility_plans.revision=${revision} RETURNING revision,review_status,updated_at`;
   // INSERT ... SELECT does not run for an already saved draft with revision>0.
   const updated=rows.length?rows:revision>0?await db`UPDATE public.otc_portal_eligibility_plans SET data=${JSON.stringify(data)}::jsonb,revision=revision+1,review_status='待顧問核對',review_note='',reviewed_at=NULL,updated_at=now() WHERE user_id=${user.id} AND revision=${revision} RETURNING revision,review_status,updated_at`:[];
   if(!updated.length)throw bad('此方案已在其他視窗更新，請重新載入。',409);
   return res.json(updated[0]);
  }
  if(action==='cases'&&req.method==='GET'){
   const w=await workspace();
   return res.json({cases:w.payload.filter(c=>c.clientId===user.id).map(clientCase)});
  }
  if(action==='reviewList'&&req.method==='GET'){
   await requireAdmin(user);
   const rows=await db`SELECT p.user_id,p.data,p.revision,p.review_status,p.review_note,p.updated_at,p.reviewed_at,u.name,u.email FROM public.otc_portal_eligibility_plans p LEFT JOIN neon_auth."user" u ON u.id::text=p.user_id ORDER BY p.updated_at DESC LIMIT 200`;
   return res.json({plans:rows});
  }
  if(action==='review'&&req.method==='PATCH'){
   await requireAdmin(user);
   const b=validateReview(req.body);
   const rows=await db`UPDATE public.otc_portal_eligibility_plans SET review_status=${b.status},review_note=${b.note},reviewed_at=now(),revision=revision+1 WHERE user_id=${b.userId} AND revision=${b.revision} RETURNING revision,review_status,reviewed_at`;
   if(!rows.length)throw bad('找不到方案或版本已變更，請重新載入。',409);
   return res.json(rows[0]);
  }
  if(req.method!=='GET'||!['meta','catalogue'].includes(action))return res.status(405).json({error:'不支援此操作。'});
  if(!deps.edu&&!process.env.OTC_EDUCATION_DATABASE_URL)throw bad('升學資料庫尚未配置。',503);
  const edu=deps.edu||(await import('@neondatabase/serverless')).neon(process.env.OTC_EDUCATION_DATABASE_URL);
  if(action==='catalogue'){
   const offset=Number(req.query?.offset||0);
   if(!Number.isSafeInteger(offset)||offset<0||offset>1000000)throw bad('頁碼無效。');
   const rows=await edu`SELECT id,institution_name,country,programme_name,award_label,subject_label,intake_year,duration_weeks,tuition,currency,fee_basis,registration_status,official_url,release_id,checked_on,source_system FROM otc_education.catalogue_entries ORDER BY id LIMIT 800 OFFSET ${offset}`;
   return res.json({rows});
  }
  const [count,institutions,programmes,requirements,admission_evidence,eju_routes,eju_history,relocation_destinations,relocation_routes,relocation_route_verifications,relocation_public_course_samples,releases]=await Promise.all([
   edu`SELECT count(*)::int AS n FROM otc_education.catalogue_entries`,
   edu`SELECT id,name,country,website,status,release_id FROM otc_education.institutions`,
   edu`SELECT id,institution_id,name,level,subjects,official_url,duration_months,tuition,currency,fee_year,intake_year,release_id,reviewed_on,review_status FROM otc_education.programmes`,
   edu`SELECT id,programme_id,qualification_country,institution_scope,grade_scale,min_grade,english_test,english_min,english_component_min,required_subjects,additional_review,source_url,release_id,reviewed_on,intake_year,review_status FROM otc_education.requirements`,
   edu`SELECT id,programme_id,qualification_country,intake_year,criterion,facts,official_url,checked_on,release_id,review_status FROM otc_education.admission_evidence`,
   edu`SELECT id,institution_id,faculty,department,intake_year,selection_type,round,allowed_sessions,rules,application_open,application_close,official_url,source_location,checked_on,release_id,review_status FROM otc_education.eju_routes`,
   edu`SELECT id,institution_id,faculty,department,cohort_start,cohort_end,selection_type,round,scope,statistic,scores,applicants,admitted,calculation,official_url,source_location,checked_on,release_id,review_status FROM otc_education.eju_history`,
   edu`SELECT release_id,destination_code,name,search_alias,region,source_url,upstream_reviewed_on,upstream_metrics,source_links FROM otc_education.relocation_destinations`,
   edu`SELECT release_id,id,destination_code,title,route_type,stage,source_url,upstream_reviewed_on,upstream_status,upstream_threshold,upstream_family,upstream_permanent,source_links,upstream_details,verification_status FROM otc_education.relocation_routes`,
   edu`SELECT release_id,route_id,requirement_key,official_url,checked_on,verified_value,effective_from,effective_to FROM otc_education.relocation_route_verifications`,
   edu`SELECT code,institution,programme,level,official_url FROM otc_education.relocation_public_course_samples`,
   edu`SELECT id,source_name,source_url,licence,version,checked_on FROM otc_education.releases`
  ]);
  return res.json({mode:'live',retrievedAt:new Date().toISOString(),catalogueCount:count[0].n,institutions,programmes,requirements,admission_evidence,eju_routes,eju_history,relocation_destinations,relocation_routes,relocation_route_verifications,relocation_public_course_samples,releases});
 }catch(e){if(!e.status)console.error('OTC eligibility operation failed',e?.code||'UNKNOWN');fail(res,e)}
};}
module.exports=createEligibilityHandler();
module.exports.createEligibilityHandler=createEligibilityHandler;
