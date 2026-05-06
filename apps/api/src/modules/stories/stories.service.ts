import type { GetStoriesResponse, StoryDetail } from "@stories/shared-types";
import { groupStoriesByLevel } from "@stories/shared-utils";
import { HttpError } from "../../middleware/error-handler.js";
import { StoriesRepository } from "./stories.repository.js";

export class StoriesService {
  constructor(private readonly storiesRepository: StoriesRepository) {}

  public async getStories(): Promise<GetStoriesResponse> {
    const stories = await this.storiesRepository.findAllStories();
    return {
      storiesByLevel: groupStoriesByLevel(stories)
    };
  }

  public async getStoryDetail(storyId: string): Promise<StoryDetail> {
    const story = await this.storiesRepository.findStoryById(storyId);

    if (!story) {
      throw new HttpError(404, "Story not found");
    }

    const [sentences, vocabularies] = await Promise.all([
      this.storiesRepository.findSentencesByStoryId(story.id, story.content),
      this.storiesRepository.findVocabulariesByStoryId(story.id)
    ]);

    return {
      ...story,
      sentences,
      vocabularies
    };
  }
}
