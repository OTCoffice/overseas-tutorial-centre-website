import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parseSponsorSnapshot} from '../lib/education-sponsor-parser.mjs';
// Pinned official snapshot. Dry-run default; migration and scoped writer must already exist.
const version='2026-12-11';
const source='https://assets.publishing.service.gov.uk/media/6b1bbeaaaa474bcabefc461d/SP_-_Student_and_Child_Student_Web_Register_-_2026-12-11.csv';
const licence='Open Government Licence v3.0; UK Visas and Immigration; https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/';
const [file,...args]=process.argv.slice(2);
const hashArgs=args.filter(x=>x.startsWith('--expected-sha256='));
if(!file||hashArgs.length!==1||args.some(x=>!x.startsWith('--expected-sha256=')&&x!=='--apply')||args.filter(x=>x==='--apply').length>1)throw Error('CSV path and one independently recorded --expected-sha256 required');
const expected=hashArgs[0].split('=')[1];
if(!/^[a-f0-9]{64}$/i.test(expected))throw Error('Invalid SHA-256');
const raw=await readFile(file),hash=createHash('sha256').update(raw).digest('hex');
if(hash!==expected.toLowerCase())throw Error('CSV hash mismatch');
const {rows,sourceRows,duplicates}=parseSponsorSnapshot(new TextDecoder('utf-8',{fatal:true}).decode(raw));
const release='ukvi:student-sponsors:'+version+':'+hash;
const apply=args.includes('--apply');let verified=0;
if(apply){
 if(!process.env.OTC_EDUCATION_WRITE_URL)throw Error('Missing scoped writer');
 const {neon}=await import('@neondatabase/serverless');const sql=neon(process.env.OTC_EDUCATION_WRITE_URL);
 await sql.transaction([
  sql.query("INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum) VALUES($1,'UK Visas and Immigration',$2,$3,$4,CURRENT_DATE,$5) ON CONFLICT(id) DO NOTHING",[release,source,licence,version,'sha256:'+hash]),
  sql.query("INSERT INTO otc_education.uk_student_sponsor_evidence(release_id,source_row_id,sponsor_name,town,additional_locations,sponsor_type,status,route,immigration_compliance) SELECT $1,x.source_row_id,x.sponsor_name,x.town,x.additional_locations,x.sponsor_type,x.status,x.route,x.immigration_compliance FROM jsonb_to_recordset($2::jsonb) AS x(source_row_id integer,sponsor_name text,town text,additional_locations text,sponsor_type text,status text,route text,immigration_compliance text) ON CONFLICT(release_id,source_row_id) DO NOTHING",[release,JSON.stringify(rows)])
 ]);
 const result=await sql.query("SELECT count(*)::int AS n FROM otc_education.uk_student_sponsor_evidence WHERE release_id=$1",[release]);verified=result[0].n;
 if(verified!==rows.length)throw Error('Readback count mismatch');
}
console.log(JSON.stringify({release,version,hash,sourceRows,duplicates,eligible:rows.length,apply,verified,scope:'historical sponsor register only; no canonical identity, admission, accreditation or CAS guarantee'}));
