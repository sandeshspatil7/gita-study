// Remembers finished lessons, and the last place the reader was, in the reader's own browser. Nothing is sent anywhere.

import { useSyncExternalStore } from "react";

type Progress = {
  lit: string[]; // "fear-of-failure/1" means lesson 1 is done. Called "lit" since lessons were matches; renaming it would lose saved progress
  days: string[]; // the dates a lesson was finished or a verse was read, like "2026-12-26"
  seen: string[]; // the verses the reader has read, like "2.47": a lesson's verse, or one they opened in its chapter
  place?: string; // the last thing opened: "box:fear-of-failure" or "verse:2.47"
  saved: string[]; // verses the reader kept, like "2.47"
  savedConcepts: string[]; // ideas the reader wants to come back to, like "equanimity"
  notes: Record<string, { text: string; at: string }>; // the reader's own reflections, by verse. They never leave this browser
};

const KEY = "gita-study-progress";
const CHANGED = "progress-changed";
const EMPTY = '{"lit":[],"days":[],"seen":[],"saved":[],"savedConcepts":[],"notes":{}}';

// Some browsers block storage in private mode. The lessons still work, they just aren't remembered.
let memory = EMPTY;

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function parse(saved: string): Progress {
  try {
    const data = JSON.parse(saved);
    const { lit, days, seen, place, notes } = data;
    if (Array.isArray(lit) && Array.isArray(days)) {
      // Progress saved before verses, saving and reflections existed has none of them yet.
      return {
        lit,
        days,
        seen: Array.isArray(seen) ? seen : [],
        place: typeof place === "string" ? place : undefined,
        saved: Array.isArray(data.saved) ? data.saved : [],
        savedConcepts: Array.isArray(data.savedConcepts) ? data.savedConcepts : [],
        notes: notes && typeof notes === "object" && !Array.isArray(notes) ? notes : {},
      };
    }
  } catch {
    // Damaged data falls through to a fresh start.
  }
  return JSON.parse(EMPTY);
}

function save(progress: Progress) {
  memory = JSON.stringify(progress);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // Kept in memory until the page closes.
  }
  window.dispatchEvent(new Event(CHANGED));
}

// This visit: the verses read and the lines kept since the tab was opened. Kept for the tab only, so a recap
// can say what the reader did today without keeping a history of their sittings.
type Visit = { verses: string[]; kept: string[] };
const VISIT_KEY = "gita-study-visit";
const EMPTY_VISIT = '{"verses":[],"kept":[]}';
let visitMemory = EMPTY_VISIT;

function readVisit(): string {
  try {
    return sessionStorage.getItem(VISIT_KEY) ?? visitMemory;
  } catch {
    return visitMemory;
  }
}

function parseVisit(saved: string): Visit {
  try {
    const data = JSON.parse(saved);
    if (Array.isArray(data.verses) && Array.isArray(data.kept)) return { verses: data.verses, kept: data.kept };
  } catch {
    // A damaged record starts a fresh visit.
  }
  return JSON.parse(EMPTY_VISIT);
}

function saveVisit(visit: Visit) {
  visitMemory = JSON.stringify(visit);
  try {
    sessionStorage.setItem(VISIT_KEY, visitMemory);
  } catch {
    // Kept in memory until the page closes.
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function useVisit(): Visit {
  return parseVisit(useSyncExternalStore(subscribe, readVisit, () => EMPTY_VISIT));
}

export function rememberPlace(place: string) {
  save({ ...parse(read()), place });
}

const today = () => new Date().toLocaleDateString("en-CA"); // en-CA writes dates as 2026-12-26

// A lesson is finished: it is marked done, its verse counts as read, and today counts as a day the reader showed up.
export function finishLesson(topic: string, lesson: number, verse: string) {
  const progress = parse(read());
  save({
    ...progress,
    lit: [...new Set([...progress.lit, `${topic}/${lesson}`])],
    seen: [...new Set([...progress.seen, verse])],
    days: [...new Set([...progress.days, today()])],
  });
}

// A verse opened in its chapter counts as read, and so does the day.
export function markSeen(verse: string) {
  const visit = parseVisit(readVisit());
  if (!visit.verses.includes(verse)) saveVisit({ ...visit, verses: [...visit.verses, verse] });
  const progress = parse(read());
  if (progress.seen.includes(verse) && progress.days.includes(today())) return;
  save({
    ...progress,
    seen: [...new Set([...progress.seen, verse])],
    days: [...new Set([...progress.days, today()])],
  });
}

// Keep a verse, or let it go again.
export function toggleSaved(verse: string) {
  const progress = parse(read());
  const saved = progress.saved.includes(verse)
    ? progress.saved.filter((id) => id !== verse)
    : [...progress.saved, verse];
  save({ ...progress, saved });
}

export function toggleSavedConcept(concept: string) {
  const progress = parse(read());
  const savedConcepts = progress.savedConcepts.includes(concept)
    ? progress.savedConcepts.filter((slug) => slug !== concept)
    : [...progress.savedConcepts, concept];
  save({ ...progress, savedConcepts });
}

// The reader's own thought on a verse. An empty one is removed.
export function saveNote(verse: string, text: string) {
  const progress = parse(read());
  const notes = { ...progress.notes };
  if (text.trim()) notes[verse] = { text: text.trim(), at: today() };
  else delete notes[verse];
  save({ ...progress, notes });
  const visit = parseVisit(readVisit());
  const kept = visit.kept.filter((id) => id !== verse);
  saveVisit({ ...visit, kept: text.trim() ? [...kept, verse] : kept });
}

// "Start over" on one topic. Its panels empty, and the home page stops offering to continue it.
export function clearBox(topic: string) {
  const progress = parse(read());
  save({
    ...progress,
    lit: progress.lit.filter((lesson) => !lesson.startsWith(`${topic}/`)),
    place: progress.place === `box:${topic}` ? undefined : progress.place,
  });
}

// "Reset all". Back to how a first-time visitor sees the site.
export function clearAll() {
  saveVisit(parseVisit(EMPTY_VISIT));
  save(parse(EMPTY));
}

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update);
  window.addEventListener("storage", update); // another tab
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener("storage", update);
  };
}

// Everything that is saved, redrawn when it changes.
export function useSaved(): Progress {
  return parse(useSyncExternalStore(subscribe, read, () => EMPTY));
}

// Gives a component the finished lessons of one topic, and redraws it when one more is done.
export function useProgress(topic: string) {
  const { lit, days } = useSaved();
  return {
    isDone: (lesson: number) => lit.includes(`${topic}/${lesson}`),
    daysShownUp: days.length,
  };
}

// The last place the reader was. People who finished a lesson before places were saved go back to that topic.
export function usePlace(): string | undefined {
  const { lit, place } = useSaved();
  return place ?? (lit.length > 0 ? `box:${lit[lit.length - 1].split("/")[0]}` : undefined);
}
