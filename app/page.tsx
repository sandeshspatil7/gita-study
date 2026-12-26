// The home page, at the address "/". The scene at dusk, then a question from real life, then other ways in.

import Link from "next/link";
import { AnyVerse } from "../components/home/AnyVerse.tsx";
import { starts } from "../components/home/content.ts";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { ThemeButton } from "../components/ThemeButton.tsx";
import { fearOfFailure } from "../data/topics/fear-of-failure.ts";

export default function HomePage() {
  const [first] = fearOfFailure.lessons;

  return (
    <main className="home">
      <div className="hero" data-sky="dusk">
        <picture>
          <source media="(min-width: 900px)" srcSet="/art/dusk-wide.webp" />
          <img
            src="/art/dusk-small.webp"
            alt="A chariot between two armies at dusk. Krishna holds the reins and looks back at Arjuna, who sits with his face in his hand and his bow on the ground."
            fetchPriority="high"
          />
        </picture>
        <header className="site-bar">
          <span className="site-name">Gita Study</span>
          <Link href="/themes">Topics</Link>
          <Link href="/chapters">Chapters</Link>
          <ThemeButton />
        </header>
        <div className="hero-words">
          <h1 className="poster">When Arjuna couldn’t go on, Krishna answered.</h1>
          <p>
            Their conversation is the Bhagavad Gita, in 701 verses. Start from what’s troubling you and read one verse
            at a time.
          </p>
          <div className="hero-buttons">
            <Link href="/themes" className="main-button">
              Start with what’s on your mind
            </Link>
            <Link href="/chapters/1" className="main-button second">
              Read from chapter 1
            </Link>
          </div>
          <KeepGoing />
        </div>
      </div>

      <section className="question">
        <div>
          <h2>{first.situation}</h2>
          <p>Pick the honest one. Then read what Krishna told Arjuna about results.</p>
        </div>
        <div className="choices">
          {first.picks.map((pick, i) => (
            <a key={pick.say} href={`/${fearOfFailure.slug}#1-reply-${i + 1}`} className="choice">
              {pick.say}
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2>Or start somewhere else</h2>
        <ul className="starts">
          {starts.map((start) => (
            <li key={start.href}>
              <Link href={start.href}>
                <b>{start.title}</b>
                <span>{start.words}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="any">
        <div>
          <h2>Open any verse</h2>
          <p>One of the 701, picked at random, in full.</p>
        </div>
        <AnyVerse />
      </section>

      <footer>
        <ResetAll />
        <p className="small">
          The pictures on this site are made with AI. The English verses are Annie Besant’s, from 1922.
        </p>
      </footer>
    </main>
  );
}
