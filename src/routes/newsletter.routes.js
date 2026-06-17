// Newsletter Routes - Định tuyến API đăng ký bản tin

import { Router } from "express";
import * as NewsletterController from "../controllers/newsletter.controller.js";
import { validateNewsletter } from "../middlewares/validator.js";

const router = Router();

// POST /api/v1/newsletter/subscribe    → Đăng ký nhận bản tin
router.post("/subscribe", validateNewsletter, NewsletterController.subscribe);

// POST /api/v1/newsletter/unsubscribe  → Hủy đăng ký bản tin
router.post(
  "/unsubscribe",
  validateNewsletter,
  NewsletterController.unsubscribe
);

export default router;
