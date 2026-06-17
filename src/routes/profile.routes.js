import { Router } from "express";
import * as ProfileController from "../controllers/profile.controller.js";
import { validateProfile } from "../middlewares/validator.js";

const router = Router();

router.get("/", ProfileController.getProfile);
router.put("/", validateProfile, ProfileController.updateProfile);

export default router;
