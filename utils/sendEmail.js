const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "palakbalyan0001@gmail.com",
        pass: "qfnn pray sone yjej"
    }
});

const sendEmail = async (email, otp) => {
    await transporter.sendMail({
        from: "palakbalyan0001@gmail.com",
        to: email,
        subject: "OTP Verification",
        text: `Your OTP is ${otp}`
    });
};

module.exports = sendEmail;