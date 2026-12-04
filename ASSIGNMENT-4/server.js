
import express from "express";
import dotenv from "dotenv";
import http from "http";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import initializeChat from "./sockets/chatSocket.js";

dotenv.config();

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Middleware
app.use(express.json());

// Authentication Routes
app.use("/api/auth", authRoutes);

// Notes Routes
app.use("/api/notes", noteRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Secure Connect Platform!"
  });
});

const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  await connectDB();

  // Initialize Socket.IO
  initializeChat(server);

  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("Socket.IO initialized successfully");
  });
};

startServer();
