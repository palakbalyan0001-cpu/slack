const express=require('express');
const app=express();
const {Server}=require('socket.io');
const http=require('http');
const cookieparse=require('cookie-parser');
app.use(cookieparse());
const connectdb = require('./config/db');
require('dotenv').config();
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));


const server=http.createServer(app);
const io=new Server(server);
io.on('connection',(Socket)=>{
    console.log("connected");
})

const { authroutes, workspaces } = require('./routes');
app.use('/',authroutes);
app.use('/Users',workspaces);

server.listen(process.env.PORT,()=>{
    console.log("server started");
    connectdb();
})
