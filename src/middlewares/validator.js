// Validator Middleware - Xác thực dữ liệu đầu vào

import { sendError } from "../utils/response.js";

/**
 * Kiểm tra email có đúng format không
 * @param {string} email - Địa chỉ email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Kiểm tra giá trị có phải số nguyên dương không
 * @param {*} value - Giá trị cần kiểm tra
 * @returns {boolean}
 */
export function isPositiveInteger(value) {
  const num = parseInt(value);
  return !isNaN(num) && num > 0 && num.toString() === value.toString();
}

/**
 * Middleware xác thực dữ liệu tạo/sửa blog post
 */
export function validateBlogPost(req, res, next) {
  const { title, author_id } = req.body;
  const errors = [];

  // Khi tạo mới (POST), title và author_id là bắt buộc
  if (req.method === "POST") {
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("Title is required and must be a non-empty string");
    }
    if (!author_id) {
      errors.push("Author ID is required");
    }
  }

  // Validate title length nếu có
  if (title && title.length > 255) {
    errors.push("Title must not exceed 255 characters");
  }

  // Validate author_id là số nếu có
  if (author_id && !isPositiveInteger(author_id)) {
    errors.push("Author ID must be a positive integer");
  }

  // Validate tag_ids là mảng nếu có
  if (req.body.tag_ids) {
    if (!Array.isArray(req.body.tag_ids)) {
      errors.push("tag_ids must be an array");
    } else {
      const invalidTags = req.body.tag_ids.filter(
        (id) => !isPositiveInteger(id)
      );
      if (invalidTags.length > 0) {
        errors.push("All tag_ids must be positive integers");
      }
    }
  }

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực dữ liệu tạo/sửa tag
 */
export function validateTag(req, res, next) {
  const { name } = req.body;
  const errors = [];

  if (req.method === "POST") {
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      errors.push("Tag name is required and must be a non-empty string");
    }
  }

  if (name && name.length > 50) {
    errors.push("Tag name must not exceed 50 characters");
  }

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực dữ liệu tạo/sửa author
 */
export function validateAuthor(req, res, next) {
  const { name } = req.body;
  const errors = [];

  if (req.method === "POST") {
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      errors.push("Author name is required and must be a non-empty string");
    }
  }

  if (name && name.length > 100) {
    errors.push("Author name must not exceed 100 characters");
  }

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực dữ liệu tạo/sửa project
 */
export function validateProject(req, res, next) {
  const { title } = req.body;
  const errors = [];

  if (req.method === "POST") {
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("Project title is required and must be a non-empty string");
    }
  }

  if (title && title.length > 255) {
    errors.push("Project title must not exceed 255 characters");
  }

  // Validate tag_ids là mảng nếu có
  if (req.body.tag_ids) {
    if (!Array.isArray(req.body.tag_ids)) {
      errors.push("tag_ids must be an array");
    } else {
      const invalidTags = req.body.tag_ids.filter(
        (id) => !isPositiveInteger(id)
      );
      if (invalidTags.length > 0) {
        errors.push("All tag_ids must be positive integers");
      }
    }
  }

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực email đăng ký newsletter
 */
export function validateNewsletter(req, res, next) {
  const { email } = req.body;
  const errors = [];

  if (!email || typeof email !== "string" || email.trim().length === 0) {
    errors.push("Email is required");
  } else if (!isValidEmail(email)) {
    errors.push("Invalid email format");
  } else if (email.length > 255) {
    errors.push("Email must not exceed 255 characters");
  }

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực dữ liệu cập nhật profile
 */
export function validateProfile(req, res, next) {
  const { full_name, skills, experiences, educations } = req.body;
  const errors = [];

  if (
    full_name !== undefined &&
    (typeof full_name !== "string" || full_name.trim().length === 0)
  ) {
    errors.push("Full name must be a non-empty string");
  }

  if (full_name && full_name.length > 100) {
    errors.push("Full name must not exceed 100 characters");
  }

  // Validate các mảng con
  const validateArray = (arr, fieldName) => {
    if (arr !== undefined) {
      if (!Array.isArray(arr)) {
        errors.push(`${fieldName} must be an array`);
      } else {
        arr.forEach((item, index) => {
          if (!item.description || typeof item.description !== "string") {
            errors.push(
              `${fieldName}[${index}].description is required and must be a string`
            );
          }
        });
      }
    }
  };

  validateArray(skills, "skills");
  validateArray(experiences, "experiences");
  validateArray(educations, "educations");

  if (errors.length > 0) {
    return sendError(res, "VALIDATION_ERROR", errors.join("; "), 400);
  }

  next();
}

/**
 * Middleware xác thực ID param là số nguyên dương
 */
export function validateIdParam(req, res, next) {
  const { id } = req.params;

  if (!isPositiveInteger(id)) {
    return sendError(
      res,
      "VALIDATION_ERROR",
      "ID must be a positive integer",
      400
    );
  }

  next();
}
