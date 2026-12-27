"use client";

// All 18 chapters as bars hanging from one line. A bar is as long as its chapter.
// The chapter where the reader stopped is filled in.

import Link from "next/link";
import { useState } from "react";
import { usePlace } from "../lib/progress.ts";

type Props = { lines: string[]; verseCounts: number[] };

export function Book({ lines, verseCounts }: Props) {
  const [kind, id] = usePlace()?.split(":") ?? [];
  const stoppedAt = kind === "verse" ? Number(id.split(".")[0]) : undefined;
  const [pointed, setPointed] = useState<number>(); // the chapter under the mouse, or reached with Tab
  const shown = pointed ?? stoppedAt;

  return (
    <>
      <ol className="book">
        {lines.map((line, i) => {
          const chapter = i + 1;
          return (
            <li key={chapter}>
              <Link
                href={`/chapters/${chapter}`}
                prefetch={false}
                aria-label={`Chapter ${chapter}: ${line} ${verseCounts[i]} verses`}
                aria-current={chapter === stoppedAt ? "true" : undefined}
                style={{ "--verses": verseCounts[i] } as React.CSSProperties}
                onMouseEnter={() => setPointed(chapter)}
                onMouseLeave={() => setPointed(undefined)}
                onFocus={() => setPointed(chapter)}
                onBlur={() => setPointed(undefined)}
              >
                {chapter}
              </Link>
            </li>
          );
        })}
      </ol>
      {/* Screen readers already hear this from each bar. */}
      <p className="book-caption" aria-hidden="true">
        {shown
          ? `${shown === stoppedAt ? "You stopped in chapter" : "Chapter"} ${shown}. ${lines[shown - 1]}`
          : "Each bar is a chapter. The longer the bar, the more verses it has."}
      </p>
    </>
  );
}
