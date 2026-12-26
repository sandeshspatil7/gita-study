"use client";

// One box in a theme. Its matches show how far the reader got, and it opens at the next unlit one.

import { useProgress } from "../lib/progress.ts";
import { Match } from "./Match.tsx";

type Props = { slug: string; title: string; lessons: number; colour: string };

export function BoxLink({ slug, title, lessons, colour }: Props) {
  const { isLit } = useProgress(slug);
  const numbers = Array.from({ length: lessons }, (_, i) => i + 1);
  const next = numbers.find((n) => !isLit(n)) ?? 1;

  return (
    <a href={`/${slug}#${next}-situation`} className={`box-side open ${colour}`}>
      <span>{title}</span>
      <span className="box-tray" role="img" aria-label={`${numbers.filter(isLit).length} of ${lessons} matches lit`}>
        {numbers.map((n) => (
          <Match key={n} lit={isLit(n)} />
        ))}
      </span>
    </a>
  );
}
