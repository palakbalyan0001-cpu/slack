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

app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));


const server=http.createServer(app);
const io=new Server(server);


const { authroutes, workspaces, channels } = require('./routes');
app.use('/',authroutes);
app.use('/Users',workspaces);
app.use('/createchannels',channels);

server.listen(process.env.PORT,()=>{
    console.log("server started");
    connectdb();
})
