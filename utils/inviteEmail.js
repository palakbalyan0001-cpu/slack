const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "palakbalyan0001@gmail.com",
        pass: "qfnn pray sone yjej"
    }
});

const inviteEmail = async (email,senderemail,inviteurl) => {
    await transporter.sendMail({
        from: "palakbalyan0001@gmail.com",
        to: email,
        subject: `${senderemail} has invited you to work with them in slack`,
        text: `click to join the workspaces`,
        html:`<a href="${inviteurl}">Join Workplaces</a>`
});
}
module.exports = inviteEmail;