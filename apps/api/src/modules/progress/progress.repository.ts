import type { RowDataPacket } from "mysql2";
import type { PutUserProgressRequest, UserProgress } from "@stories/shared-types";
import { dbPool } from "../../database/db-pool.js";

interface ProgressRow extends RowDataPacket {
  user_id: string;
  last_story_id: string;
  current_sentence_index: number;
  current_time_seconds: number;
  updated_at: Date | string;
}

const mapProgressRow = (row: ProgressRow): UserProgress => {
  const updatedAtDate = row.updated_at instanceof Date ? row.updated_at : new Date(row.updated_at);

  return {
    userId: row.user_id,
    lastStoryId: row.last_story_id,
    currentSentenceIndex: row.current_sentence_index,
    currentTimeSeconds: Number(row.current_time_seconds),
    updatedAt: updatedAtDate.toISOString()
  };
};

export class ProgressRepository {
  public async findByUserId(userId: string): Promise<UserProgress | null> {
    const [rows] = await dbPool.query<ProgressRow[]>(
      `SELECT user_id, last_story_id, current_sentence_index, current_time_seconds, updated_at
       FROM user_progress
       WHERE user_id = ?
       LIMIT 1`,
      [userId]
    );

    if (rows.length === 0) {
      return null;
    }

    return mapProgressRow(rows[0]);
  }

  public async upsertByUserId(userId: string, payload: PutUserProgressRequest): Promise<UserProgress> {
    await dbPool.query(
      `INSERT INTO user_progress (user_id, last_story_id, current_sentence_index, current_time_seconds)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         last_story_id = VALUES(last_story_id),
         current_sentence_index = VALUES(current_sentence_index),
         current_time_seconds = VALUES(current_time_seconds),
         updated_at = CURRENT_TIMESTAMP`,
      [userId, payload.lastStoryId, payload.currentSentenceIndex, payload.currentTimeSeconds]
    );

    const progress = await this.findByUserId(userId);
    if (!progress) {
      throw new Error("Failed to read updated progress");
    }

    return progress;
  }
}
