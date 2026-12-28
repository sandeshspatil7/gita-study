// Checks the marks a reader earns, and the count of days in a row.

import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { CHAPTER_VERSES, daysInARow, earned, milestones, newlyEarned, readPerChapter } from "../lib/milestones.ts";

const counts = [47, 72, 43];
const lessons = { "fear-of-failure": 5 };

test("a first-time reader has earned nothing yet", () => {
  const all = milestones({ lit: [], days: [], seen: [] }, lessons, counts);
  assert.equal(all.filter(earned).length, 0);
});

test("one lesson earns the first verse and the first lesson", () => {
  const all = milestones({ lit: ["fear-of-failure/1"], days: ["2026-12-28"], seen: ["2.47"] }, lessons, counts);
  assert.deepEqual(
    all.filter(earned).map((m) => m.id),
    ["first-verse", "first-lesson"],
  );
});

test("all five lessons of a topic earn the whole topic", () => {
  const lit = [1, 2, 3, 4, 5].map((n) => `fear-of-failure/${n}`);
  const all = milestones({ lit, days: [], seen: [] }, lessons, counts);
  assert.ok(earned(all.find((m) => m.id === "whole-topic")!));
});

test("every verse of chapter 3 earns the whole chapter", () => {
  const seen = Array.from({ length: 43 }, (_, i) => `3.${i + 1}`);
  const all = milestones({ lit: [], days: [], seen }, lessons, counts);
  const chapter = all.find((m) => m.id === "whole-chapter")!;
  assert.ok(earned(chapter));
  assert.equal(chapter.need, 43);
});

test("days in a row count back from today, and yesterday still counts", () => {
  const today = new Date(2026, 11, 28);
  assert.equal(daysInARow(["2026-12-26", "2026-12-27", "2026-12-28"], today), 3);
  assert.equal(daysInARow(["2026-12-26", "2026-12-27"], today), 2);
  assert.equal(daysInARow(["2026-12-25"], today), 0);
});

test("verses are counted by chapter", () => {
  assert.deepEqual(readPerChapter(["1.1", "2.47", "2.48"], 3), [1, 2, 0]);
});

test("the verse counts match the verse data", () => {
  const records: { chapter: number }[] = JSON.parse(readFileSync("data/verses.json", "utf8"));
  const counts = CHAPTER_VERSES.map((_, i) => records.filter((r) => r.chapter === i + 1).length);
  assert.deepEqual(counts, CHAPTER_VERSES);
});

test("the first lesson's end shows what it just earned", () => {
  const saved = { lit: ["fear-of-failure/1"], days: ["2026-12-28"], seen: ["2.47"] };
  assert.deepEqual(
    newlyEarned(saved, lessons, "fear-of-failure/1", "2.47").map((m) => m.id),
    ["first-verse", "first-lesson"],
  );
});
