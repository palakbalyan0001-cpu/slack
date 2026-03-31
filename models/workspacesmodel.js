const mongoose = require('mongoose');

const workspaces = new mongoose.Schema({
    name:{type:String,required:true},
    ownerId:{type:mongoose.Schema.Types.ObjectId,ref:"users",required:true},
    members:[{type:mongoose.Schema.Types.ObjectId,ref:"users",unique:true}]
}, {
    timestamps: true 
});

module.exports = mongoose.model('workspaces', workspaces);