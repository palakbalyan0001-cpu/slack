const yup=require('yup');
const loginvalidate=yup.object({
    email:yup.string().email("Invalid email format").required("Enter the email"),
    password:yup.string().required("Enter the Password")
})
module.exports=loginvalidate