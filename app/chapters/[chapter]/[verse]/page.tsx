// One verse on its own page, such as "/chapters/2/47". This is where a shared link lands, so it works for someone
// who has never seen the site: the verse as a short visit, then a clear next step. Built 701 times.

import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "../../../../components/Emblem.tsx";
import { RememberPlace } from "../../../../components/RememberPlace.tsx";
import { VerseVisit } from "../../../../components/VerseVisit.tsx";
import { chapters } from "../../../../data/chapters.ts";
import { concepts, questions } from "../../../../data/explore.ts";
import { viewOf } from "../../../../lib/verse-view.ts";
import { verseAddress, versesIn } from "../../../../lib/verses.ts";

type Props = { params: Promise<{ chapter: string; verse: string }> };

// The list for the "mail merge": every chapter and verse number we have.
export function generateStaticParams() {
  return chapters.flatMap((_, i) =>
    versesIn(i + 1).map((verse) => ({ chapter: String(verse.chapter), verse: String(verse.verse) })),
  );
}
export const dynamicParams = false;

// What a link preview shows in WhatsApp, Instagram or a search result: the verse number and Besant's English.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter, verse } = await params;
  const view = viewOf(`${chapter}.${verse}`);
  const title = `Bhagavad Gita ${view.id}`;
  const description = `${view.english} (Annie Besant, 1922)`;
  return {
    title: `${title} | Bhagavad Gita study site`,
    description,
    openGraph: { title, description, type: "article", siteName: "Bhagavad Gita study site" },
    twitter: { card: "summary", title, description },
  };
}

export default async function VersePage({ params }: Props) {
  const { chapter, verse } = await params;
  const view = viewOf(`${chapter}.${verse}`);
  const all = versesIn(Number(chapter));
  const place = all.findIndex((v) => v.verse === Number(verse));
  const previous = place > 0 ? all[place - 1].id : undefined;
  const next = place < all.length - 1 ? all[place + 1].id : undefined;

  // Ways on from here: the question paths and ideas this verse belongs to.
  const paths = [
    ...questions
      .filter((q) => q.verses.includes(view.id))
      .map((q) => ({ slug: q.slug, title: q.question, mark: q.mark, count: q.verses.length, kind: "A question" })),
    ...concepts
      .filter((c) => c.verses.includes(view.id))
      .map((c) => ({ slug: c.slug, title: c.title, mark: c.mark, count: c.verses.length, kind: "An idea" })),
  ];

  return (
    <main className="path verse-page">
      <RememberPlace place={`verse:${view.id}`} />
      <header className="path-head">
        <nav className="trail" aria-label="You are here">
          <Link href="/chapters">All 18 chapters</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/chapters/${chapter}`}>Chapter {chapter}</Link>
          <span aria-hidden="true">/</span>
          <span>Verse {verse}</span>
        </nav>
        <h1>Bhagavad Gita {view.id}</h1>
        <p className="chapter-line">
          {view.context.chapterName}, verse {verse} of {all.length}. {view.speaker} is speaking.
        </p>
      </header>

      <div className="path-verses">
        <article className="path-verse" id={`v${view.id}`}>
          <VerseVisit verse={view} />
        </article>
      </div>

      <footer className="path-end verse-next">
        <h2>Where to go from here</h2>
        {paths.length > 0 ? (
          <>
            <p className="small">This verse is part of</p>
            <ul className="idea-cards">
              {paths.map((p) => (
                <li key={p.slug}>
                  <a href={`/explore/${p.slug}`}>
                    <Emblem name={p.mark} size={36} />
                    <strong>{p.title}</strong>
                    <span>
                      {p.kind}, {p.count} verses
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>
            New here? Start with a question that’s on your mind, or read the Gita from where the story begins.
          </p>
        )}
        <nav className="verse-turn" aria-label="Nearby verses">
          {previous ? <Link href={verseAddress(previous)}>Verse {previous}</Link> : <span />}
          <Link className="other-button" href={`/chapters/${chapter}#${verse}`}>
            Read it in chapter {chapter}
          </Link>
          {next ? (
            <Link className="main-button" href={verseAddress(next)}>
              Next, verse {next}
            </Link>
          ) : Number(chapter) < chapters.length ? (
            <Link className="main-button" href={`/chapters/${Number(chapter) + 1}`}>
              On to chapter {Number(chapter) + 1}
            </Link>
          ) : (
            <Link className="main-button" href="/explore">
              Explore by question
            </Link>
          )}
        </nav>
        <p className="small">
          <a href="/explore">Explore every question and idea</a>
        </p>
      </footer>
    </main>
  );
}
