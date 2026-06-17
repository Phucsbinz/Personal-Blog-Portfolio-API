// Profile Controller - Xử lý logic cho API trang About
import * as ProfileModel from "../models/profile.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * GET /api/v1/profile
 * Lấy thông tin profile (bao gồm skills, experiences, educations)
 */
export async function getProfile(req, res, next) {
  try {
    const profile = await ProfileModel.findFirst();

    if (!profile) {
      return sendError(res, "NOT_FOUND", "Profile not found", 404);
    }

    return sendSuccess(res, profile, "Profile retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/v1/profile
 * Cập nhật thông tin profile
 */
export async function updateProfile(req, res, next) {
  try {
    const profile = await ProfileModel.updateProfile(req.body);
    return sendSuccess(res, profile, "Profile updated successfully");
  } catch (error) {
    next(error);
  }
}
