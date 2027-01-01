// The home page, at "/". In a few seconds it says what this is, why it's worth a look, how hard it is
// (not very) and where to start. A returning reader also sees where they stopped.

import Link from "next/link";
import { Emblem } from "../components/Emblem.tsx";
import { HeroArt } from "../components/HeroArt.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { PathState } from "../components/PathParts.tsx";
import { ContinueStrip } from "../components/Trail.tsx";
import { concepts, questions } from "../data/explore.ts";
import { viewOf } from "../lib/verse-view.ts";

// The verse shown first is the Gita's best-known: 2.47, with every layer a reader will meet.
const verse = viewOf("2.47");

// "When my mind feels restless" reads as "My mind feels restless" in a short list.
const shortQuestion = (question: string) => {
  const rest = question.replace(/^When /, "").replace(/^I am /, "I’m ");
  return rest.charAt(0).toUpperCase() + rest.slice(1);
};

export default function HomePage() {
  return (
    <main className="home">
      <ContinueStrip />

      <section className="hero">
        <div className="hero-words">
          <HeroArt />
          <h1>Some questions are timeless. The Gita explores many of them.</h1>
          <p className="story">
            Discover its ideas, understand the verses and explore what they might mean in your life. One thought at a
            time.
          </p>
          <div className="buttons">
            <Link href="/explore" className="main-button">
              Start exploring
            </Link>
            <Link href="/chapters/1" className="other-button">
              Read the Gita from Chapter 1
            </Link>
          </div>
          <div className="hero-questions">
            <p className="small">Or start with something on your mind</p>
            <ul>
              {questions.slice(0, 3).map((q) => (
                <li key={q.slug}>
                  <a href={`/explore/${q.slug}`}>
                    <Emblem name={q.mark} size={20} />
                    {shortQuestion(q.question)}
                  </a>
                </li>
              ))}
            </ul>
            {/* The rest of the ways in, folded away so the first screen stays light. Opens in place, no new page. */}
            <details className="hero-more">
              <summary>
                More to start from
                <svg className="hero-more-chevron" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </summary>
              <div className="hero-more-panel">
                <p className="small">Other questions</p>
                <ul>
                  {questions.slice(3).map((q) => (
                    <li key={q.slug}>
                      <a href={`/explore/${q.slug}`}>
                        <Emblem name={q.mark} size={20} />
                        {shortQuestion(q.question)}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="small">Or follow one of its ideas</p>
                <ul>
                  {concepts.map((c) => (
                    <li key={c.slug}>
                      <a href={`/explore/${c.slug}`}>
                        <Emblem name={c.mark} size={20} />
                        {c.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <a className="hero-more-all" href="/explore">
                  See every path on one page
                </a>
              </div>
            </details>
          </div>
          <p className="small hero-note">
            No sign-up, and no Sanskrit needed. Every verse comes with an English translation, and one verse is enough
            for a first visit.
          </p>
        </div>

        <figure className="hero-verse">
          <p className="small">Verse 2.47, the Gita’s best-known line</p>
          <p className="sanskrit" lang="sa">
            {verse.sanskrit.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="iast" lang="sa-Latn">
            {verse.iast.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <blockquote className="english">{verse.english}</blockquote>
          <figcaption className="small">Krishna to Arjuna. English by Annie Besant, 1922.</figcaption>
          {verse.ours && (
            <div className="ours">
              <p className="small">Our plain explanation, an interpretation</p>
              <p className="lead">{verse.ours.lead}</p>
              <a className="text-link" href="/chapters/2#47">
                See where it comes in
              </a>
            </div>
          )}
        </figure>
      </section>

      <section className="home-questions" aria-labelledby="questions">
        <h2 id="questions">Start from a question</h2>
        <p>A few verses for each. They don’t promise an answer; they give you a way to look at it.</p>
        <ul className="question-list">
          {questions.map((q) => (
            <li key={q.slug}>
              <a href={`/explore/${q.slug}`}>
                <Emblem name={q.mark} size={36} />
                <span>
                  <strong>{q.question}</strong>
                  <span className="small">{q.verses.length} verses</span>
                </span>
                <PathState verses={q.verses} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-ideas" aria-labelledby="ideas">
        <h2 id="ideas">Or follow one of its ideas</h2>
        <ul className="concept-chips large">
          {concepts.map((c) => (
            <li key={c.slug}>
              <a href={`/explore/${c.slug}`}>
                <Emblem name={c.mark} size={22} />
                {c.title}
              </a>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/explore" className="text-link">
            See how the ideas connect
          </Link>{" "}
          <span className="small">or</span>{" "}
          <Link href="/chapters" className="text-link">
            browse all 18 chapters
          </Link>
        </p>
      </section>

      <section className="good-to-know">
        <h2>Good to know</h2>
        <p>
          It’s free, with no login. The Sanskrit and transliteration come from the verse records we’ve checked, and the
          English is Annie Besant’s, from 1922. Anything marked as ours, like a plain explanation, is our
          interpretation, not scripture.
        </p>
        <ResetAll />
      </section>
    </main>
  );
}
