// Preview-only pilot. Never return API credentials, transcripts or internal student records.
module.exports=async function handler(req,res){
 const {identity,assertSameOrigin,fail}=await import('../lib/client-auth.mjs');
 const {sql}=await import('../lib/client-portal.mjs');
 const {interviewHandler}=await import('../lib/interview-coach.mjs');
 return interviewHandler({identity,assertSameOrigin,fail,sql})(req,res);
};
