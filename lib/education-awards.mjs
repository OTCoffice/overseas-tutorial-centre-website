// Exact programme and intake only. Funding evidence is never an eligibility decision.
export function programmeAwards(rows,programmeId,intakeYear,today=new Date()){
 const current=Date.parse(today.toISOString().slice(0,10));
 const seen=new Set(),out=[];
 for(const a of rows){
  if(a.programme_id!==programmeId||a.intake_year!==intakeYear||!a.id||seen.has(a.id)||!a.name||!a.eligibility)continue;
  const age=current-Date.parse(a.reviewed_on);
  if(!Number.isFinite(age)||age<0||age>365*86400000)continue;
  try{if(new URL(a.source_url).protocol!=='https:')continue}catch{continue}
  const amount=typeof a.amount==='number'||(typeof a.amount==='string'&&/^\d+(?:\.\d+)?$/.test(a.amount))?Number(a.amount):null;
  const fixed=amount!==null&&Number.isFinite(amount)&&amount>=0&&/^[A-Z]{3}$/.test(a.currency||'');
  seen.add(a.id);
  out.push({name:a.name,eligibility:a.eligibility,amount:fixed?amount:null,currency:fixed?a.currency:null,intakeYear:a.intake_year,source:a.source_url,checkedOn:a.reviewed_on});
 }
 return out;
}
