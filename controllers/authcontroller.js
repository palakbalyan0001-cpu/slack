const { clear } = require('console');
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken");
const User = require('../models/usersmodel')

const getdashboard=async(req,res)=>{
    try{
        res.render('authejs/home');
    }
    catch(error){
        console.log(error);
    }
}

const getlogin = (req, res) => {
    res.render('authejs/login', { message: null });
}
const postlogin = async (req, res) => {
    if (req.body.email == "" || req.body.password == "") {
        return res.render('authejs/login', { message: 'Enter email and password' })
    }
    const getuser = await User.findOne({ email: req.body.email })
    console.log(getuser);
    if (getuser) {
        const matchpass = await bcrypt.compare(req.body.password, getuser.password);
        if (matchpass) {
            const payload={
                userId:getuser._id,
                email:getuser.email
            }
            const token=jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"1d"});
            console.log(token);
            res.cookie('token',token,{
                httpOnly:true,
                maxAge:45000
            });
            const userid=getuser._id.toString();
            console.log(userid)
            res.redirect(`/Users/workspaces/${userid}`);
        }
        else {
            return res.render('authejs/login', { message: "Invalid Password" })
        }
    }
    else {
        return res.render('authejs/register', { message: null });
    }
}

const getsignup = (req, res) => {
    res.render('authejs/register', { message: null });
}
const postsignup = async (req, res) => {
    try {
        if (req.body.name == "" || req.body.email == "" || req.body.password == "" || req.body.conpass == "") {
            return res.render('authejs/register', { message: 'Enter all the details' })
        }
        const getemail =await User.findOne({ email: req.body.email });
        if (getemail) {
            return res.render('authejs/register', { message: 'Already Registered,Please login' });
        }
        else {
            if (req.body.password == req.body.conpass) {
                const hashpass = await bcrypt.hash(req.body.password, 10);
                const user = new User({
                    name: req.body.name,
                    email: req.body.email,
                    password: hashpass,
                })
                await user.save();
                return res.redirect('/login');
            }
            else {
                return res.render('authejs/register', { message: 'Password not matched' });
            }
        }
    }
    catch (error) {
        console.log(error);
    }
}

module.exports = { getdashboard, getlogin, postlogin,getsignup, postsignup }
