const { clear } = require('console');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const User = require('../models/usersmodel');
const Otp = require('../models/otpmodel');
const generateOTP = require("../utils/Otp");
const sendEmail = require("../utils/sendEmail");
const signupvalidate = require('../validations/signupvalidate');
const { nullability } = require('../validations/signupvalidate');
const loginvalidate = require('../validations/loginvalidate');

const getdashboard = async (req, res) => {
    try {
        return res.render('authejs/home');
    }
    catch (error) {
        console.log(error);
    }
}

const getlogin = (req, res) => {
    const { joinlink, workspace } = req.query;
        return res.render('authejs/login', {
        errors: null,
        message: null,
        joinlink,
        workspace
    });
}
const postlogin = async (req, res) => {
    try {
        await loginvalidate.validate(req.body, { abortEarly: false });
        const getuser = await User.findOne({ email: req.body.email })
        if (getuser) {
            const matchpass = await bcrypt.compare(req.body.password, getuser.password);
            if (matchpass) {
                const payload = {
                    userId: getuser._id,
                    email: getuser.email
                }
                const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1d" });
                res.cookie('token', token, {
                    httpOnly: true,
                    maxAge: 45000
                });
                const userid = getuser._id.toString();
                const { joinlink, workspace } = req.query;
                console.log(req.query);
                if (joinlink && workspace) {
                    return res.redirect(`/Users/workspaces/${joinlink}/${workspace}`);
                }
                res.redirect(`/Users/workspaces/${userid}`);
            }
            else {
                return res.render('authejs/login', { errors: null, message: "Invalid Password" })
            }
        }
        else {
            return res.render('authejs/register', { errors: null, message: null });
        }
    }
    catch (error) {
        if (error.name === 'ValidationError') {

            let errors = {};

            error.inner.forEach(err => {
                errors[err.path] = err.message;
            });
            console.log(errors);
            return res.status(404).render('authejs/login', {
                errors, message: null
            });
        }
    }
}
const getsignup = (req, res) => {
    res.render('authejs/register', { errors: null, message: null });
}
const postsignup = async (req, res) => {
    try {
        const validatedata = await signupvalidate.validate(req.body, { abortEarly: false });

        const getemail = await User.findOne({ email: req.body.email });
        if (getemail) {
            return res.render('authejs/register', { errors: null, message: 'Already Registered,Please login' });
        }
        else {
            if (req.body.password == req.body.conpass) {
                const hashpass = await bcrypt.hash(req.body.password, 10);
                const otp = generateOTP();
                const user = {
                    name: req.body.name,
                    email: req.body.email,
                    password: hashpass,
                }
                const { email } = req.body;
                await Otp.create({ email, otp });
                await sendEmail(email, otp);
                return res.render('authejs/otp', { message: null, email: req.body.email, user });
            }
            else {
                return res.render('authejs/register', { errors: null, message: 'Password not matched' });
            }
        }
    }
    catch (error) {
        if (error.name === 'ValidationError') {

            let errors = {};

            error.inner.forEach(err => {
                errors[err.path] = err.message;
            });
            console.log(errors);
            return res.status(404).render('authejs/register', {
                errors, message: null
            });
        }

        return res.render('authejs/register', { errors: null, message: error.message });
    }
}

const verifyotp = async (req, res) => {
    const { otp, email } = req.body;
    const user = new User({
        name: req.body.name,
        email: email,
        password: req.body.password,
    })
    const record = await Otp.findOne({ email, otp });
    if (!record) {
        return res.render('authejs/otp', { message: "Invalid OTP", email, user });

    }
    if (record.otp == req.body.otp) {
        await Otp.deleteMany({ email: record.email });
        await user.save();
        return res.redirect('/login');
    }
    else {
        return res.render('authejs/otp', { message: 'Invalid OTP', email, user });
    }

}

const resend = async (req, res) => {
    const { email } = req.body;
    const user = {
        name: req.body.name,
        email: email,
        password: req.body.password,
    }
    await Otp.deleteMany({ email });
    const otp = generateOTP();
    await Otp.create({ email, otp });

    await sendEmail(email, otp);
    return res.render('authejs/otp', { message: null, email, user });
}

module.exports = { getdashboard, getlogin, postlogin, getsignup, postsignup, verifyotp, resend }