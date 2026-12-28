"use client";

// A different verse each day, from the ones we've written in our own words.
// It gives a reason to open the site again tomorrow. Every reader gets the same verse on the same day.

import { useSyncExternalStore } from "react";

export type DayVerse = { id: string; sanskrit: string[]; english: string; ours: string };

const noChanges = () => () => {};

export function TodayVerse({ pool }: { pool: DayVerse[] }) {
  // The date is only known in the reader's browser, so nothing is drawn while the page is built.
  const day = useSyncExternalStore(
    noChanges,
    () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60_000) / 86_400_000),
    () => null,
  );
  if (day === null || pool.length === 0) return null;
  const verse = pool[day % pool.length];
  const [chapter, number] = verse.id.split(".");

  return (
    <section className="today" id="today">
      <div>
        <h2>Today’s verse</h2>
        <p>A new one each day. Come back tomorrow for the next.</p>
      </div>
      <figure className="glow">
        <p className="sanskrit" lang="sa">
          {verse.sanskrit.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <blockquote className="english">{verse.english}</blockquote>
        <figcaption className="small">Verse {verse.id}, in Annie Besant’s English</figcaption>
        <div className="ours">
          <p className="small">In our words</p>
          <p>{verse.ours}</p>
          <a className="text-link" href={`/chapters/${chapter}#${number}`}>
            Read it in its chapter
          </a>
        </div>
      </figure>
    </section>
  );
}
