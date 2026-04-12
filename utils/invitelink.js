const crypto=require('crypto');
const generatelink=()=>{
    return crypto.randomBytes(16).toString('hex');
}
module.exports=generatelink;