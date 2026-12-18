// Normalize ROR v2 education identities without inferring degree recognition.
export function parseRorEducation(raw) {
 if(!Array.isArray(raw)||!raw.length)throw Error('Expected ROR v2 array');
 const seen=new Set(),rows=[],excluded={otherType:0,missingCountry:0};
 for(const x of raw){
  if(!x||!Array.isArray(x.types)||!/^https:\/\/ror\.org\/0[a-z0-9]{8}$/.test(x.id||'')||seen.has(x.id))throw Error('Malformed or duplicate ROR identity');
  seen.add(x.id);
  if(!x.types.includes('education')){excluded.otherType++;continue}
  const name=x.names?.find(n=>n.types?.includes('ror_display'))?.value;
  const country=x.locations?.[0]?.geonames_details?.country_code;
  if(typeof name!=='string'||!name.trim()||!['active','inactive','withdrawn'].includes(x.status))throw Error('Malformed education identity: '+x.id);
  if(!/^[A-Z]{2}$/.test(country||'')){excluded.missingCountry++;continue}
  rows.push({id:x.id,name,country,website:x.links?.find(l=>l.type==='website')?.value||null,status:x.status});
 }
 if(!rows.length)throw Error('No usable education identities');
 return {rows,excluded,sourceCount:raw.length};
}
export function rorBatches(rows,size=200){
 if(!Number.isInteger(size)||size<1||size>500)throw Error('Invalid batch size');
 return Array.from({length:Math.ceil(rows.length/size)},(_,i)=>rows.slice(i*size,(i+1)*size));
}
