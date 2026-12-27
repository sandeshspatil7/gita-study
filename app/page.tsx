// The home page, at the address "/". It answers, in order: what is this, how do I use it,
// what is the Gita, where do I start, and how do I read all of it.

import Link from "next/link";
import { BoxLink } from "../components/BoxLink.tsx";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { FIRST_LESSON } from "../components/SiteMenu.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { themes, writtenBoxes } from "../data/themes.ts";

export default function HomePage() {
  return (
    <main className="page home">
      <KeepGoing />

      <section className="wide">
        <h1>Read the Bhagavad Gita. You don’t need to know anything first.</h1>
        <p>All 701 verses, in Sanskrit and English, with short lessons that link them to everyday life.</p>
        <div className="buttons">
          <a href={FIRST_LESSON} className="main-button">
            Start with one verse
          </a>
          <Link href="/chapters" className="other-button">
            See the 18 chapters
          </Link>
        </div>
      </section>

      <section>
        <h2>How it works</h2>
        <ol>
          <li>Start from a real situation.</li>
          <li>Read the verse.</li>
          <li>See what it means.</li>
          <li>Read it again, on your own.</li>
        </ol>
      </section>

      <section>
        <h2>What the Gita is</h2>
        <p>
          Two armies are about to fight. Arjuna sees his own family on both sides and can’t go on. He turns to Krishna,
          his charioteer, and asks what is right. Their conversation is the Gita.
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

      <section>
        <h2>Read the whole book</h2>
        <p>18 chapters, in order, with one line on each. The site remembers where you stopped.</p>
        <div className="buttons">
          <Link href="/chapters/1" className="other-button">
            Begin at chapter 1
          </Link>
        </div>
      </section>

      <section>
        <h2>Good to know</h2>
        <p>
          It’s free, with no login. Your progress stays in this browser. The English is Annie Besant’s, from 1922. Lines
          marked “in our words” are ours.
        </p>
        <div className="buttons">
          <a href={FIRST_LESSON} className="main-button">
            Start with one verse
          </a>
        </div>
        <ResetAll />
      </section>
    </main>
  );
}
