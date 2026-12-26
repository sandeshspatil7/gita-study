// Checks the lists that the theme and chapter pages are built from.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chapterLines } from "../data/chapters.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import { arjunaSays, krishnaSays } from "../components/home/content.ts";
import type { VerseRecord } from "./verse-record.ts";

const records: VerseRecord[] = JSON.parse(readFileSync("data/verses.json", "utf8"));

test("there are five themes and 28 topics, and no name is used twice", () => {
  const topics = themes.flatMap((theme) => theme.topics.map((topic) => topic.title));
  assert.equal(themes.length, 5);
  assert.equal(topics.length, 28);
  assert.equal(new Set(topics).size, 28);
});

test("at least one box is ready, and each has its own address", () => {
  const slugs = themes.flatMap(writtenBoxes).map((box) => box.slug);
  assert.ok(slugs.length > 0);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every chapter has a line, and its verses count up from 1 without a gap", () => {
  assert.equal(chapterLines.length, 18);
  chapterLines.forEach((_, i) => {
    const numbers = records.filter((r) => r.chapter === i + 1).map((r) => r.verse);
    assert.deepEqual(numbers, numbers.map((_, n) => n + 1));
  });
});

test("every verse has Besant's English, which its page shows", () => {
  for (const record of records) {
    assert.ok(record.translations.some((t) => t.source === "besant-1922" && t.text), record.id);
  }
});

test("Krishna and Arjuna only say what the verse says, letter for letter", () => {
  for (const { quote, speaker } of [
    { quote: arjunaSays, speaker: "Arjuna" },
    { quote: krishnaSays, speaker: "Krishna" },
  ]) {
    const record = records.find((r) => r.id === quote.verse)!;
    const besant = record.translations.find((t) => t.source === "besant-1922")!;
    assert.equal(record.speaker, speaker);
    assert.ok(besant.text.includes(quote.words), quote.verse);
  }
});
