import { Router } from "express";
import * as ProjectController from "../controllers/project.controller.js";
import {
  validateProject,
  validateIdParam,
} from "../middlewares/validator.js";

const router = Router();

router
  .route("/")
  .get(ProjectController.getAll)
  .post(validateProject, ProjectController.create);

router
  .route("/:id")
  .get(validateIdParam, ProjectController.getById)
  .put(validateIdParam, validateProject, ProjectController.update)
  .delete(validateIdParam, ProjectController.remove);

export default router;
