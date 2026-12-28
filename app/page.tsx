// The home page, at the address "/". It gives a piece of the Gita first: the story, and beside it one verse with its meaning.
// Then where to start, how a lesson works, and the whole book.

import Link from "next/link";
import { Book } from "../components/Book.tsx";
import { ChariotWheel, Emblem } from "../components/Emblem.tsx";
import { BoxLink } from "../components/BoxLink.tsx";
import { type DayVerse, TodayVerse } from "../components/TodayVerse.tsx";
import { YourGita } from "../components/YourGita.tsx";
import { FIRST_LESSON } from "../components/SiteMenu.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { chapters } from "../data/chapters.ts";
import { plainWords } from "../data/plain-words.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import { verses, versesIn } from "../lib/verses.ts";

const boxes = themes.flatMap(writtenBoxes);

// The verse on this page is the one that the first lesson teaches, 2.47.
const lesson = boxes[0].lessons[0];
const verse = versesIn(2).find((record) => record.id === lesson.verse)!;
const besant = verse.translations.find((translation) => translation.source === "besant-1922")!;

// Today's verse comes from the verses we've written in our own words: the lessons' verses, then the rest, in book order.
const ourWords: Record<string, string> = Object.fromEntries([
  ...Object.entries(plainWords).map(([id, words]) => [id, words.text]),
  ...boxes.flatMap((box) => box.lessons.map((l) => [l.verse, `${l.meaning.lead} ${l.meaning.rest}`])),
]);
const dayVerses: DayVerse[] = verses
  .filter((record) => ourWords[record.id])
  .map((record) => ({
    id: record.id,
    // Leave out a line like "The Blessed Lord said", so the verse stands alone.
    sanskrit: record.sanskrit.text.split("\n").filter((line) => !line.trim().endsWith("उवाच")),
    english: record.translations.find((t) => t.source === "besant-1922")!.text,
    ours: ourWords[record.id],
  }));
const verseCounts = chapters.map((_, i) => versesIn(i + 1).length);

// Everything the site does, each with its own mark, so a first-time reader sees it all at a glance.
const canDo = [
  {
    mark: "start",
    title: "Take a three-minute lesson",
    line: "Start from a real situation, read one verse, and see what it means for you.",
    go: "Start lesson one",
    href: FIRST_LESSON,
  },
  {
    mark: "topics",
    title: "Pick what’s on your mind",
    line: "Fear of failure is ready now. Anger, loss, purpose and more are being written.",
    go: "See the topics",
    href: "/themes",
  },
  {
    mark: "book",
    title: "Read all 18 chapters",
    line: "Every verse in order, with the parts of each chapter marked so you never feel lost.",
    go: "Open the chapters",
    href: "/chapters",
  },
  {
    mark: "day",
    title: "Get a new verse each day",
    line: "Come back tomorrow for a fresh verse, with our own words beside it.",
    go: "See today’s verse",
    href: "#today",
  },
  {
    mark: "words",
    title: "See the Sanskrit word by word",
    line: "Tap a Sanskrit word to see what it means, starting with the Gita’s best-known verse.",
    go: "Try it on 2.47",
    href: "/chapters/2#47",
  },
  {
    mark: "progress",
    title: "Watch your Gita fill in",
    line: "The site keeps the verses you’ve read and where you stopped, right in this browser.",
    go: "Begin at chapter 1",
    href: "/chapters/1",
  },
];

export default function HomePage() {
  return (
    <main className="home">
      <YourGita total={verses.length} counts={verseCounts} />

      <section className="hero">
        <ChariotWheel className="hero-wheel" />
        <div className="hero-words">
          <h1>Read the Bhagavad Gita. You don’t need to know anything first.</h1>
          <p className="story">
            Two armies are about to fight. Arjuna sees his own family on both sides and can’t go on. He turns to
            Krishna, his charioteer, and asks what is right. Their conversation is the Gita.
          </p>
          <div className="buttons">
            <a href={FIRST_LESSON} className="main-button">
              Start with one verse
            </a>
            <Link href="/chapters" className="other-button">
              See the 18 chapters
            </Link>
          </div>
          <p className="small hero-note">Your first lesson takes about three minutes. No sign-up, nothing to install.</p>
        </div>

        <figure className="hero-verse glow">
          <p className="sanskrit" lang="sa">
            {verse.sanskrit.text.split("\n").map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <blockquote className="english">{besant.text}</blockquote>
          <figcaption className="small">Krishna to Arjuna, verse {verse.id}, in Annie Besant’s English</figcaption>
          <div className="ours">
            <p className="small">In our words</p>
            <p className="lead">{lesson.meaning.lead}</p>
            <p>{lesson.meaning.rest}</p>
            <a className="text-link" href={`/chapters/${verse.id.replace(".", "#")}`}>
              Read it in its chapter
            </a>
          </div>
        </figure>
      </section>

      <section className="can-do" aria-labelledby="can-do">
        <ul className="facts">
          <li>
            <b>18</b> chapters
          </li>
          <li>
            <b>701</b> verses
          </li>
          <li>
            <b>Sanskrit</b> and English side by side
          </li>
          <li>
            <b>Free</b>, with no sign-up
          </li>
        </ul>
        <h2 id="can-do">What you can do here</h2>
        <ul className="can-do-grid">
          {canDo.map((item) => (
            <li key={item.title}>
              <a href={item.href} className="can-do-card glow">
                <Emblem name={item.mark} size={44} />
                <strong>{item.title}</strong>
                <span>{item.line}</span>
                <span className="can-do-go">{item.go}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="side-by-side">
        <section>
          <h2>What are you facing?</h2>
          <p>Five short lessons on each. We’re writing more.</p>
          <ul className="stack">
            {boxes.map((box) => (
              <li key={box.slug}>
                <BoxLink slug={box.slug} title={box.title} lessons={box.lessons.length} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>How a lesson works</h2>
          <ol className="steps">
            <li>Start from a real situation.</li>
            <li>Read the verse.</li>
            <li>See what it means.</li>
            <li>Read it again, on your own.</li>
          </ol>
        </section>
      </div>

      <TodayVerse pool={dayVerses} />

      <section className="whole-book">
        <div className="whole-book-top">
          <div>
            <h2>Read the whole book</h2>
            <p>All 701 verses in 18 chapters, in Sanskrit and English. The site remembers where you stopped.</p>
          </div>
          <Link href="/chapters/1" className="main-button">
            Begin at chapter 1
          </Link>
        </div>
        <Book chapters={chapters} counts={verseCounts} />
      </section>

      <section className="good-to-know">
        <h2>Good to know</h2>
        <p>
          It’s free, with no login. Your progress stays in this browser. The English is Annie Besant’s, from 1922. Lines
          marked “in our words” are ours.
        </p>
        <ResetAll />
      </section>
    </main>
  );
}
