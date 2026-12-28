"use client";

// A whole chapter on one page, read top to bottom like a book. The page has one scroll, and nothing
// else on it scrolls on its own.
//
// Tapping a verse opens it right where it is: our own words, the lesson it belongs to, and the words
// one by one. Tapping it again closes it. The address remembers the open verse, like /chapters/2#47,
// so a link can open a verse and Back closes it.
//
// On a laptop a short guide stays beside the text: the parts of this chapter, the one you're in,
// and the way to the chapters before and after.

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Chapter } from "../data/chapters.ts";
import type { Passage } from "../data/passages.ts";
import type { PlainWords } from "../data/plain-words.ts";
import type { Lesson } from "../data/topics/topic.ts";
import { markSeen, rememberPlace } from "../lib/progress.ts";
import type { Chunk } from "../scripts/verse-record.ts";
import { Emblem } from "./Emblem.tsx";
import { WordByWord } from "./WordByWord.tsx";

export type ReaderVerse = {
  number: number;
  speaker: string;
  sanskrit: string[];
  english: string;
  editionNote?: string;
  chunks?: Chunk[]; // word meanings, where we have them
  plain?: PlainWords; // our own words, for verses without a lesson
  lesson?: {
    lead: string;
    rest: string;
    honestNote?: string;
    wordNote?: Lesson["wordNote"];
    title: string;
    href: string;
  };
};

type Props = { chapter: number; chapters: Chapter[]; passages: Passage[]; verses: ReaderVerse[] };

