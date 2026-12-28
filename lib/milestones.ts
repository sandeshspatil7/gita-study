// The small marks a reader earns along the way: a first verse, a whole topic, a week of days.
// They only count what was done. None of them is lost, and none says what was missed.
// The lists come in as plain data, so this file works the same on the page and in the tests.

// Verses in each chapter, chapter 1 first. The tests check this against the verse data, so it can't drift.
export const CHAPTER_VERSES = [47, 72, 43, 42, 29, 47, 30, 28, 34, 42, 55, 20, 35, 27, 20, 24, 28, 78];

export type Saved = { lit: string[]; days: string[]; seen: string[] };

export type Milestone = {
  id: string;
  mark: string; // which drawing from Emblem.tsx
  title: string;
  line: string; // what it was for, in a few words
  have: number;
  need: number;
};

// How many days in a row, counting back from today. Yesterday counts too, so a streak isn't gone before today is over.
export function daysInARow(days: string[], today: Date = new Date()): number {
  const set = new Set(days);
  const day = new Date(today);
  if (!set.has(day.toLocaleDateString("en-CA"))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (set.has(day.toLocaleDateString("en-CA"))) {
    count += 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

// How many verses of each chapter have been read, chapter 1 first.
export function readPerChapter(seen: string[], chapters: number): number[] {
  const read = Array.from({ length: chapters }, () => 0);
  for (const id of seen) {
    const chapter = Number(id.split(".")[0]);
    if (chapter >= 1 && chapter <= chapters) read[chapter - 1] += 1;
  }
  return read;
}

// lessons: how many lessons each written topic has, by its slug. counts: verses in each chapter.
export function milestones(saved: Saved, lessons: Record<string, number>, counts: number[]): Milestone[] {
  const read = readPerChapter(saved.seen, counts.length);
  const fullestChapter = Math.max(0, ...read.map((n, i) => n / counts[i]));
  const fullestTopic = Math.max(
    0,
    ...Object.entries(lessons).map(([slug, total]) => saved.lit.filter((l) => l.startsWith(`${slug}/`)).length / total),
  );
  const fullestTopicSize = Math.max(...Object.values(lessons), 1);
  const biggestChapter = counts[read.findIndex((n, i) => n / counts[i] === fullestChapter)] ?? counts[0];

  return [
    { id: "first-verse", mark: "start", title: "First verse", line: "Read one verse", have: saved.seen.length, need: 1 },
    { id: "first-lesson", mark: "work-and-purpose", title: "First lesson", line: "Finish a lesson", have: saved.lit.length, need: 1 },
    { id: "three-days", mark: "chapter-6", title: "Three days", line: "Come back on three days", have: saved.days.length, need: 3 },
    { id: "ten-verses", mark: "chapter-7", title: "Ten verses", line: "Read ten verses", have: saved.seen.length, need: 10 },
    {
      id: "whole-topic",
      mark: "chapter-5",
      title: "A whole topic",
      line: "Finish every lesson in one topic",
      have: Math.round(fullestTopic * fullestTopicSize),
      need: fullestTopicSize,
    },
    {
      id: "whole-chapter",
      mark: "book",
      title: "A whole chapter",
      line: "Read every verse of one chapter",
      have: Math.round(fullestChapter * biggestChapter),
      need: biggestChapter,
    },
    { id: "seven-days", mark: "day", title: "Seven days", line: "Come back on seven days", have: saved.days.length, need: 7 },
    { id: "hundred-verses", mark: "chapter-11", title: "A hundred verses", line: "Read 100 verses", have: saved.seen.length, need: 100 },
  ].map((m) => ({ ...m, have: Math.min(m.have, m.need) }));
}

export const earned = (m: Milestone) => m.have >= m.need;

// The milestones that finishing this lesson just earned, for the moment at the end of a lesson.
export function newlyEarned(saved: Saved, lessons: Record<string, number>, lesson: string, verse: string): Milestone[] {
  const before = {
    lit: saved.lit.filter((l) => l !== lesson),
    seen: saved.seen.filter((v) => v !== verse),
    days: saved.days,
  };
  const had = new Set(milestones(before, lessons, CHAPTER_VERSES).filter(earned).map((m) => m.id));
  return milestones(saved, lessons, CHAPTER_VERSES).filter((m) => earned(m) && !had.has(m.id));
}
