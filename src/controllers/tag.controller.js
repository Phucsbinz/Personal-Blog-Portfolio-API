// Tag Controller - Xử lý logic cho API tags
import * as TagModel from "../models/tag.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * GET /api/v1/tags
 * Lấy danh sách tất cả tags
 */
export async function getAll(req, res, next) {
  try {
    const tags = await TagModel.findAll();
    return sendSuccess(res, tags, "Tags retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/tags/:id
 * Lấy chi tiết tag theo ID
 */
export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const tag = await TagModel.findById(parseInt(id));

    if (!tag) {
      return sendError(res, "NOT_FOUND", "Tag not found", 404);
    }

    return sendSuccess(res, tag, "Tag retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/tags
 * Tạo tag mới
 */
export async function create(req, res, next) {
  try {
    // Kiểm tra tên tag đã tồn tại chưa
    const existing = await TagModel.findByName(req.body.name);
    if (existing) {
      return sendError(
        res,
        "DUPLICATE",
        `Tag "${req.body.name}" already exists`,
        409
      );
    }

    const tag = await TagModel.create(req.body);
    return sendSuccess(res, tag, "Tag created successfully", 201);
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/v1/tags/:id
 * Cập nhật tag
 */
export async function update(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await TagModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Tag not found", 404);
    }

    // Kiểm tra tên tag mới đã tồn tại chưa (trừ chính nó)
    if (req.body.name) {
      const duplicate = await TagModel.findByName(req.body.name);
      if (duplicate && duplicate.id !== parseInt(id)) {
        return sendError(
          res,
          "DUPLICATE",
          `Tag "${req.body.name}" already exists`,
          409
        );
      }
    }

    const tag = await TagModel.update(parseInt(id), req.body);
    return sendSuccess(res, tag, "Tag updated successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/tags/:id
 * Xóa tag
 */
export async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await TagModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Tag not found", 404);
    }

    await TagModel.remove(parseInt(id));
    return sendSuccess(res, null, "Tag deleted successfully");
  } catch (error) {
    next(error);
  }
}
