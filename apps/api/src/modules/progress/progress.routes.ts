import { Router } from "express";
import { asyncHandler } from "../../shared/async-handler.js";
import { ProgressController } from "./progress.controller.js";
import { ProgressRepository } from "./progress.repository.js";
import { ProgressService } from "./progress.service.js";

const progressRepository = new ProgressRepository();
const progressService = new ProgressService(progressRepository);
const progressController = new ProgressController(progressService);

export const progressRouter = Router();

progressRouter.get("/:userId", asyncHandler(progressController.getUserProgress));
progressRouter.put("/:userId", asyncHandler(progressController.putUserProgress));
