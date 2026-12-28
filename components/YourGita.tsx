"use client";

// For someone who has been here before: how far they've come, the days they showed up this week,
// the verses they've read, and one button back to where they stopped. A first-time visitor sees nothing.
// It only counts what was done. It never says what was missed.

import { themes, writtenBoxes } from "../data/themes.ts";
import { usePlace, useSaved } from "../lib/progress.ts";

const boxes = themes.flatMap(writtenBoxes);
const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

// This week's dates, Monday first, written like "2026-12-28".
function thisWeek(): string[] {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  return WEEK.map((_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    return day.toLocaleDateString("en-CA");
  });
}

function verseLink(id: string) {
  const [chapter, verse] = id.split(".");
  return `/chapters/${chapter}#${verse}`;
}

export function YourGita({ total }: { total: number }) {
  const { lit, days, seen } = useSaved();
  const place = usePlace();
  if (lit.length === 0 && seen.length === 0) return null;

  // Where the button goes: the next lesson of the topic they were in, or the verse they stopped at.
  const [kind, name] = place?.split(":") ?? [];
  const box = kind === "box" ? boxes.find((topic) => topic.slug === name) : undefined;
  let next = { href: "/chapters/1", words: "Begin chapter 1" };
  if (box) {
    const lesson = box.lessons.findIndex((_, i) => !lit.includes(`${box.slug}/${i + 1}`)) + 1;
    next = lesson
      ? { href: `/${box.slug}#${lesson}-situation`, words: `Go on to lesson ${lesson} of ${box.title}` }
      : { href: `/chapters/${box.lessons[0].verse.split(".")[0]}`, words: `Read on in chapter ${box.lessons[0].verse.split(".")[0]}` };
  } else if (kind === "verse") {
    const [chapter, verse] = name.split(".");
    next = { href: `/chapters/${chapter}#${verse}`, words: `Go back to chapter ${chapter}, verse ${verse}` };
  }

  const week = thisWeek();
  const daysThisWeek = week.filter((day) => days.includes(day)).length;
  const chapters = [...new Set(seen.map((id) => Number(id.split(".")[0])))].sort((a, b) => a - b);
  const latest = [...seen].reverse().slice(0, 8);

  return (
    <section className="your-gita" aria-labelledby="your-gita">
      <div>
        <h2 id="your-gita">Your Gita so far</h2>
        <p className="so-far">
          You’ve read <b>{seen.length}</b> of {total} verses
          {chapters.length === 1 && `, from chapter ${chapters[0]}`}
          {chapters.length > 1 && `, from ${chapters.length} chapters`}.
          {daysThisWeek > 0 && ` You’ve opened it on ${daysThisWeek} ${daysThisWeek === 1 ? "day" : "days"} this week.`}
        </p>
        <ol className="week" aria-label="Days you read this week">
          {week.map((day, i) => (
            <li key={day} className={days.includes(day) ? "came" : undefined}>
              <span aria-hidden="true" />
              {WEEK[i]}
              <span className="only-for-screen-readers">{days.includes(day) ? ", read" : ""}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <a className="main-button" href={next.href}>
          {next.words}
        </a>
        {latest.length > 0 && (
          <>
            <p className="small">Verses you’ve read</p>
            <ul className="collected">
              {latest.map((id) => (
                <li key={id}>
                  <a href={verseLink(id)}>{id}</a>
                </li>
              ))}
              {seen.length > latest.length && <li className="small">and {seen.length - latest.length} more</li>}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
