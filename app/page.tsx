// The home page, at the address "/". First the story as a comic strip, then the places to start.

import Link from "next/link";
import { AnyVerse } from "../components/home/AnyVerse.tsx";
import { starts, story } from "../components/home/content.tsx";
import { Print } from "../components/home/Print.tsx";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { ResetAll } from "../components/StartOver.tsx";
import { ThemeButton } from "../components/ThemeButton.tsx";

export default function HomePage() {
  return (
    <main className="home">
      <header className="home-top">
        <h1 className="poster">You’re not the first person to freeze</h1>
        <ThemeButton />
      </header>
      <KeepGoing />

      <ol className="story" aria-label="The story of the Gita in five pictures">
        {story.map((panel) => (
          <li key={panel.words} className={panel.ink}>
            <Print picture={panel.picture} />
            <p>
              {panel.words}
              {panel.from && <small> ({panel.from})</small>}
            </p>
          </li>
        ))}
      </ol>

      <h2>Your turn</h2>
      <p className="how">Pick a real-life mess. Choose what you’d do. Strike a match and see what the verse says.</p>
      <ul className="starts">
        {starts.map((start) => (
          <li key={start.href}>
            <Link href={start.href} className={`start ${start.ink}`}>
              <Print picture={start.picture} />
              <span>
                <b>{start.title}</b>
                {start.words}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="surprise">
        <div>
          <h2>Surprise me</h2>
          <p>Any one of 701 verses. Could be about life. Could be a roll call of warriors.</p>
        </div>
        <AnyVerse />
      </section>

      <ResetAll />
    </main>
  );
}
