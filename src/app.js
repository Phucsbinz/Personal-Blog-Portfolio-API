// App Configuration - Khởi tạo và cấu hình Express

import express from "express";
import morgan from "morgan";
import routes from "./routes/index.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

const app = express();


// Parse JSON request body
app.use(express.json());

// Parse URL-encoded request body
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (hiển thị log request trong console)
app.use(morgan("dev"));


// Route gốc - kiểm tra server hoạt động
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Personal Blog & Portfolio API",
    version: "1.0.0",
    endpoints: {
      authors: "/api/v1/authors",
      tags: "/api/v1/tags",
      blogPosts: "/api/v1/blog-posts",
      projects: "/api/v1/projects",
      newsletter: "/api/v1/newsletter",
      profile: "/api/v1/profile",
    },
  });
});

// Gắn tất cả routes với prefix /api/v1
app.use("/api/v1", routes);


// Xử lý route không tồn tại (404)
app.use(notFoundHandler);

// Xử lý lỗi toàn cục
app.use(errorHandler);

export default app;
