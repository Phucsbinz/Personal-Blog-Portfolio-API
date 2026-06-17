import { Router } from "express";
import authorRoutes from "./author.routes.js";
import tagRoutes from "./tag.routes.js";
import blogPostRoutes from "./blogPost.routes.js";
import projectRoutes from "./project.routes.js";
import newsletterRoutes from "./newsletter.routes.js";
import profileRoutes from "./profile.routes.js";

const router = Router();

router.use("/authors", authorRoutes);
router.use("/tags", tagRoutes);
router.use("/blog-posts", blogPostRoutes);
router.use("/projects", projectRoutes);
router.use("/newsletter", newsletterRoutes);
router.use("/profile", profileRoutes);

export default router;
