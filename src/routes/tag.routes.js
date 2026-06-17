// Tag Routes - Định tuyến API tags

import { Router } from "express";
import * as TagController from "../controllers/tag.controller.js";
import { validateTag, validateIdParam } from "../middlewares/validator.js";

const router = Router();

// GET    /api/v1/tags      → Lấy danh sách tags
// POST   /api/v1/tags      → Tạo tag mới
router.route("/").get(TagController.getAll).post(validateTag, TagController.create);

// GET    /api/v1/tags/:id  → Lấy chi tiết tag
// PUT    /api/v1/tags/:id  → Cập nhật tag
// DELETE /api/v1/tags/:id  → Xóa tag
router
  .route("/:id")
  .get(validateIdParam, TagController.getById)
  .put(validateIdParam, validateTag, TagController.update)
  .delete(validateIdParam, TagController.remove);

export default router;
