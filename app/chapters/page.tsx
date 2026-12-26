// The second door, at "/chapters": all 18 chapters with one line on each.

import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "../../components/TopBar.tsx";
import { chapterLines } from "../../data/chapters.ts";
import { versesIn } from "../../lib/verses.ts";

export const metadata: Metadata = {
  title: "Chapter by chapter | Bhagavad Gita study site",
  description: "All 18 chapters of the Bhagavad Gita, with one plain line on each.",
};

export default function ChaptersPage() {
  return (
    <main className="page">
      <TopBar />
      <h1 className="poster">Chapter by chapter</h1>
      <p>New here? Start at 1, where the story begins.</p>
      <ol className="chapters">
        {chapterLines.map((line, i) => (
          <li key={line}>
            <Link href={`/chapters/${i + 1}`} prefetch={false}>
              <b>{i + 1}</b>
              <span>{line}</span>
              <span className="small">{versesIn(i + 1).length} verses</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
