"use client";

// Everything extra about a verse. It stays closed until the reader asks for it.

import { useState } from "react";
import type { Lesson } from "../data/topics/topic.ts";
import type { Word } from "../scripts/verse-record.ts";
import type { LessonVerse } from "./Lessons.tsx";

export function GoDeeper({ lesson, verse }: { lesson: Lesson; verse: LessonVerse }) {
  const [open, setOpen] = useState<number | null>(null); // which part of the verse was tapped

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
      <p className="small">Tap a word for its meaning.</p>
      <div className="chunks" lang="sa">
        {verse.chunks.map((chunk, i) => (
          <button key={i} type="button" aria-pressed={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {chunk.text}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {open !== null && (
          <dl className="words">
            {verse.chunks[open].words.map((word, i) => (
              <WordMeaning key={i} word={word} note={lesson.wordNote} />
            ))}
          </dl>
        )}
      </div>

      <p className="small sources">
        Translation: <a href={verse.besant.link}>Besant, 1922</a>. Word meanings:{" "}
        <a href={verse.words.link}>Besant and Das, 1905</a>, page {verse.words.page}.
      </p>
    </details>
  );
}

// ourPlainLine is optional: some words have our own simpler wording beside the book's.
function WordMeaning({ word, note }: { word: Word & { ourPlainLine?: string }; note: Lesson["wordNote"] }) {
  return (
    <div>
      <dt>
        <span lang="sa">{word.sanskrit}</span> <i lang="sa-Latn">{word.iast}</i>
      </dt>
      <dd>{word.meaning}</dd>
      {word.ourPlainLine && <dd className="small">In our words: {word.ourPlainLine}</dd>}
      {note?.iast === word.iast && <dd className="small">{note.note}</dd>}
    </div>
  );
}
