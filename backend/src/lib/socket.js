import { Server } from "socket.io";
import http from "http";
import express from "express";
import dotenv from "dotenv";
import path from "path";
import Message from "../models/message.model.js"; // IMPORT THE MESSAGE MODEL HERE

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

const frontendOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

const app = express();
const server = http.createServer(app);

// Store connected users: { userId: socketId }
const userSocketMap = {};

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

const io = new Server(server, {
  cors: {
    origin: frontendOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  // Emit online users list to everyone
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  // ✅ Handle group joining
  socket.on("joinGroup", (groupId) => {
    socket.join(groupId);
    console.log(`User ${userId} joined group ${groupId}`);
  });

  // ✅ Optional: Handle group leaving
  socket.on("leaveGroup", (groupId) => {
    socket.leave(groupId);
    console.log(`User ${userId} left group ${groupId}`);
  });

  // ✅ Handle delivered messages
  socket.on("message:delivered", async ({ messageId, senderId }) => {
    console.log(`Message ${messageId} was delivered.`);
    const senderSocketId = getReceiverSocketId(senderId);
    if (senderSocketId) {
      io.to(senderSocketId).emit("messageStatusUpdated", {
        messageId,
        status: "delivered",
      });
    }

    await Message.findByIdAndUpdate(messageId, { status: "delivered" });
  });

  // ✅ Handle read messages
  socket.on("message:read", async ({ messageId, senderId }) => {
    console.log(`Message ${messageId} was read.`);
    const senderSocketId = getReceiverSocketId(senderId);
    if (senderSocketId) {
      io.to(senderSocketId).emit("messageStatusUpdated", {
        messageId,
        status: "read",
      });
    }

    await Message.findByIdAndUpdate(messageId, { status: "read", seen: true });
  });

  // ✅ Handle disconnection
  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };
