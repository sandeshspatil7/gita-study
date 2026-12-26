"use client";

// Tap, and get any one of the 701 verses, right here on the page.

import Link from "next/link";
import { useState } from "react";

type Short = { id: string; speaker: string; text: string };

export function AnyVerse() {
  const [verse, setVerse] = useState<Short | "failed">();

  async function draw() {
    try {
      const all: Short[] = await (await fetch("/any-verse")).json();
      setVerse(all[Math.floor(Math.random() * all.length)]);
    } catch {
      setVerse("failed");
    }
  }

  if (!verse) {
    return (
      <button type="button" className="main-button" onClick={draw}>
        Show me a verse
      </button>
    );
  }
  if (verse === "failed") {
    return <p>The verse didn’t load. Check your internet and refresh the page.</p>;
  }
  return (
    <div className="any-verse" aria-live="polite">
      <p className="speaker">
        {verse.speaker}, {verse.id}
      </p>
      <blockquote className="english">{verse.text}</blockquote>
      <p className="any-moves">
        <button type="button" className="text-link" onClick={draw}>
          Another one
        </button>
        <Link className="text-link" href={`/chapters/${verse.id.replace(".", "/")}`}>
          Read it in its chapter
        </Link>
      </p>
    </div>
  );
}
