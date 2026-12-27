// Checks the lists that the theme and chapter pages are built from.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chapters } from "../data/chapters.ts";
import { passages } from "../data/passages.ts";
import { plainWords } from "../data/plain-words.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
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

test("every chapter has a name from one of its own verses, and its verses count up from 1 without a gap", () => {
  assert.equal(chapters.length, 18);
  chapters.forEach(({ nameFrom }, i) => {
    assert.ok(records.some((r) => r.id === nameFrom && r.chapter === i + 1), nameFrom);
    const numbers = records.filter((r) => r.chapter === i + 1).map((r) => r.verse);
    assert.deepEqual(numbers, numbers.map((_, n) => n + 1));
  });
});

test("every verse has Besant's English, which its page shows", () => {
  for (const record of records) {
    assert.ok(record.translations.some((t) => t.source === "besant-1922" && t.text), record.id);
  }
});

test("a chapter's passages cover every verse once, in order", () => {
  for (const [chapter, parts] of Object.entries(passages)) {
    const count = records.filter((r) => r.chapter === Number(chapter)).length;
    assert.equal(parts[0].from, 1);
    assert.equal(parts.at(-1)!.to, count);
    parts.slice(1).forEach((part, i) => assert.equal(part.from, parts[i].to + 1, part.title));
  }
});

test("our plain words belong to real verses, and never to one that a lesson already explains", () => {
  const inLessons = themes.flatMap(writtenBoxes).flatMap((box) => box.lessons.map((lesson) => lesson.verse));
  for (const id of Object.keys(plainWords)) {
    assert.ok(records.some((r) => r.id === id), id);
    assert.ok(!inLessons.includes(id), id);
  }
});
