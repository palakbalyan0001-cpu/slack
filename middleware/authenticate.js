const jwt=require("jsonwebtoken");

const authenticate=(req,res,next)=>{
    const token=req.cookies.token;
    if(!token){
        return res.status(403).send({message:'Token is required'});
    }
    jwt.verify(token,process.env.SECRET_KEY,(err,user)=>{
        if(err){
            res.status(403).send({message:"Invalid and expired token"});
        }
        req.user=user;
        next();
    })
    
}
module.exports=authenticate;