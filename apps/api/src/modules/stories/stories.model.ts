import type { StoryDetail, StorySummary } from "@stories/shared-types";

export interface StoriesListModel {
  storiesByLevel: Record<"A1" | "A2" | "B1", StorySummary[]>;
}

export interface StoryDetailModel {
  story: StoryDetail;
}
