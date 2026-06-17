// Newsletter Controller - Xử lý logic cho API đăng ký bản tin
import * as NewsletterModel from "../models/newsletter.model.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * POST /api/v1/newsletter/subscribe
 * Đăng ký nhận bản tin
 */
export async function subscribe(req, res, next) {
  try {
    const { email } = req.body;
    const result = await NewsletterModel.subscribe(email);

    if (result.alreadyActive) {
      return sendError(
        res,
        "DUPLICATE_EMAIL",
        "This email is already subscribed",
        409
      );
    }

    if (result.reactivated) {
      return sendSuccess(
        res,
        result.subscriber,
        "Subscription reactivated successfully",
        200
      );
    }

    return sendSuccess(
      res,
      result.subscriber,
      "Subscribed successfully",
      201
    );
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/newsletter/unsubscribe
 * Hủy đăng ký bản tin
 */
export async function unsubscribe(req, res, next) {
  try {
    const { email } = req.body;
    const result = await NewsletterModel.unsubscribe(email);

    if (!result) {
      return sendError(
        res,
        "NOT_FOUND",
        "Email not found or already unsubscribed",
        404
      );
    }

    return sendSuccess(res, null, "Unsubscribed successfully");
  } catch (error) {
    next(error);
  }
}
