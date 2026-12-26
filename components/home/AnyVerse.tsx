"use client";

// Strike a match, get any one of the 701 verses, right here on the page.

import Link from "next/link";
import { useCallback, useState } from "react";
import { Striker } from "../Striker.tsx";

type Short = { id: string; speaker: string; text: string };

export function AnyVerse() {
  const [verse, setVerse] = useState<Short | "failed">();

  const draw = useCallback(async () => {
    try {
      const all: Short[] = await (await fetch("/any-verse")).json();
      setVerse(all[Math.floor(Math.random() * all.length)]);
    } catch {
      setVerse("failed");
    }
  }, []);

  if (!verse) return <Striker onLit={draw} words="Strike the match for a verse" />;
  if (verse === "failed") {
    return <p>That match didn’t catch. Check your internet and refresh the page.</p>;
  }
  return (
    <div className="any-verse" aria-live="polite">
      <p className="speaker">
        {verse.speaker}, {verse.id}
      </p>
      <blockquote className="english">{verse.text}</blockquote>
      <p className="any-moves">
        <button type="button" className="text-link" onClick={draw}>
          Strike another
        </button>
        <Link className="text-link" href={`/chapters/${verse.id.replace(".", "/")}`}>
          Read it in its chapter
        </Link>
      </p>
    </div>
  );
}
