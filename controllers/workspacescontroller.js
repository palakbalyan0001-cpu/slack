const workspaces = require("../models/workspacesmodel");
const User = require("../models/usersmodel");
const inviteEmail = require("../utils/inviteEmail");
const generatelink = require("../utils/invitelink");
const getworkspaces = async (req, res) => {
    try {
        const {userid,joinlink,id} = req.params;
        //here id is workspacesid from query
        const invited = await workspaces.find({$or:[{_id:id},{$and:[{members:userid},{ownerId:{$ne:userid}}]}]}).populate('ownerId','name');
        console.log(invited)
        const work = await workspaces.find({ ownerId: userid });
        return res.render('work/workspaces', { work, invited });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

const workspacesdetail = async (req, res) => {
    try {
        const userId = req.user.userId;
        const obj = {
            ownerId: userId,
            members: userId
        }
        const workspacesdetails = new workspaces(obj);
        await workspacesdetails.save();
        return res.render('work/name', { workspacesdetails });
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

const workspacesname = async (req, res) => {
    try {
        const workid = req.params.workspacesid;
        const update = await workspaces.findOneAndUpdate({ _id: workid }, { $set: { name: req.body.name } }, { new: true });
        res.render('work/admindetail', { workid });
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

const workspacesjoin = async (req, res) => {
    const workid = req.params.workid;
    const update = await workspaces.findByIdAndUpdate({ _id: workid }, { $set: { Adminname: req.body.name } }, { new: true });
    res.render('work/join', { id: update._id, name: update.name });
}

const invitemembers = async (req, res) => {
    try {
        const workspacesid = req.params.id;
        const workspacesuser = await workspaces.findById({ _id: workspacesid })
        console.log(req.user.userId);
        const adminuser=await User.findOne({_id:req.user.userId})
        console.log(adminuser.email);
        let emails = [];
        if (req.body.emails) {
            emails = JSON.parse(req.body.emails);
        }
        for (let email of emails) {
            const getid = await User.findOne({ email: email })
            if (getid) {
                const senderemail = adminuser.email;
                const link = await generatelink();
                const inviteurl=`http://localhost:3000/Users/${link}/${workspacesuser._id}`
                await inviteEmail(email, senderemail, inviteurl);
                await workspaces.findOneAndUpdate({ _id: workspacesid }, { $set: { invitelink: link } });
            }
        }
        return res.redirect(`/Users/work/dashboard/${workspacesuser._id}`);
    }
    catch(error){
        console.log(error);
    }

}

const dashboard = async (req, res) => {
    try{
    const workspacesid = req.params.id;
    const getspaces = await workspaces.findOne({ _id: workspacesid });
    return res.render('work/dashboard', { getspaces });
    }
    catch(error){
        console.log(error);
    }
}

const joinmembers=async(req,res)=>{
    try{
        const id=req.params.id;
        const getspaces=await workspaces.findByIdAndUpdate({_id:id},{$addToSet:{members:req.user.userId}});
        return res.render('work/dashboard', { getspaces })
    }
    catch(error){
        res.status(404).send(error);
    }
}

module.exports = { getworkspaces, workspacesdetail, workspacesname, workspacesjoin, invitemembers, dashboard,joinmembers }