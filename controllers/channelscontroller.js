const channelmodel = require("../models/channelmodel");
const  channel  = require("../models/channelmodel");
const  workspaces  = require("../models/workspacesmodel");


const getchannel = async (req, res) => {
    try {
        const { name, visibility, id } = req.body;

        await channel.create({
            name: name,
            access: visibility,
            workspaceId: id
        });

        const getspaces = await workspaces.findById(id);
        const channels=await channel.find({workspaceId:id});
        return res.status(200).json(`/Users/work/dashboard/${id}`);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error creating channel");
    }
};

module.exports = { getchannel };