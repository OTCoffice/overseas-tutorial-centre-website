import {csvRows} from './education-csv.mjs';
// Source-scoped sponsor register; never accreditation or admissions.
const header=["Sponsor Name","Town/City","Additional Locations","Sponsor Type","Status","Route","Immigration Compliance"];
export function parseSponsorSnapshot(input){
 const iterator=csvRows(input.replace(/^\uFEFF/,'')),columns=iterator.next().value||[];
 if(columns.length!==header.length||columns.some((x,i)=>x.trim()!==header[i]))throw Error('Unexpected sponsor CSV header');
 let sourceRows=0,duplicates=0;const seen=new Set(),rows=[];
 for(const cells of iterator){
  if(cells.every(x=>!x.trim()))continue;
  sourceRows++;
  if(cells.length!==header.length)throw Error('Invalid column count at source row '+sourceRows);
  const [sponsor_name,town,additional_locations,sponsor_type,status,route,immigration_compliance]=cells.map(x=>x.trim());
  if(!sponsor_name||!sponsor_type||!status||!['Student','Child Student'].includes(route))throw Error('Missing or unknown scope at source row '+sourceRows);
  const key=JSON.stringify([sponsor_name,town,additional_locations,sponsor_type,status,route,immigration_compliance]);
  if(seen.has(key)){duplicates++;continue;}seen.add(key);
  rows.push({source_row_id:sourceRows,sponsor_name,town,additional_locations,sponsor_type,status,route,immigration_compliance});
 }
 if(!rows.length)throw Error('Empty sponsor snapshot');
 return {sourceRows,duplicates,rows};
}
