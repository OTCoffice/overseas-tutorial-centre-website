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
