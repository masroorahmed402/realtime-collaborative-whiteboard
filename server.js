const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const roomUsers = {};
const roomHistory = {};

app.use(express.static(__dirname));

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("undo", (roomId) => {
  if (roomHistory[roomId] && roomHistory[roomId].length > 0) {
    roomHistory[roomId].pop();
  }

  socket.to(roomId).emit("undo");
});
  socket.on("join-room", (roomId) => {
  socket.join(roomId);
  socket.roomId = roomId;

  roomUsers[roomId] = (roomUsers[roomId] || 0) + 1;

  io.to(roomId).emit("user-count", roomUsers[roomId]);

  console.log(`User joined room: ${roomId}`);
  if (roomHistory[roomId]) {
  socket.emit("load-history", roomHistory[roomId]);
}
});

  socket.on("draw", (data) => {
  const roomId = data.roomId;

  if (!roomHistory[roomId]) {
    roomHistory[roomId] = [];
  }

  roomHistory[roomId].push(data);

  socket.to(roomId).emit("draw", data);
});

  socket.on("clear", (roomId) => {
  roomHistory[roomId] = [];
  socket.to(roomId).emit("clear");
});

  socket.on("disconnect", () => {
  const roomId = socket.roomId;

  if (roomId && roomUsers[roomId]) {
    roomUsers[roomId]--;

    if (roomUsers[roomId] <= 0) {
      delete roomUsers[roomId];
    } else {
      io.to(roomId).emit("user-count", roomUsers[roomId]);
    }
  }

  console.log("User disconnected");
});
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});