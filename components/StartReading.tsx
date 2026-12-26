"use client";

// The chapter's main button. It continues from the last verse if the reader stopped in this chapter.

import Link from "next/link";
import { usePlace } from "../lib/progress.ts";

export function StartReading({ chapter }: { chapter: number }) {
  const place = usePlace() ?? "";
  const stoppedAt = place.startsWith(`verse:${chapter}.`) ? place.split(".")[1] : "1";

  return (
    <Link href={`/chapters/${chapter}/${stoppedAt}`} className="main-button">
      {stoppedAt === "1" ? "Start at verse 1" : `Keep reading from verse ${stoppedAt}`}
    </Link>
  );
}
