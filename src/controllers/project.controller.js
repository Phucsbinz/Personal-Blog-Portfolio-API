// Project Controller - Xử lý logic cho API dự án
import * as ProjectModel from "../models/project.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * GET /api/v1/projects
 * Lấy danh sách tất cả projects
 */
export async function getAll(req, res, next) {
  try {
    const projects = await ProjectModel.findAll();
    return sendSuccess(res, projects, "Projects retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/projects/:id
 * Lấy chi tiết project theo ID
 */
export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const project = await ProjectModel.findById(parseInt(id));

    if (!project) {
      return sendError(res, "NOT_FOUND", "Project not found", 404);
    }

    return sendSuccess(res, project, "Project retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/projects
 * Tạo project mới
 */
export async function create(req, res, next) {
  try {
    const project = await ProjectModel.create(req.body);
    return sendSuccess(res, project, "Project created successfully", 201);
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/v1/projects/:id
 * Cập nhật project
 */
export async function update(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await ProjectModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Project not found", 404);
    }

    const project = await ProjectModel.update(parseInt(id), req.body);
    return sendSuccess(res, project, "Project updated successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/projects/:id
 * Xóa project
 */
export async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await ProjectModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Project not found", 404);
    }

    await ProjectModel.remove(parseInt(id));
    return sendSuccess(res, null, "Project deleted successfully");
  } catch (error) {
    next(error);
  }
}
