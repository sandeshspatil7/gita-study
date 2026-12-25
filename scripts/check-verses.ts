// The rules every set of verse records must pass before it is saved.

import type { VerseRecord } from "./verse-record.ts";

type Sources = Record<string, { canPublish: boolean }>;

const versesInChapter: Record<number, number> = {
  1: 47, 2: 72, 3: 43, 4: 42, 5: 29, 6: 47, 7: 30, 8: 28, 9: 34,
  10: 42, 11: 55, 12: 20, 13: 35, 14: 27, 15: 20, 16: 24, 17: 28, 18: 78,
};

// Returns a list of problems. An empty list means the records passed.
export function checkRecords(records: VerseRecord[], chapters: number[], sources: Sources): string[] {
  const problems: string[] = [];

  // Every verse is there, once, in order.
  const expected = chapters.flatMap((chapter) =>
    Array.from({ length: versesInChapter[chapter] }, (_, i) => `${chapter}.${i + 1}`),
  );
  const found = records.map((record) => record.id);
  if (found.join() !== expected.join()) {
    problems.push(`Expected ${expected.length} verses in order, found ${found.length}`);
  }

  for (const record of records) {
    // No empty text, and every text may be published.
    for (const { source, text } of [record.sanskrit, record.iast, ...record.translations]) {
      if (text.trim() === "") problems.push(`${record.id}: empty text from ${source}`);
      if (!sources[source]?.canPublish) problems.push(`${record.id}: ${source} is not cleared to publish`);
    }
    if (record.translations.length === 0) problems.push(`${record.id}: no translation`);

    // No leftover verse numbers or codes from the sources.
    if (/[^\u0900-\u097f \n]|[०-९]/.test(record.sanskrit.text)) {
      problems.push(`${record.id}: stray character in the Sanskrit`);
    }
    for (const { text } of record.translations) {
      if (/[a-z]- [a-z]/.test(text)) problems.push(`${record.id}: a word is split in the translation`);
    }

    // The word meanings must cover the whole verse, chunk by chunk.
    if (record.words.status === "done") {
      const { source, chunks } = record.words;
      const verseChunks = record.sanskrit.text
        .split("\n")
        .filter((line) => !/^\S+ (उवाच|भगवानुवाच)$/.test(line)) // "Arjuna said"
        .join(" ")
        .replace(/[।॥]/g, "")
        .split(" ");
      if (chunks.map((chunk) => chunk.text).join(" ") !== verseChunks.join(" ")) {
        problems.push(`${record.id}: the word meanings don't match the verse`);
      }
      if (!sources[source]?.canPublish) problems.push(`${record.id}: ${source} is not cleared to publish`);
      if (chunks.some((chunk) => chunk.words.length === 0 || chunk.words.some((word) => word.meaning === ""))) {
        problems.push(`${record.id}: a word has no meaning`);
      }
    }
  }
  return problems;
}

// Editions spell the same sound in different ways (सं or सङ्, चलं or चलम्). Ignore those,
// along with spaces and punctuation, and compare what is left.
function soundsOnly(text: string): string {
  return text
    .replace(/[^\u0900-\u097f]|[।॥]/g, "")
    .replace(/(?<![ेो])ऽ/g, "") // after े or ो this mark hides a dropped "a", so keep it there
    .replace(/[ङञणनम]्(?=[क-ह])/g, "ं")
    .replace(/म्(?![क-ह])/g, "ं");
}

export function sameSanskrit(
  ours: string,
  theirs: string,
  known: { ours: string; theirs: string }[] = [],
): boolean {
  let expected = ours.replace(/\n/g, " ");
  for (const difference of known) {
    if (!expected.includes(difference.ours)) return false;
    expected = expected.replace(difference.ours, difference.theirs);
  }
  return soundsOnly(expected) === soundsOnly(theirs);
}
