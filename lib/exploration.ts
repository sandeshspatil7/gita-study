// The reader's trail: which chapters they've visited, which verses they've read, which ideas they've come across.
// It counts what was explored, never how well anyone understood it, and never what was missed or how often they came.

import { type Concept, concepts } from "../data/explore.ts";

// Verses in each chapter, chapter 1 first. The tests check this against the verse data, so it can't drift.
export const CHAPTER_VERSES = [47, 72, 43, 42, 29, 47, 30, 28, 34, 42, 55, 20, 35, 27, 20, 24, 28, 78];

// How many verses of each chapter have been read, chapter 1 first.
export function readPerChapter(seen: string[], chapters = CHAPTER_VERSES.length): number[] {
  const read = Array.from({ length: chapters }, () => 0);
  for (const id of new Set(seen)) {
    const chapter = Number(id.split(".")[0]);
    if (chapter >= 1 && chapter <= chapters) read[chapter - 1] += 1;
  }
  return read;
}

// An idea is discovered once the reader has read any of its verses.
export function discovered(seen: string[]): { concept: Concept; explored: number }[] {
  const set = new Set(seen);
  return concepts
    .map((concept) => ({ concept, explored: concept.verses.filter((v) => set.has(v)).length }))
    .filter((entry) => entry.explored > 0);
}

// The ideas a verse just opened up that weren't part of the trail before it.
export function newlyDiscovered(seen: string[], verse: string): Concept[] {
  const before = new Set(discovered(seen.filter((id) => id !== verse)).map((e) => e.concept.slug));
  return discovered(seen)
    .map((e) => e.concept)
    .filter((concept) => concept.verses.includes(verse) && !before.has(concept.slug));
}
