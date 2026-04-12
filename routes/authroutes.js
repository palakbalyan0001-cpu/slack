const { resolveInclude } = require('ejs');
const express=require('express');
const router=express.Router();

const {getdashboard,getlogin,getsignup,resend,verifyotp,postlogin,postsignup}=require('../controllers/authcontroller')

router.get('/',getdashboard);
router.get('/home',getdashboard);
router.get('/login',getlogin);
router.post('/login',postlogin);
router.get('/signup',getsignup);
router.post('/signup',postsignup);
router.post('/verify-otp',verifyotp);
router.post('/resend',resend)

module.exports=router;