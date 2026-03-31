const workspaces=require("../models/workspacesmodel");
const User=require("../models/usersmodel")
const getworkspaces = async (req, res) => {
    try {
        const userId = req.params.userid;
        console.log(userId);
        const work = await User.find({_id:userId});
        return res.render('work/workspaces',{work});
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

const getworkspacesname=(req,res)=>{
    return res.render('work/name');
}

module.exports={getworkspaces,getworkspacesname}