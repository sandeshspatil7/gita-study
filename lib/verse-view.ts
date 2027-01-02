// Turns one verse record into what a reader sees, in layers: the Sanskrit, how to say it, Besant's English,
// where it comes in the conversation, our own plain explanation, and ideas to explore next.
// Runs only while the site is built, so the page carries just what it shows.

import { chapters } from "../data/chapters.ts";
import { conceptsOf } from "../data/explore.ts";
import { passages } from "../data/passages.ts";
import { plainWords } from "../data/plain-words.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import type { Lesson } from "../data/topics/topic.ts";
import type { Chunk, VerseRecord } from "../scripts/verse-record.ts";
import { verses } from "./verses.ts";

export type VerseView = {
  id: string;
  chapter: number;
  number: number;
  speaker: string;
  sanskrit: string[];
  iast: string[];
  english: string;
  editionNote?: string;
  chunks?: Chunk[];
  // Our own explanation. Missing for most verses so far, and the page says so rather than inventing one.
  ours?: { lead?: string; text: string; note?: string };
  lesson?: { title: string; href: string; wordNote?: Lesson["wordNote"] };
  context: { chapter: string; chapterName: string; section?: { title: string; line: string } };
  concepts: { slug: string; title: string }[];
  related: string[]; // other verses on the same ideas
};

const boxes = themes.flatMap(writtenBoxes);
const byId = new Map(verses.map((record) => [record.id, record]));

export function view(record: VerseRecord): VerseView {
  const box = boxes.find((topic) => topic.lessons.some((l) => l.verse === record.id));
  const lesson = box?.lessons.find((l) => l.verse === record.id);
  const plain = plainWords[record.id];
  const section = (passages[record.chapter] ?? []).find((p) => record.verse >= p.from && record.verse <= p.to);
  const ideas = conceptsOf(record.id);

  return {
    id: record.id,
    chapter: record.chapter,
    number: record.verse,
    speaker: record.speakerChangesTo ? `${record.speaker}, then ${record.speakerChangesTo}` : record.speaker,
    sanskrit: record.sanskrit.text.split("\n"),
    iast: record.iast.text.split("\n"),
    english: record.translations.find((t) => t.source === "besant-1922")!.text,
    editionNote: record.textDifferences.find((difference) => difference.readerNote)?.readerNote ?? undefined,
    chunks: record.words.status === "done" ? record.words.chunks : undefined,
    ours: lesson
      ? { lead: lesson.meaning.lead, text: lesson.meaning.rest, note: lesson.honestNote }
      : plain
        ? { text: plain.text, note: plain.note }
        : undefined,
    lesson:
      box && lesson
        ? { title: box.title, href: `/${box.slug}#${box.lessons.indexOf(lesson) + 1}-situation`, wordNote: lesson.wordNote }
        : undefined,
    context: {
      chapter: `Chapter ${record.chapter}, ${chapters[record.chapter - 1].name}. ${chapters[record.chapter - 1].line}`,
      chapterName: `Chapter ${record.chapter}, ${chapters[record.chapter - 1].name}`,
      section: section && { title: section.title, line: section.line },
    },
    concepts: ideas.map((c) => ({ slug: c.slug, title: c.title })),
    related: [...new Set(ideas.flatMap((c) => c.verses))].filter((id) => id !== record.id).slice(0, 4),
  };
}

export const viewOf = (id: string) => view(byId.get(id)!);
