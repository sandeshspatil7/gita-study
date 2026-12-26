// The home page, at the address "/". A manga page: the scene, what the site is, one example, then places to start.

import Link from "next/link";
import { Art } from "../components/Art.tsx";
import { AnyVerse } from "../components/home/AnyVerse.tsx";
import { arjunaSays, krishnaSays, starts } from "../components/home/content.ts";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { ThemeButton } from "../components/ThemeButton.tsx";
import { fearOfFailure } from "../data/topics/fear-of-failure.ts";

export default function HomePage() {
  const example = fearOfFailure.lessons.find((lesson) => lesson.verse === krishnaSays.verse)!;

  return (
    <main className="home">
      <div className="home-top">
        <KeepGoing />
        <ThemeButton />
      </div>

      <div className="manga">
        <figure className="frame scene">
          <Art
            name="chariot"
            nightToo
            alt="Arjuna sits in his chariot with his head in his hand and his bow slipping. Krishna stands behind him, holding the reins, with a calm smile."
          />
          <blockquote className="bubble">
            “{arjunaSays.words}…” <cite>Arjuna, {arjunaSays.verse}</cite>
          </blockquote>
        </figure>

        <header className="opening">
          <h1 className="poster">The hero can’t get up.</h1>
          <p>His charioteer is Krishna. What they say to each other next is the Bhagavad Gita.</p>
        </header>

        <figure className="frame field">
          <Art name="armies" alt="Two huge armies face each other, with one small chariot alone in the middle." />
          <figcaption className="caption">Two armies. Everyone is waiting for him.</figcaption>
        </figure>

        <section className="about">
          <h2>What is this site?</h2>
          <p>
            The Bhagavad Gita is one long conversation: 18 chapters, 701 verses. Arjuna is stuck. Krishna helps him see.
            This site lets you listen in, a few minutes at a time, starting from whatever you’re stuck on.
          </p>
          <ol>
            <li>Pick what’s bothering you.</li>
            <li>Read one verse.</li>
            <li>See what it means, in plain words.</li>
          </ol>
        </section>

        <section className="frame example" aria-label="An example">
          <p className="caption">You: {example.situation}</p>
          <blockquote className="bubble">
            “{krishnaSays.words}…”
            <cite>Krishna to Arjuna, {krishnaSays.verse}, in Annie Besant’s English</cite>
          </blockquote>
          <Art name="krishna-blue" nightToo alt="Krishna, smiling, with one hand open as he explains." />
          <p className="caption ours">In our words: {example.meaning.lead}</p>
        </section>
      </div>

      <h2>Where are you stuck?</h2>
      <ul className="starts">
        {starts.map((start) => (
          <li key={start.href}>
            <Link href={start.href} className="start">
              <b>{start.title}</b>
              {start.words}
            </Link>
          </li>
        ))}
      </ul>

      <section className="surprise">
        <div>
          <h2>Open any verse</h2>
          <p>One of the 701, picked at random, in full.</p>
        </div>
        <AnyVerse />
      </section>

      <ResetAll />
      <p className="small art-note">The pictures on this site are made with AI. The English verses are Annie Besant’s, from 1922.</p>
    </main>
  );
}
