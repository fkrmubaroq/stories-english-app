INSERT INTO stories (id, title, level, content, audio_url, duration_seconds) VALUES
('a1-morning-routine', 'My Morning Routine', 'A1', 'I wake up at six o clock every day. I brush my teeth and wash my face. Then I make a cup of tea. I read a short book before work.', '/audio/a1-morning-routine.mp3', 24),
('a2-park-visit', 'A Day at the Park', 'A2', 'Last Sunday I went to the city park with my cousin. The weather was sunny and warm. We rented two bicycles and rode around the lake. After that, we bought sandwiches and talked for an hour.', '/audio/a2-park-visit.mp3', 30),
('b1-new-job', 'First Week at a New Job', 'B1', 'Starting a new job can feel exciting and stressful at the same time. During my first week, I met teammates from different departments and learned how our projects are planned. I asked many questions and took notes so I could adapt quickly. By Friday, I felt more confident and ready for bigger tasks.', '/audio/b1-new-job.mp3', 36)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  level = VALUES(level),
  content = VALUES(content),
  audio_url = VALUES(audio_url),
  duration_seconds = VALUES(duration_seconds);

INSERT INTO story_sentences (id, story_id, text, start_time_seconds, end_time_seconds) VALUES
('a1-s1', 'a1-morning-routine', 'I wake up at six o clock every day.', 0, 6),
('a1-s2', 'a1-morning-routine', 'I brush my teeth and wash my face.', 6, 12),
('a1-s3', 'a1-morning-routine', 'Then I make a cup of tea.', 12, 18),
('a1-s4', 'a1-morning-routine', 'I read a short book before work.', 18, 24),
('a2-s1', 'a2-park-visit', 'Last Sunday I went to the city park with my cousin.', 0, 7),
('a2-s2', 'a2-park-visit', 'The weather was sunny and warm.', 7, 14),
('a2-s3', 'a2-park-visit', 'We rented two bicycles and rode around the lake.', 14, 22),
('a2-s4', 'a2-park-visit', 'After that, we bought sandwiches and talked for an hour.', 22, 30),
('b1-s1', 'b1-new-job', 'Starting a new job can feel exciting and stressful at the same time.', 0, 9),
('b1-s2', 'b1-new-job', 'During my first week, I met teammates from different departments and learned how our projects are planned.', 9, 18),
('b1-s3', 'b1-new-job', 'I asked many questions and took notes so I could adapt quickly.', 18, 27),
('b1-s4', 'b1-new-job', 'By Friday, I felt more confident and ready for bigger tasks.', 27, 36)
ON DUPLICATE KEY UPDATE
  text = VALUES(text),
  start_time_seconds = VALUES(start_time_seconds),
  end_time_seconds = VALUES(end_time_seconds);

INSERT INTO story_vocabularies (id, story_id, word, meaning, example, sentence_index) VALUES
('a1-v1', 'a1-morning-routine', 'routine', 'rutinitas', 'I follow the same routine every morning.', 0),
('a1-v2', 'a1-morning-routine', 'brush', 'menyikat', 'I brush my teeth before breakfast.', 1),
('a2-v1', 'a2-park-visit', 'rented', 'menyewa', 'We rented bikes near the entrance.', 2),
('a2-v2', 'a2-park-visit', 'sandwiches', 'roti isi', 'They shared sandwiches after cycling.', 3),
('b1-v1', 'b1-new-job', 'departments', 'departemen', 'The company has several departments.', 1),
('b1-v2', 'b1-new-job', 'adapt', 'beradaptasi', 'She can adapt quickly to changes.', 2)
ON DUPLICATE KEY UPDATE
  word = VALUES(word),
  meaning = VALUES(meaning),
  example = VALUES(example),
  sentence_index = VALUES(sentence_index);
