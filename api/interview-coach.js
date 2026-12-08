// Preview-only voice and authenticated private review. Never return API credentials.
module.exports=async function handler(req,res){
 const {identity,assertSameOrigin,fail}=await import('../lib/client-auth.mjs');
 const {sql}=await import('../lib/client-portal.mjs');
 if(req.query?.review==='1'){
  const {reviewHandler,reviewTeacher}=await import('../lib/interview-review.mjs');
  return reviewHandler({identity,assertSameOrigin,fail,sql,role:reviewTeacher})(req,res);
 }
 const {interviewHandler}=await import('../lib/interview-coach.mjs');
 return interviewHandler({identity,assertSameOrigin,fail,sql})(req,res);
};
