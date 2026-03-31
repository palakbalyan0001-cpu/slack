const express=require('express');
const { getworkspaces, getworkspacesname } = require('../controllers/workspacescontroller');
const router=express.Router();
const authenticate=require("../middleware/authenticate")

router.get('/workspaces/:userid',authenticate,getworkspaces);
router.get('/workspaces/name',authenticate,getworkspacesname);

module.exports=router;