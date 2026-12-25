// Checks that every lesson points to a verse we really have, with everything its page needs.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fearOfFailure } from "../data/topics/fear-of-failure.ts";
import type { VerseRecord } from "./verse-record.ts";

const records: VerseRecord[] = JSON.parse(readFileSync("data/verses.json", "utf8"));

for (const lesson of fearOfFailure.lessons) {
  test(`lesson ${lesson.verse} has a verse, a translation, word meanings and three picks`, () => {
    const record = records.find((r) => r.id === lesson.verse);
    assert.ok(record, "the verse is missing from verses.json");
    assert.ok(record.translations.some((t) => t.source === "besant-1922"));
    assert.ok(record.words.status === "done");
    assert.equal(lesson.picks.length, 3);

    // A word note that matches no word would silently never show.
    if (lesson.wordNote) {
      const spellings = record.words.chunks.flatMap((chunk) => chunk.words.map((word) => word.iast));
      assert.ok(spellings.includes(lesson.wordNote.iast));
    }
  });
}
