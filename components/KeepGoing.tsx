"use client";

// The line under the title. A first-time visitor reads what the Gita is.
// Someone who has been here before gets a button back to where they stopped.

import { themes, writtenBoxes } from "../data/themes.ts";
import { usePlace, useProgress } from "../lib/progress.ts";
import { Match } from "./Match.tsx";

const boxes = themes.flatMap(writtenBoxes);

export function KeepGoing() {
  const [kind, name] = usePlace()?.split(":") ?? [];
  const box = kind === "box" ? boxes.find((topic) => topic.slug === name) : undefined;
  const { isLit, daysShownUp } = useProgress(box?.slug ?? "");

  if (box) {
    const numbers = box.lessons.map((_, i) => i + 1);
    const next = numbers.find((n) => !isLit(n));
    const left = numbers.filter((n) => !isLit(n)).length;
    return (
      <a className="keep-going" href={next ? `/${box.slug}#${next}-situation` : "/themes"}>
        <span>
          <b>{next ? "Keep going" : "All five matches are lit"}</b>
          {next ? `${box.title}, ${left} to go.` : box.title}
          {daysShownUp > 1 && ` You showed up ${daysShownUp} days.`}
        </span>
        <span className="lesson-matches">
          {numbers.map((n) => (
            <Match key={n} lit={isLit(n)} />
          ))}
        </span>
      </a>
    );
  }

  const [chapter, verse] = kind === "verse" ? name.split(".") : [];
  if (verse) {
    return (
      <a className="keep-going" href={`/chapters/${chapter}/${verse}`}>
        <span>
          <b>Keep reading</b>
          Chapter {chapter}, verse {verse}
        </span>
      </a>
    );
  }

  return (
    <p className="hello">Arjuna froze before the biggest fight of his life. The Gita is what Krishna told him next.</p>
  );
}
