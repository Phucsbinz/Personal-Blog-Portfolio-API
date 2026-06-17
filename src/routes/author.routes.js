// Author Routes - Định tuyến API tác giả

import { Router } from "express";
import * as AuthorController from "../controllers/author.controller.js";
import { validateAuthor, validateIdParam } from "../middlewares/validator.js";

const router = Router();

// GET    /api/v1/authors      → Lấy danh sách tác giả
// POST   /api/v1/authors      → Tạo tác giả mới
router.route("/").get(AuthorController.getAll).post(validateAuthor, AuthorController.create);

// GET    /api/v1/authors/:id  → Lấy chi tiết tác giả
// PUT    /api/v1/authors/:id  → Cập nhật tác giả
// DELETE /api/v1/authors/:id  → Xóa tác giả
router
  .route("/:id")
  .get(validateIdParam, AuthorController.getById)
  .put(validateIdParam, validateAuthor, AuthorController.update)
  .delete(validateIdParam, AuthorController.remove);

export default router;
