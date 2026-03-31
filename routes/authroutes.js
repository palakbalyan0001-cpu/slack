const express=require('express');
const router=express.Router();
const {getdashboard,getsignup, postsignup,getlogin, postlogin,logout} = require('../controllers/authcontroller');

router.get('/',getdashboard);
router.get('/home',getdashboard);
router.get('/login',getlogin);
router.post('/login',postlogin);
router.get('/signup',getsignup);
router.post('/signup',postsignup);

module.exports=router;