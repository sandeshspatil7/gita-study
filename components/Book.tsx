"use client";

// All 18 chapters by name, like the contents page of a book. Each one fills a thin line as its verses are read,
// so the whole book slowly fills in. The chapter where the reader stopped is marked.

import Link from "next/link";
import type { Chapter } from "../data/chapters.ts";
import { usePlace, useSaved } from "../lib/progress.ts";
import { Emblem } from "./Emblem.tsx";

export function Book({ chapters, counts }: { chapters: Chapter[]; counts: number[] }) {
  const { seen } = useSaved();
  const [kind, id] = usePlace()?.split(":") ?? [];
  const stoppedAt = kind === "verse" ? Number(id.split(".")[0]) : undefined;

  return (
    <ol className="book">
      {chapters.map(({ name, line }, i) => (
        <li key={name}>
          <Link href={`/chapters/${i + 1}`} prefetch={false} aria-current={i + 1 === stoppedAt ? "true" : undefined}>
            <b>{i + 1}</b>
            <Emblem name={`chapter-${i + 1}`} size={36} />
            <span>
              <strong>{name}</strong>
              {i + 1 === stoppedAt ? "You stopped here." : line}
              <ReadSoFar read={seen.filter((id) => id.startsWith(`${i + 1}.`)).length} of={counts[i]} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

// A thin line under a chapter, filled as far as the reader has read. Hidden until they've read one verse there.
function ReadSoFar({ read, of }: { read: number; of: number }) {
  if (read === 0) return null;
  return (
    <span className="read-so-far">
      <span style={{ width: `${Math.max(3, (read / of) * 100)}%` }} />
      <small>
        {read} of {of} read
      </small>
    </span>
  );
}
