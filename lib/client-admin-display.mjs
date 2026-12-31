// Display fallbacks for older/incomplete records. Never mutate stored records.
export const adminText=value=>typeof value==='string'?value:'';
export const adminItems=value=>Array.isArray(value)?value.filter(item=>item&&typeof item==='object'&&!Array.isArray(item)):[];
export function adminCaseView(record){
 return {...record,
  routes:adminItems(record.routes),
  docs:adminItems(record.docs).map(doc=>({...doc,versions:adminItems(doc.versions)})),
  tasks:adminItems(record.tasks),actions:adminItems(record.actions),logs:adminItems(record.logs)};
}
