// The home page, at the address "/". It gives a piece of the Gita first: the story, then one verse with its meaning.
// Then where to start, how a lesson works, and the whole book.

import Link from "next/link";
import { Book } from "../components/Book.tsx";
import { BoxLink } from "../components/BoxLink.tsx";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { FIRST_LESSON } from "../components/SiteMenu.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { chapters } from "../data/chapters.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import { versesIn } from "../lib/verses.ts";

const boxes = themes.flatMap(writtenBoxes);

// The verse on this page is the one that the first lesson teaches, 2.47.
const lesson = boxes[0].lessons[0];
const verse = versesIn(2).find((record) => record.id === lesson.verse)!;
const besant = verse.translations.find((translation) => translation.source === "besant-1922")!;

export default function HomePage() {
  return (
    <main className="home">
      <KeepGoing />

      <section className="hero lotus">
        {/* The Gita's name. Its top stroke runs on as the line that the page hangs from. */}
        <p className="hero-name" lang="sa" aria-hidden="true">
          <span>भगवद्गीता</span>
        </p>
        <div className="hero-words">
          <h1>Read the Bhagavad Gita. You don’t need to know anything first.</h1>
          <div>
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
          </div>
        </div>
      </section>

      <section>
        <h2>Here’s one thing Krishna tells him</h2>
        <div className="first-verse">
          <div className="lotus">
            <p className="sanskrit" lang="sa">
              {verse.sanskrit.text.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <p className="english">{besant.text}</p>
            <p className="small">Verse {verse.id}, in Annie Besant’s English</p>
          </div>
          <div className="leaf">
            <p className="small">In our words</p>
            <p className="lead">{lesson.meaning.lead}</p>
            <p>{lesson.meaning.rest}</p>
            <a className="text-link" href={`/chapters/${verse.id.replace(".", "#")}`}>
              Read it in its chapter
            </a>
          </div>
        </div>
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

      <section className="leaf">
        <div className="whole-book">
          <h2>Read the whole book</h2>
          <p>All 701 verses in 18 chapters, in Sanskrit and English. The site remembers where you stopped.</p>
          <Link href="/chapters/1" className="main-button">
            Begin at chapter 1
          </Link>
        </div>
        <Book chapters={chapters} />
      </section>

      <section className="good-to-know">
        <h2>Good to know</h2>
        <p>
          It’s free, with no login. Your progress stays in this browser. The English is Annie Besant’s, from 1922. Lines
          marked “in our words” are ours.
        </p>
        <div>
          <a href={FIRST_LESSON} className="main-button">
            Start with one verse
          </a>
          <ResetAll />
        </div>
      </section>
    </main>
  );
}
