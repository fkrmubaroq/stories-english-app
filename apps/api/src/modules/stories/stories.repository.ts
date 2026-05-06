import type { RowDataPacket } from "mysql2";
import type { Sentence, Story, StorySummary, Vocabulary } from "@stories/shared-types";
import { dbPool } from "../../database/db-pool.js";
import { getPreviewFromContent, splitSentencesFromContent } from "@stories/shared-utils";

interface StoryRow extends RowDataPacket {
  id: string;
  title: string;
  level: "A1" | "A2" | "B1";
  content: string;
  audio_url: string;
  duration_seconds: number;
}

interface VocabularyRow extends RowDataPacket {
  id: string;
  story_id: string;
  word: string;
  meaning: string;
  example: string;
  sentence_index: number;
}

const mapStoryRow = (row: StoryRow): Story => {
  return {
    id: row.id,
    title: row.title,
    level: row.level,
    content: row.content,
    audioUrl: row.audio_url,
    durationSeconds: row.duration_seconds
  };
};

export class StoriesRepository {
  public async findAllStories(): Promise<StorySummary[]> {
    const [rows] = await dbPool.query<StoryRow[]>(
      `SELECT id, title, level, content, audio_url, duration_seconds
       FROM stories
       ORDER BY FIELD(level, 'A1', 'A2', 'B1'), title ASC`
    );

    return rows.map((row) => {
      const story = mapStoryRow(row);
      return {
        id: story.id,
        title: story.title,
        level: story.level,
        preview: getPreviewFromContent(story.content),
        durationSeconds: story.durationSeconds
      };
    });
  }

  public async findStoryById(storyId: string): Promise<Story | null> {
    const [rows] = await dbPool.query<StoryRow[]>(
      `SELECT id, title, level, content, audio_url, duration_seconds
       FROM stories
       WHERE id = ?
       LIMIT 1`,
      [storyId]
    );

    if (rows.length === 0) {
      return null;
    }

    return mapStoryRow(rows[0]);
  }

  public async findSentencesByStoryId(storyId: string, storyContent: string): Promise<Sentence[]> {
    const [rows] = await dbPool.query<RowDataPacket[]>(
      `SELECT id, story_id, text, start_time_seconds, end_time_seconds
       FROM story_sentences
       WHERE story_id = ?
       ORDER BY start_time_seconds ASC`,
      [storyId]
    );

    if (rows.length === 0) {
      return splitSentencesFromContent(storyId, storyContent);
    }

    return rows.map((row) => ({
      id: String(row.id),
      storyId: String(row.story_id),
      text: String(row.text),
      startTimeSeconds: Number(row.start_time_seconds),
      endTimeSeconds: Number(row.end_time_seconds)
    }));
  }

  public async findVocabulariesByStoryId(storyId: string): Promise<Vocabulary[]> {
    const [rows] = await dbPool.query<VocabularyRow[]>(
      `SELECT id, story_id, word, meaning, example, sentence_index
       FROM story_vocabularies
       WHERE story_id = ?
       ORDER BY sentence_index ASC, word ASC`,
      [storyId]
    );

    return rows.map((row) => ({
      id: row.id,
      storyId: row.story_id,
      word: row.word,
      meaning: row.meaning,
      example: row.example,
      sentenceIndex: row.sentence_index
    }));
  }
}
