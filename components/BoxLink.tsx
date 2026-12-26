"use client";

// One topic in a theme. Its suns show how far the reader got, and it opens at the next unfinished one.

import { useProgress } from "../lib/progress.ts";
import { Sun } from "./Sun.tsx";

type Props = { slug: string; title: string; lessons: number };

export function BoxLink({ slug, title, lessons }: Props) {
  const { isDone } = useProgress(slug);
  const numbers = Array.from({ length: lessons }, (_, i) => i + 1);
  const next = numbers.find((n) => !isDone(n)) ?? 1;

  return (
    <a href={`/${slug}#${next}-situation`} className="box-side open">
      <span>{title}</span>
      <span className="suns" role="img" aria-label={`${numbers.filter(isDone).length} of ${lessons} lessons done`}>
        {numbers.map((n) => (
          <Sun key={n} done={isDone(n)} />
        ))}
      </span>
    </a>
  );
}
