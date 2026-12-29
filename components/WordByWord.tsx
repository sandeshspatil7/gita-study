"use client";

// The verse in its Sanskrit parts. Tapping one shows what each word in it means.

import { useState } from "react";
import type { Lesson } from "../data/topics/topic.ts";
import type { Chunk, Word } from "../scripts/verse-record.ts";

type Props = { chunks: Chunk[]; note?: Lesson["wordNote"] };

export function WordByWord({ chunks, note }: Props) {
  const [open, setOpen] = useState<number | null>(null); // which part of the verse was tapped

  return (
    <>
      <p className="small">Tap a word for its meaning.</p>
      <div className="chunks" lang="sa">
        {chunks.map((chunk, i) => (
          <button key={i} type="button" aria-pressed={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {chunk.text}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {open !== null && (
          <dl className="words">
            {chunks[open].words.map((word, i) => (
              <WordMeaning key={i} word={word} note={note} />
            ))}
          </dl>
        )}
      </div>
    </>
  );
}

// ourPlainLine is optional: some words have our own simpler wording beside the book's.
function WordMeaning({ word, note }: { word: Word; note: Lesson["wordNote"] }) {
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
