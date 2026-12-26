"use client";

// Someone who has been here before gets a button back to where they stopped. A first-time visitor sees nothing.

import { themes, writtenBoxes } from "../data/themes.ts";
import { usePlace, useProgress } from "../lib/progress.ts";
import { Panel } from "./Panels.tsx";

const boxes = themes.flatMap(writtenBoxes);

export function KeepGoing() {
  const [kind, name] = usePlace()?.split(":") ?? [];
  const box = kind === "box" ? boxes.find((topic) => topic.slug === name) : undefined;
  const { isDone, daysShownUp } = useProgress(box?.slug ?? "");

  if (box) {
    const numbers = box.lessons.map((_, i) => i + 1);
    const next = numbers.find((n) => !isDone(n));
    const left = numbers.filter((n) => !isDone(n)).length;
    return (
      <a className="keep-going" href={next ? `/${box.slug}#${next}-situation` : "/themes"}>
        <span>
          <b>{next ? "Keep going" : "All five lessons done"}</b>
          {next ? `${box.title}, ${left} to go.` : box.title}
          {daysShownUp > 1 && ` You showed up ${daysShownUp} days.`}
        </span>
        <span className="panels">
          {numbers.map((n) => (
            <Panel key={n} done={isDone(n)} />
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

  return null;
}
