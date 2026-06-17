import { Router } from "express";
import * as BlogPostController from "../controllers/blogPost.controller.js";
import {
  validateBlogPost,
  validateIdParam,
} from "../middlewares/validator.js";

const router = Router();

router
  .route("/")
  .get(BlogPostController.getAll)
  .post(validateBlogPost, BlogPostController.create);

router.get("/featured", BlogPostController.getFeatured);

router
  .route("/:id")
  .get(validateIdParam, BlogPostController.getById)
  .put(validateIdParam, validateBlogPost, BlogPostController.update)
  .delete(validateIdParam, BlogPostController.remove);

export default router;
