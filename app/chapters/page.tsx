// "/chapters": all 18 chapters with one line on each.

import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "../../components/Emblem.tsx";
import { chapters } from "../../data/chapters.ts";
import { versesIn } from "../../lib/verses.ts";

export const metadata: Metadata = {
  title: "Chapter by chapter | Bhagavad Gita study site",
  description: "All 18 chapters of the Bhagavad Gita, with one plain line on each.",
};

export default function ChaptersPage() {
  return (
    <main className="page">
      <h1 className="poster">Chapter by chapter</h1>
      <p>New here? Start at 1, where the story begins.</p>
      <ol className="chapters">
        {chapters.map(({ name, line }, i) => (
          <li key={name}>
            <Link href={`/chapters/${i + 1}`} prefetch={false}>
              <b>{i + 1}</b>
              <Emblem name={`chapter-${i + 1}`} size={40} />
              <span>
                <strong>{name}</strong>
                {line}
              </span>
              <span className="small">{versesIn(i + 1).length} verses</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
