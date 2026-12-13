// Import the extracted official ROR v2 JSON dump, not paginated API results.
// Usage: OTC_EDUCATION_WRITE_URL=... node scripts/import-education-ror.mjs dump.json version YYYY-MM-DD https://doi.org/...
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {neon} from '@neondatabase/serverless';
const [file,version,checkedOn,sourceUrl]=process.argv.slice(2);
if(!file||!version||!/^\d{4}-\d{2}-\d{2}$/.test(checkedOn||'')||!/^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/.test(sourceUrl||''))throw Error('Provide extracted JSON, release version, date and official DOI');
if(!process.env.OTC_EDUCATION_WRITE_URL)throw Error('Dedicated write connection required');
const bytes=await readFile(file), raw=JSON.parse(bytes);
if(!Array.isArray(raw)||raw.length<1000)throw Error('Expected complete ROR v2 JSON dump');
const checksum=createHash('sha256').update(bytes).digest('hex'),id='ror:'+version;
const sql=neon(process.env.OTC_EDUCATION_WRITE_URL);
const existing=await sql`SELECT checksum FROM otc_education.releases WHERE id=${id}`;
if(existing.length&&existing[0].checksum!==checksum)throw Error('Release checksum conflict');
const rows=raw.filter(x=>Array.isArray(x.types)&&x.types.includes('education')).map(x=>({id:x.id,name:x.names?.find(n=>n.types?.includes('ror_display'))?.value,country:x.locations?.[0]?.geonames_details?.country_code,website:x.links?.find(l=>l.type==='website')?.value||null,status:x.status})).filter(x=>/^https:\/\/ror\.org\/[a-z0-9]+$/.test(x.id||'')&&x.name&&/^[A-Z]{2}$/.test(x.country||'')&&['active','inactive','withdrawn'].includes(x.status));
if(!rows.length)throw Error('No education records parsed');
await sql.transaction([
 sql`INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum) VALUES (${id},'ROR',${sourceUrl},'CC0; GeoNames attribution CC BY 4.0',${version},${checkedOn},${checksum}) ON CONFLICT(id) DO NOTHING`,
 ...Array.from({length:Math.ceil(rows.length/500)},(_,i)=>sql`INSERT INTO otc_education.institutions(id,name,country,website,status,release_id) SELECT x.id,x.name,x.country,x.website,x.status,${id} FROM jsonb_to_recordset(${JSON.stringify(rows.slice(i*500,(i+1)*500))}::jsonb) AS x(id text,name text,country text,website text,status text) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,country=EXCLUDED.country,website=EXCLUDED.website,status=EXCLUDED.status,release_id=EXCLUDED.release_id,updated_at=now() WHERE (SELECT checked_on FROM otc_education.releases WHERE id=otc_education.institutions.release_id)<=(SELECT checked_on FROM otc_education.releases WHERE id=EXCLUDED.release_id)`)
]);
console.log('Imported '+rows.length+' ROR education identities; not proof of course recognition or admissions eligibility.');
