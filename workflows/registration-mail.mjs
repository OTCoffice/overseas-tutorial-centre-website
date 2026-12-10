export async function sendRegistrationMail(userId){
 'use workflow';
 await deliver(userId);
}
async function deliver(userId){
 'use step';
 const {deliverRegistration}=await import('../lib/client-registration.mjs');
 await deliverRegistration(userId);
}
deliver.maxRetries=8;
