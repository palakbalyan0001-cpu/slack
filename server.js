const express=require('express');
const app=express();
const cookieparse=require('cookie-parser');
app.use(cookieparse());
const connectdb = require('./config/db');
require('dotenv').config();
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

const authroutes=require('./routes/authroutes');
app.use('/',authroutes);
const workspaces=require('./routes/workspaces');
app.use('/Users',workspaces);

app.listen(process.env.PORT,()=>{
    console.log("server started");
    connectdb();
})
