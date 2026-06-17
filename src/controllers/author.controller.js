// Author Controller - Xử lý logic cho API tác giả

import * as AuthorModel from "../models/author.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * GET /api/v1/authors
 * Lấy danh sách tất cả tác giả
 */
export async function getAll(req, res, next) {
  try {
    const authors = await AuthorModel.findAll();
    return sendSuccess(res, authors, "Authors retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/authors/:id
 * Lấy chi tiết tác giả theo ID
 */
export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const author = await AuthorModel.findById(parseInt(id));

    if (!author) {
      return sendError(res, "NOT_FOUND", "Author not found", 404);
    }

    return sendSuccess(res, author, "Author retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/authors
 * Tạo tác giả mới
 */
export async function create(req, res, next) {
  try {
    const author = await AuthorModel.create(req.body);
    return sendSuccess(res, author, "Author created successfully", 201);
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/v1/authors/:id
 * Cập nhật tác giả
 */
export async function update(req, res, next) {
  try {
    const { id } = req.params;

    // Kiểm tra tác giả tồn tại
    const existing = await AuthorModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Author not found", 404);
    }

    const author = await AuthorModel.update(parseInt(id), req.body);
    return sendSuccess(res, author, "Author updated successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/authors/:id
 * Xóa tác giả
 */
export async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await AuthorModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Author not found", 404);
    }

    const deleted = await AuthorModel.remove(parseInt(id));
    if (!deleted) {
      return sendError(
        res,
        "DELETE_FAILED",
        "Cannot delete author. Author may have associated blog posts.",
        400
      );
    }

    return sendSuccess(res, null, "Author deleted successfully");
  } catch (error) {
    // Xử lý lỗi FK constraint (tác giả còn bài viết)
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return sendError(
        res,
        "CONSTRAINT_ERROR",
        "Cannot delete author because they have associated blog posts. Delete the blog posts first.",
        400
      );
    }
    next(error);
  }
}
