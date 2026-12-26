// Remembers lit matches, and the last place the reader was, in the reader's own browser. Nothing is sent anywhere.

import { useSyncExternalStore } from "react";

type Progress = {
  lit: string[]; // "fear-of-failure/1" means match 1 of that box is lit
  days: string[]; // the dates a match was struck, like "2026-12-26"
  place?: string; // the last thing opened: "box:fear-of-failure" or "verse:2.47"
};

const KEY = "gita-study-progress";
const CHANGED = "progress-changed";
const EMPTY = '{"lit":[],"days":[]}';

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
    const { lit, days, place } = JSON.parse(saved);
    if (Array.isArray(lit) && Array.isArray(days)) {
      return { lit, days, place: typeof place === "string" ? place : undefined };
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

export function rememberPlace(place: string) {
  save({ ...parse(read()), place });
}

export function lightMatch(topic: string, match: number) {
  const { lit, days, place } = parse(read());
  const today = new Date().toLocaleDateString("en-CA"); // en-CA writes dates as 2026-12-26
  save({
    lit: [...new Set([...lit, `${topic}/${match}`])],
    days: [...new Set([...days, today])],
    place,
  });
}

// "Start over" on one box. Its matches go out, and the home page stops offering to continue it.
export function clearBox(topic: string) {
  const { lit, days, place } = parse(read());
  save({
    lit: lit.filter((match) => !match.startsWith(`${topic}/`)),
    days,
    place: place === `box:${topic}` ? undefined : place,
  });
}

// "Reset all". Back to how a first-time visitor sees the site.
export function clearAll() {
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

// Gives a component the lit matches of one box, and redraws it when one more is lit.
export function useProgress(topic: string) {
  const { lit, days } = useSaved();
  return {
    isLit: (match: number) => lit.includes(`${topic}/${match}`),
    daysShownUp: days.length,
  };
}

// The last place the reader was. People who lit a match before places were saved go back to that box.
export function usePlace(): string | undefined {
  const { lit, place } = useSaved();
  return place ?? (lit.length > 0 ? `box:${lit[lit.length - 1].split("/")[0]}` : undefined);
}
