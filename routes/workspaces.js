const express=require('express');
const router=express.Router();
const authenticate=require("../middleware/authenticate");
const { getworkspaces, workspacesdetail, workspacesname, workspacesjoin, joinmembers, dashboard, invitemembers, deleteworkspaces } = require('../controllers/workspacescontroller');

router.get('/workspaces/:userid',authenticate,getworkspaces);
router.get('/workspaces/:joinlink/:id',authenticate,getworkspaces);
router.post('/workspacesdetail',authenticate,workspacesdetail);
router.post('/workspacesname/:workspacesid',authenticate,workspacesname);
router.post('/workspacesjoin/:workid',authenticate,workspacesjoin);
router.post('/join/:id',authenticate,invitemembers)
router.get('/work/dashboard/:id',authenticate,dashboard);
router.get('/:joinlink/:id',authenticate,joinmembers);
router.delete('/workspacesdelete/:id',authenticate,deleteworkspaces);

module.exports=router;