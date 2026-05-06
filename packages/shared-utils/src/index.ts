import { STORY_LEVELS, type Sentence, type StoriesByLevel, type StorySummary } from "@stories/shared-types";

const SENTENCE_SPLIT_REGEX = /(?<=[.!?])\s+/g;

export const splitSentencesFromContent = (storyId: string, content: string): Sentence[] => {
  const rawSentences = content
    .split(SENTENCE_SPLIT_REGEX)
    .map((text) => text.trim())
    .filter(Boolean);

  return rawSentences.map((text, index) => {
    const startTimeSeconds = index * 3;
    const endTimeSeconds = (index + 1) * 3;

    return {
      id: `${storyId}-sentence-${index + 1}`,
      storyId,
      text,
      startTimeSeconds,
      endTimeSeconds
    };
  });
};

export const getPreviewFromContent = (content: string, sentenceCount = 2): string => {
  return content
    .split(SENTENCE_SPLIT_REGEX)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, sentenceCount)
    .join(" ");
};

export const groupStoriesByLevel = (stories: StorySummary[]): StoriesByLevel => {
  const grouped: StoriesByLevel = {
    A1: [],
    A2: [],
    B1: []
  };

  for (const level of STORY_LEVELS) {
    grouped[level] = stories.filter((story) => story.level === level);
  }

  return grouped;
};

export const getActiveSentenceIndex = (sentences: Sentence[], currentTimeSeconds: number): number => {
  return sentences.findIndex(
    (sentence) =>
      currentTimeSeconds >= sentence.startTimeSeconds && currentTimeSeconds < sentence.endTimeSeconds
  );
};
