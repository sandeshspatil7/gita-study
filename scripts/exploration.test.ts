// Checks the reader's trail, and the ways into the Gita that it's built on.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { concepts, links, questions } from "../data/explore.ts";
import { CHAPTER_VERSES, discovered, newlyDiscovered, readPerChapter } from "../lib/exploration.ts";

const records: { id: string; chapter: number }[] = JSON.parse(readFileSync("data/verses.json", "utf8"));
const ids = new Set(records.map((r) => r.id));

test("the verse counts match the verse data", () => {
  assert.deepEqual(
    CHAPTER_VERSES.map((_, i) => records.filter((r) => r.chapter === i + 1).length),
    CHAPTER_VERSES,
  );
});

test("every verse in a question or an idea exists", () => {
  for (const path of [...questions, ...concepts]) {
    for (const verse of path.verses) assert.ok(ids.has(verse), `${path.slug} names ${verse}`);
  }
});

test("ideas only point to ideas that exist, and the links go both ways", () => {
  const slugs = new Set(concepts.map((c) => c.slug));
  for (const concept of concepts) {
    for (const other of concept.related) {
      assert.ok(slugs.has(other), `${concept.slug} points to ${other}`);
      assert.ok(concepts.find((c) => c.slug === other)!.related.includes(concept.slug), `${other} points back to ${concept.slug}`);
    }
  }
  for (const question of questions) for (const c of question.concepts) assert.ok(slugs.has(c));
  assert.ok(links.length > 0);
});

test("no two paths share an address", () => {
  const slugs = [...questions, ...concepts].map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("verses are counted by chapter, each verse once", () => {
  assert.deepEqual(readPerChapter(["1.1", "2.47", "2.48", "2.47"], 3), [1, 2, 0]);
});

test("reading 2.47 discovers karma and attachment", () => {
  const found = discovered(["2.47"]).map((e) => e.concept.slug).sort();
  assert.deepEqual(found, ["attachment-and-expectations", "karma-and-action"]);
  assert.equal(newlyDiscovered(["2.47"], "2.47").length, 2);
  assert.equal(newlyDiscovered(["2.47", "2.48"], "2.48").length, 0);
});
