"use client";

// All 18 chapters by name, as hanging panels. The chapter where the reader stopped is filled in.

import Link from "next/link";
import type { Chapter } from "../data/chapters.ts";
import { usePlace } from "../lib/progress.ts";

export function Book({ chapters }: { chapters: Chapter[] }) {
  const [kind, id] = usePlace()?.split(":") ?? [];
  const stoppedAt = kind === "verse" ? Number(id.split(".")[0]) : undefined;

  return (
    <ol className="book">
      {chapters.map(({ name, line }, i) => (
        <li key={name}>
          <Link href={`/chapters/${i + 1}`} prefetch={false} aria-current={i + 1 === stoppedAt ? "true" : undefined}>
            <b>{i + 1}</b>
            <span>
              <strong>{name}</strong>
              {i + 1 === stoppedAt ? "You stopped here." : line}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
