// One whole chapter, such as "/chapters/2". This part runs once, when the site is built:
// it collects the chapter's verses, and ChapterReader shows them.

import type { Metadata } from "next";
import { ChapterReader } from "../../../components/ChapterReader.tsx";
import { chapters } from "../../../data/chapters.ts";
import { passages } from "../../../data/passages.ts";
import { versesIn } from "../../../lib/verses.ts";
import { view } from "../../../lib/verse-view.ts";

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

export default async function ChapterPage({ params }: Props) {
  const chapter = Number((await params).chapter);
  return (
    <ChapterReader
      chapter={chapter}
      chapters={chapters}
      passages={passages[chapter] ?? []}
      verses={versesIn(chapter).map(view)}
    />
  );
}
