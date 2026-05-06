import { Router } from "express";
import { asyncHandler } from "../../shared/async-handler.js";
import { StoriesController } from "./stories.controller.js";
import { StoriesRepository } from "./stories.repository.js";
import { StoriesService } from "./stories.service.js";

const storiesRepository = new StoriesRepository();
const storiesService = new StoriesService(storiesRepository);
const storiesController = new StoriesController(storiesService);

export const storiesRouter = Router();

storiesRouter.get("/", asyncHandler(storiesController.getStories));
storiesRouter.get("/:storyId", asyncHandler(storiesController.getStoryDetail));
