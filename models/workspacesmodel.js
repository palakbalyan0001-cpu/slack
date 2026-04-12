const mongoose = require('mongoose');

const workspaces = new mongoose.Schema({
    name:{type:String},
    Adminname:{type:String},
    invitelink:{type:String},
    ownerId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    members:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}]
}, {
    timestamps: true 
});

module.exports = mongoose.model('workspaces', workspaces);