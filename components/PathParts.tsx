"use client";

// The moving parts of a path page: a verse counts as explored once it has been on screen for a moment,
// and the end of the path says what was explored and offers, never asks, where to go next.

import { useEffect, useRef, useState } from "react";
import { concepts, questions } from "../data/explore.ts";
import { markSeen, rememberPlace, useSaved, useVisit } from "../lib/progress.ts";

export function CountWhenRead({ id, children }: { id: string; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const { seen } = useSaved();
  const read = seen.includes(id);
  // True only for the moment a verse becomes explored, so the little tick plays once.
  const [fresh, setFresh] = useState(false);
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            if (!box.current?.dataset.read) setFresh(true);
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
    <article ref={box} className="path-verse" id={`v${id}`} data-read={read ? "yes" : undefined}>
      {read && (
        <span className={fresh ? "explored-pill fresh" : "explored-pill"} role="status">
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Explored
        </span>
      )}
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

// A thin row that stays in view while a path is read: one step for each verse, filled once it's been read,
// with the verse in view marked. A tap goes to that verse.
export function PathProgress({ verses }: { verses: string[] }) {
  const { seen } = useSaved();
  const [current, setCurrent] = useState(verses[0]);
  useEffect(() => {
    const boxes = verses.map((v) => document.getElementById(`v${v}`)).filter(Boolean) as HTMLElement[];
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id.slice(1));
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    boxes.forEach((box) => watcher.observe(box));
    return () => watcher.disconnect();
  }, [verses]);
  const read = verses.filter((v) => seen.includes(v)).length;
  return (
    <nav className="path-progress" aria-label="Verses on this path">
      <ol>
        {verses.map((v, i) => {
          const done = seen.includes(v);
          return (
            <li key={v}>
              <a
                href={`#v${v}`}
                aria-label={`Verse ${v}${done ? ", read" : ""}`}
                className={[done ? "done" : "", v === current ? "here" : ""].join(" ").trim() || undefined}
                aria-current={v === current ? "step" : undefined}
              >
                <span className="step-dot" aria-hidden="true">
                  {done ? (
                    <svg viewBox="0 0 12 12" width="12" height="12">
                      <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="step-name">{v}</span>
              </a>
            </li>
          );
        })}
      </ol>
      <span className="small path-progress-count" aria-live="polite">
        {read} of {verses.length} read
      </span>
    </nav>
  );
}

// At the end of a path: one more way in that hasn't been opened yet, so the next step is a single tap.
export function NextPath({ slug }: { slug: string }) {
  const { seen } = useSaved();
  const all = [
    ...questions.map((q) => ({ slug: q.slug, title: q.question, verses: q.verses, mark: q.mark, kind: "A question" })),
    ...concepts.map((c) => ({ slug: c.slug, title: c.title, verses: c.verses, mark: c.mark, kind: "An idea" })),
  ].filter((p) => p.slug !== slug);
  const fresh = all.find((p) => p.verses.every((v) => !seen.includes(v)));
  const pick = fresh ?? all.find((p) => p.verses.some((v) => !seen.includes(v)));
  if (!pick) return null;
  return (
    <a className="next-path" href={`/explore/${pick.slug}`}>
      <span className="small">{pick.kind} you haven’t opened yet</span>
      <strong>{pick.title}</strong>
      <span className="small">{pick.verses.length} verses</span>
    </a>
  );
}

// "Explored 1 of 3" on a question, once a reader has started it. Shows nothing before that.
export function PathState({ verses }: { verses: string[] }) {
  const { seen } = useSaved();
  const read = verses.filter((v) => seen.includes(v)).length;
  if (read === 0) return null;
  return <span className="idea-state">{read === verses.length ? "Explored" : `Explored ${read} of ${verses.length}`}</span>;
}

const listOf = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// The end of a path: what this visit held, in plain facts. The verses read, the lines kept, and any idea met for
// the first time. No score and no judgement. Before anything is read in this visit, the usual line shows instead.
export function PathRecap({ verses, children }: { verses: string[]; children: React.ReactNode }) {
  const visit = useVisit();
  const { seen, notes } = useSaved();
  if (visit.verses.length === 0) return <>{children}</>;
  const before = new Set(seen.filter((id) => !visit.verses.includes(id)));
  const newIdeas = concepts.filter(
    (c) => c.verses.some((v) => visit.verses.includes(v)) && !c.verses.some((v) => before.has(v)),
  );
  const lines = visit.kept.filter((id) => notes[id]).slice(-2);
  const here = visit.verses.filter((v) => verses.includes(v));
  const elsewhere = visit.verses.length - here.length;
  return (
    <section className="visit-recap" aria-labelledby="visit-recap">
      <h2 id="visit-recap">This visit</h2>
      <ul>
        <li>
          You read {here.length > 0 ? `verse${here.length > 1 ? "s" : ""} ${listOf(here)}` : "no verses on this page yet"}
          {elsewhere > 0 ? `, and ${elsewhere} more elsewhere on the site.` : "."}
        </li>
        {lines.map((id) => (
          <li key={id}>
            You kept a line on {id}: <q>{notes[id].text}</q>
          </li>
        ))}
        {newIdeas.length > 0 && (
          <li>
            New to you: {newIdeas.map((c, i) => (
              <span key={c.slug}>
                {i > 0 && (i === newIdeas.length - 1 ? " and " : ", ")}
                <a href={`/explore/${c.slug}`}>{c.title}</a>
              </span>
            ))}
            .
          </li>
        )}
      </ul>
      <p className="small">Your lines stay in your library, in this browser only.</p>
    </section>
  );
}
