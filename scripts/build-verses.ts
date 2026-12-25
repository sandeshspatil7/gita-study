// Builds data/verses.json from the raw sources and the list of fixes.
// Run it with: npm run data:build

import { readFileSync, writeFileSync } from "node:fs";
import { checkRecords, sameSanskrit } from "./check-verses.ts";
import { toIast } from "./iast.ts";
import { readBesantChapter, type RawPage } from "./read-besant.ts";
import type { Speaker, VerseRecord } from "./verse-record.ts";

type RawVerse = { chapter: number; verse: number; text: string };
type Fix = { verse: string; source: string; from: string; to: string; reason: string };
type Difference = { verse: string; ours: string; theirs: string; source: string; note: string };

const chaptersToBuild = Array.from({ length: 10 }, (_, i) => i + 1);

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8"));

// 1. Collect: open the saved copies. This script never changes them.
const rawVerses: RawVerse[] = readJson("data/raw/gita-gita.json");
const rawPages: RawPage[] = readJson("data/raw/besant-1922.json");
const fixes: Fix[] = readJson("data/fixes.json");
const differences: Difference[] = readJson("data/differences.json");

// 2. Clean.
const usedFixes = new Set<Fix>();

function applyFixes(verse: string, source: string, text: string): string {
  for (const fix of fixes.filter((f) => f.verse === verse && f.source === source)) {
    // A fix must match exactly one place, so it can't silently do nothing.
    if (text.split(fix.from).length !== 2) throw new Error(`Fix for ${verse} doesn't match once: ${fix.from}`);
    text = text.replace(fix.from, fix.to);
    usedFixes.add(fix);
  }
  return text;
}

function cleanSanskrit(text: string): string {
  return text
    .replace(/।।\s*\d+\.\d+\s*।+/, "॥") // the verse number at the end
    .replace(/^(\S+ उवाच|श्री भगवानुवाच)(?=\S)/, "$1\n") // "Arjuna said" glued to the verse
    .replace(/।(?=[^।\n])/g, "।\n") // the second line glued to the first
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "")
    .join("\n");
}

const speakerNames: [RegExp, Speaker][] = [
  [/^श्री भगवानुवाच$/, "Krishna"],
  [/^अर्जुन उवाच$/, "Arjuna"],
  [/^(सञ्जय|संजय) उवाच$/, "Sanjaya"],
  [/^धृतराष्ट्र उवाच$/, "Dhritarashtra"],
];

// Finds lines like "Arjuna said", and whether one opens the verse.
function findSpeakers(sanskrit: string): { names: Speaker[]; atStart: boolean } {
  const perLine = sanskrit.split("\n").map((line) => speakerNames.find(([pattern]) => pattern.test(line))?.[1]);
  return { names: perLine.filter((name) => name !== undefined), atStart: perLine[0] !== undefined };
}

// In 700-verse editions Arjuna's question has no number, so chapter 13 runs one behind.
function numberIn700Editions(chapter: number, verse: number): string | null {
  if (chapter !== 13) return null;
  return verse === 1 ? "unnumbered" : `13.${verse - 1}`;
}

// 3. Combine: one record per verse.
const records: VerseRecord[] = [];
const problems: string[] = [];

for (const chapter of chaptersToBuild) {
  const besant = readBesantChapter(rawPages.filter((page) => page.chapter === chapter));
  let speaker: Speaker | null = null;

  for (const raw of rawVerses.filter((v) => v.chapter === chapter)) {
    const id = `${chapter}.${raw.verse}`;
    const theirs = besant[raw.verse - 1];
    if (!theirs) throw new Error(`${id} is missing from Besant`);

    const sanskrit = cleanSanskrit(applyFixes(id, "gita-gita", raw.text));
    const besantSanskrit = applyFixes(id, "besant-1922", theirs.sanskrit);

    const { names, atStart } = findSpeakers(sanskrit);
    // Whoever spoke last keeps speaking until someone else is named.
    const opens: Speaker | null = atStart ? names[0] : speaker;
    if (!opens) throw new Error(`${id}: no speaker found`);
    speaker = names.at(-1) ?? opens;

    // Compare our Sanskrit with Besant's. Any mismatch must be on the known list.
    const known = differences.filter((d) => d.verse === id);
    if (!sameSanskrit(sanskrit, besantSanskrit, known)) {
      problems.push(`${id}: unexplained difference\nours:   ${sanskrit}\nBesant: ${besantSanskrit}`);
    }

    records.push({
      id,
      chapter,
      verse: raw.verse,
      alsoNumbered: numberIn700Editions(chapter, raw.verse),
      speaker: opens,
      speakerChangesTo: speaker === opens ? null : speaker,
      speakerBasis: atStart ? "named in the verse" : "carried on",
      sanskrit: { source: "gita-gita", text: sanskrit },
      iast: { source: "iast-rule", text: toIast(sanskrit) },
      textDifferences: known.map(({ ours, theirs, source, note }) => ({ ours, theirs, source, note })),
      translations: [{ source: "besant-1922", covers: [id], text: theirs.english }],
      words: { status: "not started" },
      interpretations: {
        plain: { status: "not started" },
        advaita: { status: "not started" },
        vishishtadvaita: { status: "not started" },
        dvaita: { status: "not started" },
      },
      audio: { status: "not started" },
    });
  }
}

// 4. Check: only save the file if nothing is wrong.
problems.push(...checkRecords(records, chaptersToBuild, readJson("data/sources.json")));
for (const fix of fixes) {
  if (!usedFixes.has(fix)) problems.push(`Fix for ${fix.verse} was never used`);
}
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

writeFileSync("data/verses.json", JSON.stringify(records, null, 2) + "\n");
console.log(`Saved ${records.length} verses. ${fixes.length} fixes applied, ${differences.length} known differences.`);
