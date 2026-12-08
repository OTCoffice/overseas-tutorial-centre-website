module.exports=async function(req,res){
 const {identity,assertSameOrigin,fail}=await import('../lib/client-auth.mjs');
 const {sql}=await import('../lib/client-portal.mjs');
 const {reviewHandler,reviewTeacher}=await import('../lib/interview-review.mjs');
 return reviewHandler({identity,assertSameOrigin,fail,sql,role:reviewTeacher})(req,res);
};