function subscribeToAddress(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export function ChapterReader({ chapter, chapters, passages, verses }: Props) {
  const hash = useSyncExternalStore(
    subscribeToAddress,
    () => window.location.hash,
    () => "",
  );
  const open = verses.find((verse) => `#${verse.number}` === hash);
  const [here, setHere] = useState(1); // the verse in the middle of the screen
  const arrived = useRef(false);

  // Opening a verse brings it into view, saves the place, and counts the verse as read.
  // Coming from another page, the verse goes to the top of the screen; tapping one here moves the page as little as it can.
  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`v${open.number}`)
      ?.scrollIntoView({ block: arrived.current ? "nearest" : "start" });
    arrived.current = true;
    rememberPlace(`verse:${chapter}.${open.number}`);
    markSeen(`${chapter}.${open.number}`);
  }, [open, chapter]);

  // Reading on: the verse crossing the middle of the screen is where you are. It lights up the guide and saves the place.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (seen) => {
        const verse = seen
          .filter((entry) => entry.isIntersecting)
          .at(-1)
          ?.target.id.slice(1);
        if (!verse) return;
        setHere(Number(verse));
        if (window.scrollY > 0) rememberPlace(`verse:${chapter}.${verse}`);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll(".verse").forEach((verse) => watcher.observe(verse));
    return () => watcher.disconnect();
  }, [chapter]);

  function close() {
    // Leaves the page where it is, unlike a link to "#".
    window.history.pushState(null, "", window.location.pathname);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  const name = chapters[chapter - 1].name;
  const before = chapter > 1 ? { number: chapter - 1, ...chapters[chapter - 2] } : undefined;
  const after = chapter < 18 ? { number: chapter + 1, ...chapters[chapter] } : undefined;
  const herePassage = passages.find((p) => here >= p.from && here <= p.to);

  const guide =
    passages.length > 0 ? (
      <ol className="passages">
        {passages.map((passage) => (
          <li key={passage.from} aria-current={passage === herePassage ? "true" : undefined}>
            <a href={`#p${passage.from}`}>{passage.title}</a>
            <span className="small">
              Verses {passage.from} to {passage.to}
            </span>
          </li>
        ))}
      </ol>
    ) : (
      <div className="jump">
        {verses.map((verse) => (
          <a
            key={verse.number}
            href={`#v${verse.number}`}
            aria-label={`Go to verse ${verse.number}`}
            aria-current={verse.number === here ? "true" : undefined}
          >
            {verse.number}
          </a>
        ))}
      </div>
    );

  return (
    <main className="reader">
      <header className="reader-head">
        <nav className="trail" aria-label="You are here">
          <Link href="/chapters">All 18 chapters</Link>
          <span aria-hidden="true">/</span>
          <span>Chapter {chapter}</span>
        </nav>
        <div className="reader-title">
          <Emblem name={`chapter-${chapter}`} size={64} />
          <h1>{name}</h1>
        </div>
        <p className="chapter-line">{chapters[chapter - 1].line}</p>
        <p className="small">
          {verses.length} verses.
          {verses.some(hasMore) && " Tap a verse marked “Explained in our words” to open it."}
        </p>
        <details className="deeper only-phone">
          <summary>In this chapter</summary>
          {guide}
        </details>
      </header>

      <div className="reader-body">
        <nav className="reader-guide" aria-label="In this chapter">
          <p className="guide-place">
            Chapter {chapter}, verse {here} of {verses.length}
          </p>
          <div className="guide-line" aria-hidden="true">
            <span style={{ width: `${(here / verses.length) * 100}%` }} />
          </div>
          <h2>In this chapter</h2>
          {guide}
          <div className="guide-moves">
            {before && (
              <Link href={`/chapters/${before.number}`} prefetch={false}>
                <span className="small">Before, chapter {before.number}</span> {before.name}
              </Link>
            )}
            {after && (
              <Link href={`/chapters/${after.number}`} prefetch={false}>
                <span className="small">Next, chapter {after.number}</span> {after.name}
              </Link>
            )}
          </div>
        </nav>

        <div className="reader-text">
          {verses.map((verse, i) => {
            const passage = passages.find((p) => p.from === verse.number);
            const isOpen = verse === open;
            return (
              <Fragment key={verse.number}>
                {passage && (
                  <header className="passage" id={`p${passage.from}`}>
                    <h2>{passage.title}</h2>
                    <p>{passage.line}</p>
                  </header>
                )}
                {/* The speaker is named when someone new begins. */}
                {verse.speaker !== verses[i - 1]?.speaker && <p className="speaker">{verse.speaker}</p>}
                <section
                  id={`v${verse.number}`}
                  className={isOpen ? "verse open" : "verse"}
                  aria-label={`Verse ${chapter}.${verse.number}`}
                >
                  {hasMore(verse) ? (
                    <a
                      className="verse-face"
                      href={isOpen ? `/chapters/${chapter}` : `#${verse.number}`}
                      aria-expanded={isOpen}
                      onClick={(event) => {
                        arrived.current = true;
                        if (!isOpen) return;
                        event.preventDefault();
                        close();
                      }}
                    >
                      <VerseText chapter={chapter} verse={verse} />
                      <span className="verse-hint">
                        {isOpen ? "Close" : verse.lesson || verse.plain ? "Explained in our words" : "Word by word"}
                      </span>
                    </a>
                  ) : (
                    <div className="verse-face">
                      <VerseText chapter={chapter} verse={verse} />
                    </div>
                  )}
                  {isOpen && hasMore(verse) && <VerseMore verse={verse} onClose={close} />}
                </section>
              </Fragment>
            );
          })}

          <footer className="chapter-end">
            <p className="small">That’s the end of chapter {chapter}.</p>
            {after ? (
              <Link href={`/chapters/${after.number}`} className="next-chapter glow">
                <Emblem name={`chapter-${after.number}`} size={56} />
                <span className="small">Next, chapter {after.number}</span>
                <strong>{after.name}</strong>
                <span>{after.line}</span>
              </Link>
            ) : (
              <Link href="/" className="next-chapter glow">
                <span className="small">You’ve reached the end</span>
                <strong>That’s the whole Gita</strong>
                <span>Go back to the start page.</span>
              </Link>
            )}
            <p className="small">
              English: Annie Besant, 1922.{" "}
              <a href="https://en.wikisource.org/wiki/Bhagavad-Gita_(Besant_4th)">Source</a>
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}

// Only some verses have more to show so far: our own words, a lesson, or the words one by one.
function hasMore(verse: ReaderVerse) {
  return Boolean(verse.lesson || verse.plain || verse.chunks);
}

function VerseText({ chapter, verse }: { chapter: number; verse: ReaderVerse }) {
  return (
    <>
      <span className="verse-number">
        {chapter}.{verse.number}
      </span>
      <span className="sanskrit" lang="sa">
        {verse.sanskrit.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      <span className="english">{verse.english}</span>
    </>
  );
}

type MoreProps = { verse: ReaderVerse; onClose: () => void };

// What opens under a verse you tap.
function VerseMore({ verse, onClose }: MoreProps) {
  const { lesson, plain } = verse;
  return (
    <div className="verse-more">
      <div>
        {lesson ? (
          <div className="ours leaf">
            <p className="small">In our words</p>
            <p>
              <b>{lesson.lead}</b>
            </p>
            <p>{lesson.rest}</p>
            {lesson.honestNote && <p className="small">{lesson.honestNote}</p>}
            <a className="text-link" href={lesson.href}>
              See it in real life: {lesson.title}
            </a>
          </div>
        ) : plain ? (
          <div className="ours leaf">
            <p className="small">In our words</p>
            <p>{plain.text}</p>
            {plain.note && <p className="small">{plain.note}</p>}
          </div>
        ) : (
          <p className="small">We haven’t written this verse in our own words yet.</p>
        )}
        {verse.editionNote && <p className="small edition-line">{verse.editionNote}</p>}
      </div>

      {verse.chunks && (
        <div>
          <h3>Word by word</h3>
          <WordByWord chunks={verse.chunks} note={lesson?.wordNote} />
          <p className="small">
            Word meanings: <a href="https://archive.org/details/wg1100">Besant and Das, 1905</a>
          </p>
        </div>
      )}

      <button type="button" className="verse-close" onClick={onClose}>
        Close this verse
      </button>
    </div>
  );
}
