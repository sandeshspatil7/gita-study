// The home page, at the address "/". It answers, in order: what is this, how do I use it,
// what is the Gita, where do I start, and how do I read all of it.

import Link from "next/link";
import { Book } from "../components/Book.tsx";
import { BoxLink } from "../components/BoxLink.tsx";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { FIRST_LESSON } from "../components/SiteMenu.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { chapterLines } from "../data/chapters.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import { versesIn } from "../lib/verses.ts";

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
            <p>All 701 verses, in Sanskrit and English, with short lessons that link them to everyday life.</p>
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
        <h2>How it works</h2>
        <ol className="steps">
          <li>Start from a real situation.</li>
          <li>Read the verse.</li>
          <li>See what it means.</li>
          <li>Read it again, on your own.</li>
        </ol>
      </section>

      <div className="side-by-side">
        <section>
          <h2>What the Gita is</h2>
          <p className="story">
            Two armies are about to fight. Arjuna sees his own family on both sides and can’t go on. He turns to
            Krishna, his charioteer, and asks what is right. Their conversation is the Gita.
          </p>
        </section>

        <section>
          <h2>What are you facing?</h2>
          <p>Five short lessons on each. We’re writing more.</p>
          <ul className="stack">
            {themes.flatMap(writtenBoxes).map((box) => (
              <li key={box.slug}>
                <BoxLink slug={box.slug} title={box.title} lessons={box.lessons.length} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="leaf">
        <div className="whole-book">
          <h2>Read the whole book</h2>
          <p>18 chapters, in order, with one line on each. The site remembers where you stopped.</p>
          <Link href="/chapters/1" className="main-button">
            Begin at chapter 1
          </Link>
        </div>
        <Book lines={chapterLines} verseCounts={chapterLines.map((_, i) => versesIn(i + 1).length)} />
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
