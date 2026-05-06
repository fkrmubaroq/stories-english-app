CREATE TABLE IF NOT EXISTS stories (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  level ENUM('A1', 'A2', 'B1') NOT NULL,
  content TEXT NOT NULL,
  audio_url VARCHAR(512) NOT NULL,
  duration_seconds INT NOT NULL
);

CREATE TABLE IF NOT EXISTS story_sentences (
  id VARCHAR(64) PRIMARY KEY,
  story_id VARCHAR(64) NOT NULL,
  text TEXT NOT NULL,
  start_time_seconds DECIMAL(8,2) NOT NULL,
  end_time_seconds DECIMAL(8,2) NOT NULL,
  CONSTRAINT fk_story_sentences_story
    FOREIGN KEY (story_id) REFERENCES stories(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS story_vocabularies (
  id VARCHAR(64) PRIMARY KEY,
  story_id VARCHAR(64) NOT NULL,
  word VARCHAR(128) NOT NULL,
  meaning VARCHAR(255) NOT NULL,
  example TEXT NOT NULL,
  sentence_index INT NOT NULL,
  CONSTRAINT fk_story_vocab_story
    FOREIGN KEY (story_id) REFERENCES stories(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_progress (
  user_id VARCHAR(128) PRIMARY KEY,
  last_story_id VARCHAR(64) NOT NULL,
  current_sentence_index INT NOT NULL DEFAULT 0,
  current_time_seconds DECIMAL(8,2) NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_progress_story
    FOREIGN KEY (last_story_id) REFERENCES stories(id)
    ON DELETE CASCADE
);
