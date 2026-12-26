"use client";

// A small reset link. The first tap only asks; the second one clears. Nothing shows when there is nothing to clear.

import { useState } from "react";
import { clearAll, clearBox, useSaved } from "../lib/progress.ts";

type AskProps = { label: string; question: string; yes: string; onYes: () => void };

function AskFirst({ label, question, yes, onYes }: AskProps) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className="text-link reset" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }
  return (
    <div className="ask-first" role="group" aria-label={label}>
      <p>{question}</p>
      <button
        type="button"
        className="choice"
        onClick={() => {
          setAsking(false);
          onYes();
        }}
      >
        {yes}
      </button>
      <button type="button" className="choice" autoFocus onClick={() => setAsking(false)}>
        Keep it
      </button>
    </div>
  );
}

// Clears the lessons of one topic. Other topics and the reading place in the chapters stay.
export function StartOver({ slug, title, onDone }: { slug: string; title: string; onDone?: () => void }) {
  const { lit } = useSaved();
  if (!lit.some((lesson) => lesson.startsWith(`${slug}/`))) return null;
  return (
    <AskFirst
      label="Start over"
      question={`Clear your progress in ${title}?`}
      yes="Yes, start over"
      onYes={() => {
        clearBox(slug);
        onDone?.();
      }}
    />
  );
}

// Forgets everything except the light or dark choice.
export function ResetAll() {
  const { lit, place } = useSaved();
  if (lit.length === 0 && !place) return null;
  return (
    <footer className="saved-note">
      <p className="small">Your progress is saved in this browser, on this device. We never see it.</p>
      <AskFirst
        label="Reset all"
        question="Clear every finished lesson and your place in the chapters? You can’t undo this."
        yes="Yes, reset all"
        onYes={clearAll}
      />
    </footer>
  );
}
