// Source-scoped historical UNITIDs; not accreditation or current admissions.
function* csvRows(input){
 let row=[],field='',quoted=false,closed=false;
 for(let i=0;i<input.length;i++){
  const c=input[i];
  if(quoted){if(c==='"'){if(input[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
  if(c===','){row.push(field);field='';closed=false;continue;}
  if(c==='\r'||c==='\n'){if(c==='\r'&&input[i+1]==='\n')i++;row.push(field);yield row;row=[];field='';closed=false;continue;}
  if(closed)throw Error('Invalid trailing quoted field');
  if(c==='"'){if(field!=='')throw Error('Unexpected quote');quoted=true;}else field+=c;
 }
 if(quoted)throw Error('Unterminated CSV quote');
 if(row.length||field!==''||closed){row.push(field);yield row;}
}
const states=new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' '));
function parseSnapshot(input){
 const iter=csvRows(input.replace(/^\uFEFF/,'')),header=iter.next().value||[];
 const idx=['UNITID','INSTNM','STABBR'].map(k=>header.indexOf(k));
 if(idx.some(v=>v<0)||new Set(header).size!==header.length)throw Error('Invalid header');
 const rows=[],seen=new Set();let total=0,excluded=0;
 for(const r of iter){
  if(r.length===1&&r[0]==='')continue;
  total++;
  if(r.length!==header.length)throw Error('Column count mismatch');
  const [key,name,state]=idx.map(i=>r[i].trim());
  if(!/^\d{6,8}$/.test(key)||!name||seen.has(key))throw Error('Invalid or duplicate UNITID');
  seen.add(key);
  if(!states.has(state)){excluded++;continue;}
  rows.push({id:'scorecard:unitid:'+key,name,country:'US',status:'scorecard_historical_listed'});
 }
 if(!rows.length)throw Error('No eligible institution rows');
 return {rows,total,excluded};
}

import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
// Initial import of the archive identified in the public data.gov catalogue only.
// Pass the extracted institution CSV and independently recorded CSV SHA-256.
// Defaults to dry-run. Does not overwrite another source or newer release.
const source='https://ed-public-download.scorecard.network/downloads/Most-Recent-Cohorts-Institution_05192025.zip';
const version='archive-05192025';
const args=process.argv.slice(2),file=args[0],expected=args.find(a=>a.startsWith('--expected-sha256='))?.slice(18),apply=args.includes('--apply');
if(!file||!expected||!/^[a-f0-9]{64}$/i.test(expected))throw Error('CSV path and --expected-sha256 required');
const raw=await readFile(file),hash=createHash('sha256').update(raw).digest('hex');
if(hash!==expected.toLowerCase())throw Error('CSV hash mismatch');
const {rows,total,excluded}=parseSnapshot(raw.toString('utf8'));
const release='scorecard:institutions:'+version+':'+hash.slice(0,16);
let verified=0,other=0;
if(apply){
 if(!process.env.OTC_EDUCATION_WRITE_URL)throw Error('Missing scoped writer');
 const {neon}=await import('@neondatabase/serverless');const sql=neon(process.env.OTC_EDUCATION_WRITE_URL);
 for(let i=0;i<rows.length;i+=200){
  const batch=rows.slice(i,i+200);
  await sql.transaction([
   sql.query("INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum) VALUES($1,'US Department of Education / College Scorecard',$2,'CC BY per data.gov catalogue; version unspecified',$3,CURRENT_DATE,$4) ON CONFLICT(id) DO NOTHING",[release,source,version,'sha256-extracted-csv:'+hash]),
   sql.query("INSERT INTO otc_education.institutions(id,name,country,status,release_id) SELECT x.id,x.name,x.country,x.status,$1 FROM jsonb_to_recordset($2::jsonb) AS x(id text,name text,country text,status text) ON CONFLICT(id) DO NOTHING",[release,JSON.stringify(batch)])
  ]);
  const check=await sql.query("SELECT count(*)::int n,count(*) FILTER(WHERE release_id=$1)::int matched FROM otc_education.institutions WHERE id=ANY($2::text[])",[release,batch.map(r=>r.id)]);
  if(check[0].n!==batch.length)throw Error('Readback mismatch at '+i);
  verified+=check[0].matched;other+=check[0].n-check[0].matched;
 }
}
console.log(JSON.stringify({release,total,excluded,eligible:rows.length,apply,verified,other,hash,scope:'50 US states and DC; historical reporting units; no ROR crosswalk or admissions inference'}));
