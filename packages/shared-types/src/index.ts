export const STORY_LEVELS = ["A1", "A2", "B1"] as const;

export type StoryLevel = (typeof STORY_LEVELS)[number];

export interface Story {
  id: string;
  title: string;
  level: StoryLevel;
  content: string;
  audioUrl: string;
  durationSeconds: number;
}

export interface StorySummary {
  id: string;
  title: string;
  level: StoryLevel;
  preview: string;
  durationSeconds: number;
}

export interface Sentence {
  id: string;
  storyId: string;
  text: string;
  startTimeSeconds: number;
  endTimeSeconds: number;
}

export interface Vocabulary {
  id: string;
  storyId: string;
  word: string;
  meaning: string;
  example: string;
  sentenceIndex: number;
}

export interface StoryDetail extends Story {
  sentences: Sentence[];
  vocabularies: Vocabulary[];
}

export interface UserProgress {
  userId: string;
  lastStoryId: string;
  currentSentenceIndex: number;
  currentTimeSeconds: number;
  updatedAt: string;
}

export type StoriesByLevel = Record<StoryLevel, StorySummary[]>;

export interface GetStoriesResponse {
  storiesByLevel: StoriesByLevel;
}

export interface GetStoryDetailResponse {
  story: StoryDetail;
}

export interface GetUserProgressResponse {
  progress: UserProgress | null;
}

export interface PutUserProgressRequest {
  lastStoryId: string;
  currentSentenceIndex: number;
  currentTimeSeconds: number;
}

export interface PutUserProgressResponse {
  progress: UserProgress;
}
