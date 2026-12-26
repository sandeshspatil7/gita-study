// Remembers lit matches in the reader's own browser. Nothing is sent anywhere.

import { useSyncExternalStore } from "react";

type Progress = {
  lit: string[]; // "fear-of-failure/1" means match 1 of that box is lit
  days: string[]; // the dates a match was struck, like "2026-12-26"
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
    const { lit, days } = JSON.parse(saved);
    if (Array.isArray(lit) && Array.isArray(days)) return { lit, days };
  } catch {
    // Damaged data falls through to a fresh start.
  }
  return JSON.parse(EMPTY);
}

export function lightMatch(topic: string, match: number) {
  const { lit, days } = parse(read());
  const today = new Date().toLocaleDateString("en-CA"); // en-CA writes dates as 2026-12-26
  memory = JSON.stringify({
    lit: [...new Set([...lit, `${topic}/${match}`])],
    days: [...new Set([...days, today])],
  });
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // Kept in memory until the page closes.
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update);
  window.addEventListener("storage", update); // another tab
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener("storage", update);
  };
}

// Gives a component the lit matches of one box, and redraws it when one more is lit.
export function useProgress(topic: string) {
  const { lit, days } = parse(useSyncExternalStore(subscribe, read, () => EMPTY));
  return {
    isLit: (match: number) => lit.includes(`${topic}/${match}`),
    daysShownUp: days.length,
  };
}
