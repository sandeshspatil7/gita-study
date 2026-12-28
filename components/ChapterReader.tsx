"use client";

// A whole chapter on one page. On a laptop it has three parts side by side:
// all 18 chapters, the verses in order, and the verse you tapped. On a phone, the tapped verse covers the page.
//
// The address remembers the open verse, like /chapters/2#47, so Back closes it.

import Link from "next/link";
import { Fragment, useEffect, useSyncExternalStore } from "react";
import type { Chapter } from "../data/chapters.ts";
import type { Passage } from "../data/passages.ts";
import type { PlainWords } from "../data/plain-words.ts";
import type { Lesson } from "../data/topics/topic.ts";
import { markSeen, rememberPlace } from "../lib/progress.ts";
import type { Chunk } from "../scripts/verse-record.ts";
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

  // Opening a verse brings it into view, saves the place, and counts the verse as read.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`v${open.number}`)?.scrollIntoView({ block: "nearest" });
    rememberPlace(`verse:${chapter}.${open.number}`);
    markSeen(`${chapter}.${open.number}`);
  }, [open, chapter]);

  // Reading on without opening anything saves the place too: the last verse to cross the middle of the screen.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (seen) => {
        const verse = seen
          .filter((entry) => entry.isIntersecting)
          .at(-1)
          ?.target.id.slice(1);
        if (verse && window.scrollY > 0) rememberPlace(`verse:${chapter}.${verse}`);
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

  const jumps =
    passages.length > 0 ? (
      <ol className="passages">
        {passages.map((passage) => (
          <li key={passage.from}>
            <a href={`#p${passage.from}`}>{passage.title}</a>{" "}
            <span className="small">
              {chapter}.{passage.from} to {chapter}.{passage.to}
            </span>
          </li>
        ))}
      </ol>
    ) : (
      <div className="jump">
        {verses.map((verse) => (
          <a key={verse.number} href={`#${verse.number}`} aria-label={`Verse ${verse.number}`}>
            {verse.number}
          </a>
        ))}
      </div>
    );

  return (
    <main className="reader">
      <nav className="reader-chapters" aria-label="All 18 chapters">
        <h2>Chapters</h2>
        <ol>
          {chapters.map(({ name }, i) => (
            <li key={name}>
              <Link href={`/chapters/${i + 1}`} prefetch={false} aria-current={i + 1 === chapter ? "page" : undefined}>
                <b>{i + 1}</b> <span>{name}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <article className="reader-text">
        <Link href="/chapters" className="text-link only-phone">
          All 18 chapters
        </Link>
        <p className="small">
          Chapter {chapter} of 18, {verses.length} verses
        </p>
        <h1>{chapters[chapter - 1].name}</h1>
        <p className="chapter-line">{chapters[chapter - 1].line}</p>
        <p className="small">Tap any verse to look closer.</p>
        <details className="deeper only-phone">
          <summary>In this chapter</summary>
          {jumps}
        </details>

        {verses.map((verse, i) => {
          const passage = passages.find((p) => p.from === verse.number);
          return (
            <Fragment key={verse.number}>
              {passage && (
                <header className="passage" id={`p${passage.from}`}>
                  <h2>{passage.title}</h2>
                  <p>{passage.line}</p>
                  <p className="small">In our words</p>
                </header>
              )}
              {/* The speaker is named when someone new begins. */}
              {verse.speaker !== verses[i - 1]?.speaker && <p className="speaker">{verse.speaker}</p>}
              <a
                id={`v${verse.number}`}
                className="verse"
                href={`#${verse.number}`}
                aria-current={verse === open ? "true" : undefined}
              >
                <span className="small">
                  {chapter}.{verse.number}
                </span>
                <span>
                  <span className="sanskrit" lang="sa">
                    {verse.sanskrit.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                  <span className="english">{verse.english}</span>
                  {(verse.lesson || verse.plain) && <span className="small">Explained in our words</span>}
                </span>
              </a>
            </Fragment>
          );
        })}

        <div className="buttons">
          {chapter < 18 ? (
            <Link href={`/chapters/${chapter + 1}`} className="main-button">
              On to chapter {chapter + 1}
            </Link>
          ) : (
            <Link href="/" className="main-button">
              That’s the whole Gita
            </Link>
          )}
        </div>
        <p className="small">
          English: Annie Besant, 1922. <a href="https://en.wikisource.org/wiki/Bhagavad-Gita_(Besant_4th)">Source</a>
        </p>
      </article>

      <aside
        className={open ? "reader-side open" : "reader-side"}
        aria-label={open ? "The verse you tapped" : "In this chapter"}
      >
        {open ? (
          <CloseUp key={open.number} chapter={chapter} verse={open} last={verses.length} onClose={close} />
        ) : (
          <>
            <h2>In this chapter</h2>
            {jumps}
          </>
        )}
      </aside>
    </main>
  );
}

type CloseUpProps = { chapter: number; verse: ReaderVerse; last: number; onClose: () => void };

function CloseUp({ chapter, verse, last, onClose }: CloseUpProps) {
  const { number, lesson, plain } = verse;
  return (
    <>
      <div className="close-up-moves">
        {number > 1 ? <a href={`#${number - 1}`}>Previous</a> : <span />}
        {number < last ? <a href={`#${number + 1}`}>Next</a> : <span />}
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <h2>
        {chapter}.{number}, {verse.speaker}
      </h2>
      <p className="sanskrit" lang="sa">
        {verse.sanskrit.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <p className="english">{verse.english}</p>
      {verse.editionNote && (
        <details className="edition-note">
          <summary aria-label="About this translation">ⓘ</summary>
          <p className="small">{verse.editionNote}</p>
        </details>
      )}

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

      {verse.chunks && (
        <>
          <h3>Word by word</h3>
          <WordByWord chunks={verse.chunks} note={lesson?.wordNote} />
          <p className="small">
            Word meanings: <a href="https://archive.org/details/wg1100">Besant and Das, 1905</a>
          </p>
        </>
      )}
    </>
  );
}
