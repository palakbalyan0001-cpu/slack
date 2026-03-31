const mongoose=require('mongoose');
require('dotenv').config();
const connectdb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_DB);
        console.log("Mongodb connected succesfully");
    }
    catch(error){
        console.log(`Failed to connect ${error}`);
    }
}
module.exports=connectdb;