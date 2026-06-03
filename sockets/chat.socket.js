const { Server } = require('socket.io');

const initsocket = (server) => {
    const io = new Server(server);
    io.on('connection', (socket) => {
        console.log("connected");
        socket.on('chat message', msg => {
            socket.emit('recieve message', msg);
        })
    })
}
module.exports=initsocket;
