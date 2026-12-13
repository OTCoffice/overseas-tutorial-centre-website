// Source-driven catalogue importer; never converts registry listings into admissions guarantees.
// Usage: node scripts/import-education-catalogues.mjs cricos|mon-master [--apply] [--start-offset=0] [--max-pages=20]
// OTC_EDUCATION_WRITE_URL: scoped catalogue/release writer in a trusted environment, never in a client.
import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
const args=process.argv.slice(2), source=args[0], apply=args.includes('--apply');
if(!['cricos','mon-master'].includes(source)) throw Error('Choose cricos or mon-master');
const arg=(name,d)=>{const a=args.find(x=>x.startsWith('--'+name+'='));const v=a?Number(a.split('=')[1]):d;if(!Number.isSafeInteger(v)||v<0)throw Error('Invalid '+name);return v};
const start=arg('start-offset',0),maxPages=arg('max-pages',Number.MAX_SAFE_INTEGER),year=arg('campaign-year',2026);
if(maxPages<1||year<2024||year>2100)throw Error('Invalid options');
if(apply&&!process.env.OTC_EDUCATION_WRITE_URL)throw Error('Missing scoped write credential');
const sql=apply?neon(process.env.OTC_EDUCATION_WRITE_URL):null;
const date=new Date().toISOString().slice(0,10), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const resource='48cacf69-2082-415e-9595-f17d0c3a4af0';
const cricos=q=>'https://data.gov.au/data/api/3/action/datastore_search_sql?sql='+encodeURIComponent(q);
const fr='https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-mon_master/records';
const size=source==='cricos'?200:100;
const active=' FROM "'+resource+'" WHERE "Expired"='+ "'No'";
function pageUrl(offset){
 if(source==='cricos')return cricos('SELECT "_id" AS id,"CRICOS Provider Code" AS provider,"Institution Name" AS institution,"CRICOS Course Code" AS code,"Course Name" AS name,"Course Level" AS award,"Field of Education 1 Broad Field" AS subject,"Duration (Weeks)" AS weeks,"Tuition Fee" AS fee,"Expired" AS expired'+active+' ORDER BY "_id" LIMIT '+size+' OFFSET '+offset);
 return fr+'?'+new URLSearchParams({select:'session,eta_uai,eta_nom,ifc,mention,parcours,disci_lib',where:"session='"+year+"'",order_by:'ifc ASC',limit:String(size),offset:String(offset)});
}
async function get(url){
 for(let attempt=0;attempt<5;attempt++){
  try{const res=await fetch(url,{signal:AbortSignal.timeout(45000),headers:{accept:'application/json'}});if(!res.ok)throw Error('HTTP '+res.status);const raw=await res.text();return {raw,data:JSON.parse(raw)};}
  catch(e){if(attempt===4)throw e;await sleep(1000*2**attempt);}
 }
}
const identity=source==='cricos'?{name:'Australian Department of Education CRICOS',licence:'CC BY 2.5 AU',system:'CRICOS'}:{name:'French Ministry of Higher Education / SIES Mon Master',licence:'Licence Ouverte v2.0 (Etalab)',system:'Mon Master'};
function normalize(x){
 if(source==='cricos'){
  if(x.expired!=='No'||!x.code||!x.provider||!x.name||!x.institution||!x.award)throw Error('Incomplete CRICOS record');
  const fee=typeof x.fee==='string'&&/^\$[\d,]+(?:\.\d{2})?$/.test(x.fee)?Number(x.fee.replace(/[$,]/g,'')):null;
  return {id:'cricos:'+x.code,external_code:x.code,provider_code:x.provider,institution_name:x.institution,country:'AU',programme_name:x.name,award_label:x.award,subject_label:x.subject||null,intake_year:null,duration_weeks:Number.isInteger(x.weeks)&&x.weeks>0?x.weeks:null,tuition:fee,currency:fee===null?null:'AUD',fee_basis:'registry tuition estimate; not intake-year quote',registration_status:'registered_nonexpired',official_url:'https://cricos.education.gov.au/'};
 }
 if(String(x.session)!==String(year)||!x.ifc||!x.eta_nom||!x.mention)throw Error('Incomplete Mon Master record');
 return {id:'monmaster:'+year+':'+x.ifc,external_code:x.ifc,provider_code:x.eta_uai||null,institution_name:x.eta_nom,country:'FR',programme_name:x.mention+(x.parcours?' — '+x.parcours:''),award_label:'Master',subject_label:x.disci_lib||null,intake_year:year,duration_weeks:null,tuition:null,currency:null,fee_basis:null,registration_status:'historical_listed',official_url:'https://monmaster.gouv.fr/'};
}
async function totalCount(){
 if(source==='cricos'){const {data}=await get(cricos('SELECT count(*) AS total'+active));if(!data.success)throw Error('CRICOS count failed');return Number(data.result.records[0].total);}
 const {data}=await get(pageUrl(0));return Number(data.total_count);
}
const expected=await totalCount();
if(!Number.isSafeInteger(expected)||expected<1)throw Error('Invalid source count');
const expectedTotal=arg('expected-total',expected);
if(expected!==expectedTotal)throw Error('Source count changed; reconcile checkpoint before importing');
if(start%size!==0||start>=expected)throw Error('Invalid checkpoint offset');
const seen=new Set();let received=0,committed=0,pages=0;
for(let offset=start;offset<expected&&pages<maxPages;offset+=size,pages++){
 const url=pageUrl(offset),{raw,data}=await get(url);
 if(source==='mon-master'&&Number(data.total_count)!==expected)throw Error('Source count changed during pagination at '+offset);
 const records=source==='cricos'?(data.success&&data.result.records):data.results;
 if(!Array.isArray(records)||records.length!==Math.min(size,expected-offset))throw Error('Unexpected page length at '+offset);
 const rows=records.map(normalize);
 const pageKeys=new Set(rows.map(row=>row.id));
 if(pageKeys.size!==rows.length||rows.some(row=>seen.has(row.id)))throw Error('Duplicate source key at offset '+offset+'; reconcile before resuming');
 for(const row of rows)seen.add(row.id);
 received+=records.length;
 const checksum=createHash('sha256').update(raw).digest('hex');
 const version=date+':'+(source==='mon-master'?year+':':'')+offset+':'+checksum.slice(0,16),release=source+':'+version;
 if(apply){
  await sql.transaction([
   sql.query("INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO NOTHING",[release,identity.name,url,identity.licence,version,date,'sha256:'+checksum]),
   sql.query("INSERT INTO otc_education.catalogue_entries(id,source_system,external_code,provider_code,institution_name,country,programme_name,award_label,subject_label,intake_year,duration_weeks,tuition,currency,fee_basis,registration_status,official_url,release_id,checked_on) SELECT x.id,$1,x.external_code,x.provider_code,x.institution_name,x.country,x.programme_name,x.award_label,x.subject_label,x.intake_year,x.duration_weeks,x.tuition,x.currency,x.fee_basis,x.registration_status,x.official_url,$2,$3 FROM jsonb_to_recordset($4::jsonb) AS x(id text,external_code text,provider_code text,institution_name text,country text,programme_name text,award_label text,subject_label text,intake_year integer,duration_weeks integer,tuition numeric,currency text,fee_basis text,registration_status text,official_url text) ON CONFLICT(id) DO UPDATE SET provider_code=EXCLUDED.provider_code,institution_name=EXCLUDED.institution_name,programme_name=EXCLUDED.programme_name,award_label=EXCLUDED.award_label,subject_label=EXCLUDED.subject_label,intake_year=EXCLUDED.intake_year,duration_weeks=EXCLUDED.duration_weeks,tuition=EXCLUDED.tuition,currency=EXCLUDED.currency,fee_basis=EXCLUDED.fee_basis,registration_status=EXCLUDED.registration_status,official_url=EXCLUDED.official_url,release_id=EXCLUDED.release_id,checked_on=EXCLUDED.checked_on WHERE otc_education.catalogue_entries.checked_on<=EXCLUDED.checked_on",[identity.system,release,date,JSON.stringify(rows)])
  ]);
  committed+=rows.length;
 }
 console.log(JSON.stringify({source,offset,received:records.length,uniqueInPage:rows.length,applied:apply}));
 await sleep(350);
}
const endCount=await totalCount();
console.log(JSON.stringify({source,apply,expectedSourceRows:expected,received,distinctKeys:seen.size,processedWriteRows:committed,sourceCountAfter:endCount,allPagesFetched:start===0&&received===expected&&endCount===expected,allDistinct:start===0&&seen.size===expected&&received===expected&&endCount===expected,coverage:'Source rows may contain duplicate course identifiers; mutable API pagination is not an immutable snapshot. Do not assert complete coverage until reconciled to an official export.'}));
