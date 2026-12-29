// One whole chapter, such as "/chapters/2". This part runs once, when the site is built:
// it collects the chapter's verses, and ChapterReader shows them.

import type { Metadata } from "next";
import { ChapterReader, type ReaderVerse } from "../../../components/ChapterReader.tsx";
import { chapters } from "../../../data/chapters.ts";
import { passages } from "../../../data/passages.ts";
import { plainWords } from "../../../data/plain-words.ts";
import { themes, writtenBoxes } from "../../../data/themes.ts";
import { versesIn } from "../../../lib/verses.ts";
import type { VerseRecord } from "../../../scripts/verse-record.ts";

type Props = { params: Promise<{ chapter: string }> };

// Tells Next.js to build this page 18 times, once for each chapter.
export function generateStaticParams() {
  return chapters.map((_, i) => ({ chapter: String(i + 1) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter } = await params;
  return {
    title: `Chapter ${chapter}: ${chapters[Number(chapter) - 1].name} | Bhagavad Gita study site`,
    description: chapters[Number(chapter) - 1].line,
  };
}

// Keeps only what the reader needs, so the page stays light.
function forReader(record: VerseRecord): ReaderVerse {
  const box = themes.flatMap(writtenBoxes).find((topic) => topic.lessons.some((l) => l.verse === record.id));
  const lesson = box?.lessons.find((l) => l.verse === record.id);
  return {
    number: record.verse,
    speaker: record.speakerChangesTo ? `${record.speaker}, then ${record.speakerChangesTo}` : record.speaker,
    sanskrit: record.sanskrit.text.split("\n"),
    english: record.translations.find((t) => t.source === "besant-1922")!.text,
    editionNote: record.textDifferences.find((difference) => difference.readerNote)?.readerNote ?? undefined,
    chunks: record.words.status === "done" ? record.words.chunks : undefined,
    plain: plainWords[record.id],
    lesson: box &&
      lesson && {
        ...lesson.meaning,
        honestNote: lesson.honestNote,
        wordNote: lesson.wordNote,
        title: box.title,
        href: `/${box.slug}#${box.lessons.indexOf(lesson) + 1}-situation`,
      },
  };
}

export default async function ChapterPage({ params }: Props) {
  const chapter = Number((await params).chapter);
  return (
    <ChapterReader
      chapter={chapter}
      chapters={chapters}
      passages={passages[chapter] ?? []}
      verses={versesIn(chapter).map(forReader)}
    />
  );
}
