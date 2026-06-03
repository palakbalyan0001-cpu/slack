const express=require('express');
const {channels} = require('../controllers');
const router=express.Router();

router.post('/',channels.getchannel);
module.exports=router;