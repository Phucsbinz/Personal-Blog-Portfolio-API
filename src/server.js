// Server Entry Point - Khởi động server

import dotenv from "dotenv";

// Load biến môi trường từ file .env
dotenv.config();

import app from "./app.js";
import { testConnection } from "./config/database.js";

const PORT = process.env.PORT || 3000;

/**
 * Khởi động server
 * 1. Kiểm tra kết nối database
 * 2. Lắng nghe request trên PORT
 */
async function startServer() {
  try {
    // Kiểm tra kết nối database
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error(
        "❌ Cannot start server: Database connection failed."
      );
      console.error(
        "   Please check your .env configuration and make sure MySQL is running."
      );
      process.exit(1);
    }

    // Khởi động server
    app.listen(PORT, () => {
      console.log("╔══════════════════════════════════════════════╗");
      console.log("║  Personal Blog & Portfolio API               ║");
      console.log(`║  Server running on: http://localhost:${PORT}     ║`);
      console.log(`║  Environment: ${process.env.NODE_ENV || "development"}                  ║`);
      console.log("╚══════════════════════════════════════════════╝");
      console.log("");
      console.log("Available endpoints:");
      console.log(`  GET    http://localhost:${PORT}/api/v1/authors`);
      console.log(`  GET    http://localhost:${PORT}/api/v1/tags`);
      console.log(`  GET    http://localhost:${PORT}/api/v1/blog-posts`);
      console.log(`  GET    http://localhost:${PORT}/api/v1/blog-posts/featured`);
      console.log(`  GET    http://localhost:${PORT}/api/v1/projects`);
      console.log(`  POST   http://localhost:${PORT}/api/v1/newsletter/subscribe`);
      console.log(`  GET    http://localhost:${PORT}/api/v1/profile`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
