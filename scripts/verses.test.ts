// Tests for the data. Run them with: npm test

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { checkRecords, sameSanskrit } from "./check-verses.ts";
import { toIast } from "./iast.ts";
import type { VerseRecord } from "./verse-record.ts";

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const sources = readJson("data/sources.json");
const records: VerseRecord[] = readJson("data/verses.json");
const chapters = [...new Set(records.map((record) => record.chapter))];

// Changes one record in a copy, so we can see whether the checks catch it.
function withChange(change: (record: VerseRecord) => void): VerseRecord[] {
  const copy = structuredClone(records);
  change(copy[10]);
  return copy;
}

test("the saved verses pass every check", () => {
  assert.deepEqual(checkRecords(records, chapters, sources), []);
});

test("the script's output matches the sample verses", () => {
  for (const sample of readJson("data/checks/answer-key.json")) {
    const record = records.find((r) => r.id === sample.id);
    assert.ok(record, `${sample.id} is missing`);
    assert.equal(record.speaker, sample.speaker);
    assert.equal(record.sanskrit.text, sample.sanskrit);
    assert.equal(record.iast.text, sample.iast);
    assert.equal(record.translations[0].text, sample.besant);
  }
});

test("a verse can change speaker partway", () => {
  const record = records.find((r) => r.id === "1.21");
  assert.equal(record?.speaker, "Sanjaya");
  assert.equal(record?.speakerChangesTo, "Arjuna");
});

test("a missing verse is caught", () => {
  assert.equal(checkRecords(records.slice(1), chapters, sources).length, 1);
});

test("an empty text is caught", () => {
  const broken = withChange((r) => { r.translations[0].text = ""; });
  assert.equal(checkRecords(broken, chapters, sources).length, 1);
});

test("a source that isn't cleared to publish is caught", () => {
  const broken = withChange((r) => { r.translations[0].source = "some-modern-book"; });
  assert.equal(checkRecords(broken, chapters, sources).length, 1);
});

test("a changed Sanskrit letter is caught, a spelling habit is not", () => {
  assert.equal(sameSanskrit("चैत्त्वमिमं", "चेत्त्वमिमं"), false);
  assert.equal(sameSanskrit("संग्रामं", "सङ्ग्रामं"), true);
});

test("IAST stops on a sign in the wrong place", () => {
  assert.equal(toIast("कृष्ण"), "kṛṣṇa");
  assert.throws(() => toIast("निश्िचतं"));
});

test("all 701 verses are there", () => {
  assert.equal(records.length, 701);
});

test("chapter 13 keeps the number from 700-verse editions", () => {
  assert.equal(records.find((r) => r.id === "13.1")?.alsoNumbered, "unnumbered");
  assert.equal(records.find((r) => r.id === "13.2")?.alsoNumbered, "13.1");
  assert.equal(records.find((r) => r.id === "2.47")?.alsoNumbered, null);
});

test("a missing word meaning is caught", () => {
  const copy = structuredClone(records);
  const words = copy.find((r) => r.id === "2.47")!.words;
  assert.ok(words.status === "done");
  words.chunks.pop();
  assert.equal(checkRecords(copy, chapters, sources).length, 1);
});

test("only differences in meaning have a note for the reader", () => {
  const withNote = records.filter((r) => r.textDifferences.some((d) => d.readerNote !== null));
  assert.deepEqual(withNote.map((r) => r.id), ["1.44", "2.9", "18.68"]);
});
