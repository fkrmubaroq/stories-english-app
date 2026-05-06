import type { Request, Response } from "express";
import type { GetUserProgressResponse, PutUserProgressRequest, PutUserProgressResponse } from "@stories/shared-types";
import { putUserProgressBodySchema, userProgressParamsSchema } from "./progress.validation.js";
import { ProgressService } from "./progress.service.js";

export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  public getUserProgress = async (request: Request, response: Response): Promise<void> => {
    const { userId } = userProgressParamsSchema.parse(request.params);
    const progress = await this.progressService.getProgressByUserId(userId);

    const payload: GetUserProgressResponse = { progress };
    response.status(200).json(payload);
  };

  public putUserProgress = async (request: Request, response: Response): Promise<void> => {
    const { userId } = userProgressParamsSchema.parse(request.params);
    const body = putUserProgressBodySchema.parse(request.body) as PutUserProgressRequest;

    const progress = await this.progressService.updateProgressByUserId(userId, body);
    const payload: PutUserProgressResponse = { progress };

    response.status(200).json(payload);
  };
}
