import type { Request, Response } from "express";
import type { GetStoryDetailResponse } from "@stories/shared-types";
import { StoriesService } from "./stories.service.js";

export class StoriesController {
  constructor(private readonly storiesService: StoriesService) {}

  public getStories = async (_request: Request, response: Response): Promise<void> => {
    const data = await this.storiesService.getStories();
    response.status(200).json(data);
  };

  public getStoryDetail = async (request: Request, response: Response): Promise<void> => {
    const story = await this.storiesService.getStoryDetail(request.params.storyId);

    const payload: GetStoryDetailResponse = { story };
    response.status(200).json(payload);
  };
}
