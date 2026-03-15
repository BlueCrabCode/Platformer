const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

server.listen(process.env.PORT || 3000)

io.on('connection', (client) => {
    console.log('Client connected');

    client.on('senddata', (data) => {
        console.log('Client sending data');
        io.emit(data.name, data.value);
    });

    client.on('disconnect', () => {
        console.log('Client disconnected');
    });
});
