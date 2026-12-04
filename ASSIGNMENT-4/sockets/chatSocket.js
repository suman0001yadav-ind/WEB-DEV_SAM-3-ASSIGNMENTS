
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const initializeChat = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  // Authenticate socket connection using JWT
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      const user = await User.findById(decoded.id);

      if (!user) {
        return next(new Error("User not found"));
      }

      socket.user = user;
      next();

    } catch (error) {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`${socket.user.name} connected to chat`);

    // Join general chat room
    socket.join("general");

    // Receive and broadcast messages
    socket.on("chat:send", (data) => {
      const message = data?.message?.trim();

      if (!message || message.length > 1000) {
        return;
      }

      const chatMessage = {
        sender: socket.user.name,
        message,
        timestamp: new Date()
      };

      io.to("general").emit(
        "chat:message",
        chatMessage
      );

      console.log(
        `${socket.user.name}: ${message}`
      );
    });

    socket.on("disconnect", () => {
      console.log(`${socket.user.name} disconnected`);
    });
  });

  return io;
};

export default initializeChat;
