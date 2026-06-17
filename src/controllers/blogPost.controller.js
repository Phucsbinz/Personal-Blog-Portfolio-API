// Blog Post Controller - Xử lý logic cho API bài viết
import * as BlogPostModel from "../models/blogPost.model.js";
import * as AuthorModel from "../models/author.model.js";
import { sendSuccess, sendPaginated, sendError } from "../utils/response.js";
import { slugify } from "../utils/slugify.js";

/**
 * GET /api/v1/blog-posts
 * Lấy danh sách bài viết với phân trang và lọc
 */
export async function getAll(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 6));
    const tag = req.query.tag || null;

    const { posts, total } = await BlogPostModel.findAll({ page, limit, tag });

    const totalPages = Math.ceil(total / limit);

    return sendPaginated(res, posts, {
      page,
      limit,
      total,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/blog-posts/featured
 * Lấy bài viết nổi bật (featured / recent)
 */
export async function getFeatured(req, res, next) {
  try {
    const limit = Math.min(10, Math.max(1, parseInt(req.query.limit) || 4));
    const posts = await BlogPostModel.findFeatured(limit);
    return sendSuccess(res, posts, "Featured blog posts retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/blog-posts/:id
 * Lấy chi tiết bài viết theo ID
 */
export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const post = await BlogPostModel.findById(parseInt(id));

    if (!post) {
      return sendError(res, "NOT_FOUND", "Blog post not found", 404);
    }

    return sendSuccess(res, post, "Blog post retrieved successfully");
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/blog-posts
 * Tạo bài viết mới
 */
export async function create(req, res, next) {
  try {
    const { title, author_id } = req.body;

    // Kiểm tra author tồn tại
    const author = await AuthorModel.findById(parseInt(author_id));
    if (!author) {
      return sendError(res, "NOT_FOUND", "Author not found", 404);
    }

    // Tạo slug từ title
    const slug = slugify(title);

    const post = await BlogPostModel.create({
      ...req.body,
      slug,
    });

    return sendSuccess(res, post, "Blog post created successfully", 201);
  } catch (error) {
    // Xử lý lỗi slug trùng
    if (error.code === "ER_DUP_ENTRY") {
      return sendError(
        res,
        "DUPLICATE",
        "A blog post with this title already exists",
        409
      );
    }
    next(error);
  }
}

/**
 * PUT /api/v1/blog-posts/:id
 * Cập nhật bài viết
 */
export async function update(req, res, next) {
  try {
    const { id } = req.params;

    // Kiểm tra bài viết tồn tại
    const existing = await BlogPostModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Blog post not found", 404);
    }

    // Nếu cập nhật title, tạo lại slug
    const updateData = { ...req.body };
    if (updateData.title) {
      updateData.slug = slugify(updateData.title);
    }

    // Kiểm tra author mới tồn tại (nếu có cập nhật)
    if (updateData.author_id) {
      const author = await AuthorModel.findById(parseInt(updateData.author_id));
      if (!author) {
        return sendError(res, "NOT_FOUND", "Author not found", 404);
      }
    }

    const post = await BlogPostModel.update(parseInt(id), updateData);
    return sendSuccess(res, post, "Blog post updated successfully");
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return sendError(
        res,
        "DUPLICATE",
        "A blog post with this title already exists",
        409
      );
    }
    next(error);
  }
}

/**
 * DELETE /api/v1/blog-posts/:id
 * Xóa bài viết
 */
export async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await BlogPostModel.findById(parseInt(id));
    if (!existing) {
      return sendError(res, "NOT_FOUND", "Blog post not found", 404);
    }

    await BlogPostModel.remove(parseInt(id));
    return sendSuccess(res, null, "Blog post deleted successfully");
  } catch (error) {
    next(error);
  }
}
