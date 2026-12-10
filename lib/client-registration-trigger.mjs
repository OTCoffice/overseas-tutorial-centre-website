import {enqueueRegistration,registrationSchema} from './client-registration.mjs';
export async function registrationVerified(email,{existingOnly=false}={}){
 let id;
 if(existingOnly){const {sql}=await import('./client-portal.mjs');const q=sql();await registrationSchema(q);const pending=await q`SELECT n.user_id FROM otc_portal_registration_mail n JOIN neon_auth."user" u ON u.id::text=n.user_id WHERE lower(u.email)=${String(email).trim().toLowerCase()} AND u."emailVerified"=true AND n.status!='sent' LIMIT 1`;id=pending[0]?.user_id;}
 else id=await enqueueRegistration(email);
 if(!id)return;
 // Durable workflow retries delivery; an email outage must not undo verification.
 const {start}=await import('workflow/api');const {sendRegistrationMail}=await import('./generated/interview-client.mjs');
 await start(sendRegistrationMail,[id],{experimental_retention:0});
}
