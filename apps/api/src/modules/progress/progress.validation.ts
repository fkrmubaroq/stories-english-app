import { z } from "zod";

export const userProgressParamsSchema = z.object({
  userId: z.string().min(1, "userId is required")
});

export const putUserProgressBodySchema = z.object({
  lastStoryId: z.string().min(1, "lastStoryId is required"),
  currentSentenceIndex: z.number().int().min(0),
  currentTimeSeconds: z.number().min(0)
});
