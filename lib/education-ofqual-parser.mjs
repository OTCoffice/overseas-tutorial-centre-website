export function parseOfqualOrganisations(csv){
 const table=[];let row=[],v='',quoted=false;const finish=()=>{row.push(v);v='';if(row.some(x=>x!==''))table.push(row);row=[]};
 for(let i=0;i<csv.length;i++){const c=csv[i];if(quoted){if(c==='"'&&csv[i+1]==='"'){v+='"';i++}else if(c==='"')quoted=false;else v+=c}else if(c==='"'){if(v!=='')throw Error('Unexpected quote');quoted=true}else if(c===','){row.push(v);v=''}else if(c==='\n'){finish()}else if(c!=='\r')v+=c}
 if(quoted)throw Error('Unclosed quote');if(v||row.length)finish();
 const header=table.shift()?.map(x=>x.replace(/^\uFEFF/,''));
 const required=['Recognition Number','Name','Ofqual Status','Ofqual Recognised From','Ofqual Recognised To','CCEA Regulation Status','CCEA Regulation Recognised From','CCEA Regulation Recognised To'];
 if(!header||required.some(k=>!header.includes(k)))throw Error('Unexpected header');
 const seen=new Set();return table.map(r=>{if(r.length!==header.length)throw Error('Incomplete CSV row');const get=k=>r[header.indexOf(k)]?.trim()||null;const code=get('Recognition Number'),name=get('Name');if(!code||!name||seen.has(code))throw Error('Invalid or duplicate recognition number');seen.add(code);return {code,name,ofqual_status:get('Ofqual Status'),ofqual_from:get('Ofqual Recognised From'),ofqual_to:get('Ofqual Recognised To'),ccea_status:get('CCEA Regulation Status'),ccea_from:get('CCEA Regulation Recognised From'),ccea_to:get('CCEA Regulation Recognised To')}})
}
