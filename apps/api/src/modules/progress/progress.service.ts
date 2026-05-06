import type { PutUserProgressRequest, UserProgress } from "@stories/shared-types";
import { ProgressRepository } from "./progress.repository.js";

export class ProgressService {
  constructor(private readonly progressRepository: ProgressRepository) {}

  public async getProgressByUserId(userId: string): Promise<UserProgress | null> {
    return this.progressRepository.findByUserId(userId);
  }

  public async updateProgressByUserId(userId: string, payload: PutUserProgressRequest): Promise<UserProgress> {
    return this.progressRepository.upsertByUserId(userId, payload);
  }
}
