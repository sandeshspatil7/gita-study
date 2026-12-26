// One verse, such as "/chapters/2/47". This is the template that gets filled 701 times.

import type { Metadata } from "next";
import Link from "next/link";
import { RememberPlace } from "../../../../components/RememberPlace.tsx";
import { TopBar } from "../../../../components/TopBar.tsx";
import { chapterLines } from "../../../../data/chapters.ts";
import sources from "../../../../data/sources.json";
import { themes, writtenBoxes } from "../../../../data/themes.ts";
import { verseAddress, versesIn } from "../../../../lib/verses.ts";

type Props = { params: Promise<{ chapter: string; verse: string }> };

// The list for the "mail merge": every chapter and verse number we have.
export function generateStaticParams() {
  return chapterLines.flatMap((_, i) =>
    versesIn(i + 1).map((verse) => ({ chapter: String(verse.chapter), verse: String(verse.verse) })),
  );
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter, verse } = await params;
  return {
    title: `Gita ${chapter}.${verse} | Bhagavad Gita study site`,
    description: `Bhagavad Gita chapter ${chapter}, verse ${verse}, in Sanskrit and English.`,
  };
}

export default async function VersePage({ params }: Props) {
  const { chapter, verse } = await params;
  const all = versesIn(Number(chapter));
  const place = all.findIndex((v) => v.verse === Number(verse));
  const record = all[place];
  const besant = record.translations.find((t) => t.source === "besant-1922")!;
  const note = record.textDifferences.find((difference) => difference.readerNote)?.readerNote;

  // Boxes with a lesson on this verse.
  const lessons = themes.flatMap(writtenBoxes).flatMap((box) => {
    const number = box.lessons.findIndex((lesson) => lesson.verse === record.id) + 1;
    return number ? [{ title: box.title, href: `/${box.slug}#${number}-situation` }] : [];
  });

  const last = place === all.length - 1;
  const previous =
    place > 0
      ? { href: verseAddress(all[place - 1].id), words: "Previous" }
      : { href: `/chapters/${chapter}`, words: `Chapter ${chapter}` };
  let next = { href: "/", words: "That’s the whole Gita" };
  if (!last) next = { href: verseAddress(all[place + 1].id), words: "Next verse" };
  else if (Number(chapter) < chapterLines.length) {
    next = { href: `/chapters/${Number(chapter) + 1}`, words: `On to chapter ${Number(chapter) + 1}` };
  }

  return (
    <main className="lesson reader">
      <RememberPlace place={`verse:${record.id}`} />
      <TopBar
        levels={[
          { href: "/chapters", title: "Chapters" },
          { href: `/chapters/${chapter}`, title: `Chapter ${chapter}` },
        ]}
      />

      <section className="reader-verse">
        <h1 className="small">
          Verse {verse} of {all.length}
        </h1>
        <p className="sanskrit" lang="sa">
          {record.sanskrit.text.split("\n").map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </section>

      <section className="lesson-side">
        <p className="speaker">
          {record.speaker}
          {record.speakerChangesTo && `, then ${record.speakerChangesTo}`}
        </p>
        <blockquote className="english">{besant.text}</blockquote>
        {note && (
          <details className="edition-note">
            <summary aria-label="About this translation">ⓘ</summary>
            <p className="small">{note}</p>
          </details>
        )}
        <p className="small">
          <a href={sources["besant-1922"].link}>Annie Besant’s translation, 1922</a>
          {record.alsoNumbered &&
            (record.alsoNumbered === "unnumbered"
              ? ". Some editions leave this verse without a number"
              : `. Some editions number this verse ${record.alsoNumbered}`)}
        </p>
        <details className="deeper">
          <summary>Say it aloud</summary>
          <p className="iast" lang="sa-Latn">
            {record.iast.text}
          </p>
        </details>
        {lessons.map((lesson) => (
          <a key={lesson.href} className="text-link" href={lesson.href}>
            See it in real life: {lesson.title}
          </a>
        ))}
        <nav className="turn" aria-label="Verses">
          <Link href={previous.href}>{previous.words}</Link>
          <Link href={next.href} className="main-button">
            {next.words}
          </Link>
        </nav>
      </section>
    </main>
  );
}
