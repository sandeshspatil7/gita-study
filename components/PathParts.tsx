"use client";

// The moving parts of a path page: a verse counts as explored once it has been on screen for a moment,
// and the end of the path says what was explored and offers, never asks, where to go next.

import { useEffect, useRef } from "react";
import { markSeen, rememberPlace, useSaved } from "../lib/progress.ts";

export function CountWhenRead({ id, children }: { id: string; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            markSeen(id);
            rememberPlace(`verse:${id}`);
          }, 2500);
        }
      },
      { threshold: 0.6 },
    );
    watcher.observe(element);
    return () => {
      clearTimeout(timer);
      watcher.disconnect();
    };
  }, [id]);
  return (
    <article ref={box} className="path-verse" id={`v${id}`}>
      {children}
    </article>
  );
}

export function PathEnd({ verses, kind }: { verses: string[]; kind: "question" | "idea" }) {
  const { seen } = useSaved();
  const read = verses.filter((v) => seen.includes(v)).length;
  return (
    <p className="path-end-line">
      {read === verses.length
        ? `You’ve explored this ${kind === "idea" ? "idea" : "question"} through ${verses.length} verses.`
        : read > 0
          ? `You’ve explored ${read} of these ${verses.length} verses so far.`
          : `${verses.length} verses on this ${kind === "idea" ? "idea" : "question"}, at your own pace.`}
    </p>
  );
}
