"use client";

// The box on the home page. Its tray holds one match per lesson, and picks up where the reader stopped.

import type { Topic } from "../data/topics/topic.ts";
import { useProgress } from "../lib/progress.ts";
import { Label } from "./Label.tsx";
import { Match } from "./Match.tsx";
import { ThemeButton } from "./ThemeButton.tsx";

export function Shelf({ topic }: { topic: Topic }) {
  const { isLit, daysShownUp } = useProgress(topic.slug);
  const numbers = topic.lessons.map((_, i) => i + 1);
  const litCount = numbers.filter(isLit).length;
  const next = numbers.find((n) => !isLit(n)) ?? 1;
  const link = (n: number) => `/${topic.slug}#${n}-situation`;

  let status = "Five short lessons, one match each.";
  let button = "Open the box";
  if (litCount > 0) {
    status = `${litCount} lit, ${numbers.length - litCount} to go.`;
    button = "Keep going";
  }
  if (litCount === numbers.length) {
    status = "All five matches are lit.";
    button = "Read it again";
  }

  return (
    <main className="shelf">
      <div className="shelf-words">
        <h1>What’s on your mind?</h1>
        <ThemeButton />
      </div>

      <div className="box">
        {/* Plain links, because each one opens a different screen of the same page. */}
        <a href={link(next)} tabIndex={-1} aria-hidden="true">
          <Label title={topic.title} verse={topic.pictureFrom} width={360} height={380} />
        </a>
        <nav className="tray" aria-label={`Lessons in ${topic.title}`}>
          {topic.lessons.map((lesson, i) => (
            <a
              key={lesson.verse}
              href={link(i + 1)}
              title={lesson.name}
              aria-label={`${lesson.name}, verse ${lesson.verse}${isLit(i + 1) ? ", lit" : ""}`}
            >
              <Match lit={isLit(i + 1)} />
            </a>
          ))}
        </nav>
      </div>

      <div className="shelf-start">
        <p>
          {status}
          {daysShownUp > 1 && ` You showed up ${daysShownUp} days.`}
        </p>
        <a className="main-button" href={link(next)}>
          {button}
        </a>
        <p className="small">We picked the verses for each box. The Gita doesn’t group them this way.</p>
      </div>
    </main>
  );
}
