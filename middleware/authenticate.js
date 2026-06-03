const jwt=require("jsonwebtoken");

const authenticate=(req,res,next)=>{
    const token=req.cookies.token;

    if(!token){
        const joinlink = req.params.joinlink;
        const id = req.params.id;

        if (joinlink && id) {
            return res.redirect(`/login?joinlink=${joinlink}&workspace=${id}`);
        }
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