// One chapter, such as "/chapters/2": what it is about, a button to start, and a way to jump.

import type { Metadata } from "next";
import Link from "next/link";
import { StartReading } from "../../../components/StartReading.tsx";
import { TopBar } from "../../../components/TopBar.tsx";
import { chapterLines } from "../../../data/chapters.ts";
import { verseAddress, versesIn } from "../../../lib/verses.ts";

type Props = { params: Promise<{ chapter: string }> };

// Tells Next.js to build this page 18 times, once for each chapter.
export function generateStaticParams() {
  return chapterLines.map((_, i) => ({ chapter: String(i + 1) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter } = await params;
  return {
    title: `Chapter ${chapter} | Bhagavad Gita study site`,
    description: chapterLines[Number(chapter) - 1],
  };
}

export default async function ChapterPage({ params }: Props) {
  const chapter = Number((await params).chapter);

  return (
    <main className="page chapter">
      <TopBar levels={[{ href: "/chapters", title: "Chapters" }]} />
      <h1 className="poster">Chapter {chapter}</h1>
      <p className="chapter-line">{chapterLines[chapter - 1]}</p>
      <StartReading chapter={chapter} />
      <details className="deeper">
        <summary>Jump to a verse</summary>
        <div className="jump">
          {versesIn(chapter).map((verse) => (
            <Link key={verse.id} href={verseAddress(verse.id)} prefetch={false} aria-label={`Verse ${verse.verse}`}>
              {verse.verse}
            </Link>
          ))}
        </div>
      </details>
    </main>
  );
}
