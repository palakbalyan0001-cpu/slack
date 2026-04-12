const mongoose=require('mongoose');
const otpschema= new mongoose.Schema({
    email:{type:String},
    otp:{type:String},
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300 
    }
});
module.exports= mongoose.model("Otp",otpschema)