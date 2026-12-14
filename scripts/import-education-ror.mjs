// ROR v2 extracted JSON; verify publisher ZIP checksum before extraction.
// Usage: node scripts/import-education-ror.mjs dump.json version YYYY-MM-DD https://doi.org/... [--apply]
// Dry run by default; resume safely using the same exact JSON and release version.
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {neon} from '@neondatabase/serverless';
import {parseRorEducation,rorBatches} from '../lib/education-ror-import.mjs';
const [file,version,checkedOn,sourceUrl,...flags]=process.argv.slice(2);
if(!file||!version||!/^\d{4}-\d{2}-\d{2}$/.test(checkedOn||'')||!/^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/.test(sourceUrl||'')||flags.some(f=>f!=='--apply'))throw Error('Provide verified extracted JSON, release version, date and official DOI');
const bytes=await readFile(file),raw=JSON.parse(bytes);
if(!Array.isArray(raw)||raw.length<1000)throw Error('Expected complete ROR v2 JSON dump');
const {rows,excluded,sourceCount}=parseRorEducation(raw);
const checksum=createHash('sha256').update(bytes).digest('hex'),id='ror:'+version;
const summary={release:id,sourceCount,educationRows:rows.length,excluded,checksum};
if(!flags.includes('--apply')){console.log(JSON.stringify({...summary,applied:false}));process.exit(0)}
if(!process.env.OTC_EDUCATION_WRITE_URL)throw Error('Dedicated write connection required');
const sql=neon(process.env.OTC_EDUCATION_WRITE_URL);
await sql`INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum) VALUES (${id},'ROR',${sourceUrl},'CC0; GeoNames attribution CC BY 4.0',${version},${checkedOn},${checksum}) ON CONFLICT(id) DO NOTHING`;
const existing=await sql`SELECT checksum,source_url FROM otc_education.releases WHERE id=${id}`;
if(existing.length!==1||existing[0].checksum!==checksum||existing[0].source_url!==sourceUrl)throw Error('Release identity conflict');
let inserted=0,verified=0;
for(const batch of rorBatches(rows)){
 const json=JSON.stringify(batch),ids=batch.map(x=>x.id);
 // Preserve existing canonical identities until explicit version-aware reconciliation.
 const added=await sql`INSERT INTO otc_education.institutions(id,name,country,website,status,release_id) SELECT x.id,x.name,x.country,x.website,x.status,${id} FROM jsonb_to_recordset(${json}::jsonb) AS x(id text,name text,country text,website text,status text) ON CONFLICT(id) DO NOTHING RETURNING id`;
 inserted+=added.length;
 const found=await sql`SELECT count(*)::int AS n FROM otc_education.institutions WHERE id=ANY(${ids}::text[])`;
 if(found[0]?.n!==batch.length)throw Error('Readback count mismatch; resume same release');
 verified+=found[0].n;
}
console.log(JSON.stringify({...summary,applied:true,inserted,verified,existingPreserved:verified-inserted,coverage:'Identity presence only; existing records not reconciled to dump'}));
