// Everything extra about a verse. It stays closed until the reader asks for it.

import type { Lesson } from "../data/topics/topic.ts";
import type { LessonVerse } from "./Lessons.tsx";
import { WordByWord } from "./WordByWord.tsx";

export function GoDeeper({ lesson, verse }: { lesson: Lesson; verse: LessonVerse }) {
  return (
    <details className="deeper">
      <summary>Go deeper</summary>

      <h2>Annie Besant’s translation</h2>
      <blockquote>{verse.besant.text}</blockquote>
      {lesson.translationNote && <p className="small">{lesson.translationNote}</p>}

      <h2>Say it aloud</h2>
      <p className="iast" lang="sa-Latn">
        {verse.iast}
      </p>

      <h2>Word by word</h2>
      <WordByWord chunks={verse.chunks} note={lesson.wordNote} />

      <p className="small sources">
        Translation: <a href={verse.besant.link}>Besant, 1922</a>. Word meanings:{" "}
        <a href={verse.words.link}>Besant and Das, 1905</a>, page {verse.words.page}.
      </p>
    </details>
  );
}
