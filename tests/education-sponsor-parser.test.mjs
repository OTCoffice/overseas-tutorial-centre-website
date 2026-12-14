import test from 'node:test';
import assert from 'node:assert/strict';
import {parseSponsorSnapshot as parse} from '../lib/education-sponsor-parser.mjs';
const H="Sponsor Name,Town/City,Additional Locations,Sponsor Type,Status,Route,Immigration Compliance\n", A="\"Example, College\",London,,Independent school,Student Sponsor,Student,", B="Example School,York,,Independent school,Student Sponsor,Child Student,Subject To Action Plan";
test('preserve compliance and deduplicate only identical rows',()=>{const r=parse('\uFEFF'+H+A+'\r\n'+A+'\r\n'+B+'\r\n');assert.equal(r.sourceRows,3);assert.equal(r.duplicates,1);assert.equal(r.rows.length,2);assert.equal(r.rows[0].sponsor_name,'Example, College');assert.equal(r.rows[1].source_row_id,3);assert.equal(r.rows[1].immigration_compliance,'Subject To Action Plan')});
test('separate routes',()=>assert.equal(parse(H+B+'\n'+B.replace('Child Student','Student')).rows.length,2));
test('multiline locations',()=>assert.equal(parse(H+'Example,London,"Location A\nLocation B",Private provider,Probationary Sponsor,Student,').rows[0].additional_locations,'Location A\nLocation B'));
for(const [i,input] of [H.replace('Sponsor Name','Name')+A,H+'Example,London',H+B.replace('Child Student','Worker'),H,H+'"Unclosed',H+',London,,Private provider,Student Sponsor,Student,'].entries())test('reject malformed snapshot '+i,()=>assert.throws(()=>parse(input)));
