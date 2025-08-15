// server/server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*', // You can make this more strict by putting your frontend URL
  },
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Generic notification sender
  socket.on('send-notification', (data) => {
    socket.broadcast.emit('receive-notification', data);
  });

  // When a plan is added by instructor
  socket.on('addPlan', (plan) => {
    io.emit('newNotification', {
      message: `New plan added: ${plan.name}`,
      time: new Date().toISOString(),
    });
  });

  // When a task is added under a plan
  socket.on('addTask', (task) => {
    io.emit('newNotification', {
      message: `New task added under plan ${task.planName}: ${task.title}`,
      time: new Date().toISOString(),
    });
  });

  // When a task is added under a plan
  socket.on('updateTask', (task) => {
    io.emit('newNotification', {
      message: `${task.title} updated under plan ${task.planName}.`,
      time: new Date().toISOString(),
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(4000, () => {
  console.log('Socket.IO server running on port 4000');
});
