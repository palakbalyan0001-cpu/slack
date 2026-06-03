const mongoose=require('mongoose');
const { ref } = require('yup');
const channel=new mongoose.Schema({
    name:{type:String,required:true},
    workspaceId:{type:mongoose.Schema.Types.ObjectId,ref:"workspaces",required:true},
    Access:{type:String,enum:['public','private']}
});
module.exports=mongoose.model('channels',channel)