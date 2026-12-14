// PSC co-op/internship evidence, not admission or accreditation. No contact fields.
export const PSC_RESOURCE='c5e45e15-95f9-47ba-a99a-8329555da1e5';
export const PSC_TOTAL=7992;
export const PSC_FIELDS=['_id','academic_level_area_of_study_e','program_of_study_e','program_length_e','duration_of_term_e','institution_name_e','program_type_e','specialization_e'];
export function pscUrl(offset,limit=1000){
 if(!Number.isSafeInteger(offset)||offset<0||offset>=PSC_TOTAL||!Number.isSafeInteger(limit)||limit<1||limit>1000)throw Error('Invalid range');
 return 'https://open.canada.ca/data/api/action/datastore_search?resource_id='+PSC_RESOURCE+'&limit='+limit+'&offset='+offset+'&sort=_id%20asc&fields='+PSC_FIELDS.join(',');
}
export function parsePscPage(payload,offset,limit=1000){
 pscUrl(offset,limit);const p=payload?.result;
 if(payload?.success!==true||p?.total!==PSC_TOTAL||p.records?.length!==Math.min(limit,PSC_TOTAL-offset))throw Error('Incomplete or changed resource');
 return p.records.map((x,i)=>{
 if(x._id!==offset+i+1)throw Error('Unexpected record ID');
 for(const k of PSC_FIELDS.slice(1))if(x[k]!==null&&typeof x[k]!=='string')throw Error('Invalid field '+k);
 if(!x.institution_name_e?.trim()||!x.program_of_study_e?.trim())throw Error('Missing institution/programme');
 return Object.fromEntries(PSC_FIELDS.map(k=>[k,x[k]]));
 });
}

// Internal, fixed-release lookup; no route or privilege changes.
export const PSC_RELEASE_ID="canada-psc-coop:2026-09-01";
export async function lookupPscCoop(sql,institution,programme=""){
 if(typeof institution!=="string"||typeof programme!=="string")throw new TypeError("Institution and programme must be strings");
 const name=institution.trim(),term=programme.trim();
 if(!name||name.length>200||term.length>200)throw new RangeError("Institution required; search length limited to 200");
 const rows=await sql`SELECT p.source_row_id,p.institution_name,p.programme_name,p.academic_level,p.programme_length,p.term_duration,p.programme_type,p.specialization,r.version,r.source_url,r.licence,r.checked_on FROM otc_education.psc_coop_evidence p JOIN otc_education.releases r ON r.id=p.release_id WHERE p.release_id=${PSC_RELEASE_ID} AND lower(btrim(p.institution_name))=lower(${name}) AND strpos(lower(p.programme_name),lower(${term}))>0 ORDER BY p.programme_name,p.source_row_id LIMIT 51`;
 return {evidence_kind:"historical_work_experience_listing",snapshot:"2026-09-01",identity_scope:"source_name_only",admission_decision:null,placement_guarantee:false,rows:rows.slice(0,50),truncated:rows.length>50,notice:"Source-listed Canadian co-op evidence only; not admission, accreditation, immigration eligibility or a placement offer. Empty results do not establish ineligibility."};
}

// Validate the separate, source-scoped career request before any database access.
export function parsePscLookupQuery(query){
 if(!query||query.kind!=="psc-coop"||query.country!=="CA")throw new TypeError("Invalid PSC lookup scope");
 const allowed=new Set(["otcEducation","kind","country","institution","programme"]);
 if(Object.keys(query).some(k=>!allowed.has(k)))throw new TypeError("Unexpected PSC lookup parameter");
 const {institution,programme=""}=query;
 if(typeof institution!=="string"||typeof programme!=="string")throw new TypeError("Invalid PSC lookup text");
 const name=institution.trim(),term=programme.trim();
 if(!name||name.length>200||term.length>200||/[\x00-\x1f\x7f]/.test(name+term))throw new RangeError("Invalid PSC lookup length or text");
 return {institution:name,programme:term};
}
