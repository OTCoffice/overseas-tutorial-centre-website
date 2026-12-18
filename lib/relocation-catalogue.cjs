'use strict';
module.exports=async function relocationCatalogue(req,res){
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'method_not_allowed'});}
  if(!process.env.OTC_RELOCATION_DATABASE_URL){res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'catalogue_unavailable'});}
  try{
    const {neon}=await import('@neondatabase/serverless');
    const sql=neon(process.env.OTC_RELOCATION_DATABASE_URL);
    const release='run-2026-12-04';
    const [destinations,routes,verifications,samples]=await Promise.all([
      sql`SELECT destination_code,name,search_alias,region,source_url,upstream_reviewed_on,upstream_metrics,source_links,institution_count,programme_count,catalogue_count FROM otc_education.relocation_country_education WHERE release_id=${release} ORDER BY destination_code`,
      sql`SELECT id,destination_code,title,route_type,stage,source_url,upstream_reviewed_on,upstream_status,upstream_threshold,upstream_family,upstream_permanent,source_links,upstream_details FROM otc_education.relocation_routes WHERE release_id=${release} ORDER BY destination_code,id`,
      sql`SELECT route_id,requirement_key,official_url,checked_on,verified_value,effective_from,effective_to FROM otc_education.relocation_route_verifications WHERE release_id=${release} ORDER BY route_id,requirement_key,checked_on DESC`,
      sql`SELECT code,institution,programme,level,official_url FROM otc_education.relocation_public_course_samples ORDER BY code,programme`
    ]);
    res.setHeader('Cache-Control','public, max-age=0, s-maxage=120, stale-while-revalidate=60');
    return res.status(200).json({mode:'live',release,exported:new Date().toISOString(),source:'https://github.com/BryceYuuu/RUN',licence:'CC BY-SA 4.0',destinations,routes,verifications,samples});
  }catch(error){console.error('relocation catalogue unavailable',error?.code||'UNKNOWN');res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'catalogue_unavailable'});}
};