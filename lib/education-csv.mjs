// Shared strict CSV parser for official bulk snapshots.
export function* csvRows(input){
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
