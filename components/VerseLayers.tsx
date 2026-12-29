"use client";

// One verse, in layers. The verse itself is always shown: the Sanskrit, how to say it, and Besant's English.
// Under it, a reader opens only what they want: where it comes in the conversation, our plain explanation,
// one question to think about, and where to go deeper. Missing pieces say they're missing.

import { useState } from "react";
import { reflectionFor } from "../data/explore.ts";
import type { VerseView } from "../lib/verse-view.ts";
import { saveNote, toggleSaved, useSaved } from "../lib/progress.ts";
import { WordByWord } from "./WordByWord.tsx";

const verseLink = (id: string) =>
  `/chapters/${id.split(".")[0]}#${id.split(".")[1]}`;

export function VerseText({
  verse,
  showNumber = true,
}: {
  verse: VerseView;
  showNumber?: boolean;
}) {
  return (
    <>
      {showNumber && (
        <span className="verse-number">
          {verse.chapter}.{verse.number}
        </span>
      )}
      <span className="sanskrit" lang="sa">
        {verse.sanskrit.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      <span className="iast" lang="sa-Latn">
        {verse.iast.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      <span className="english">{verse.english}</span>
    </>
  );
}

export function SaveButton({ id }: { id: string }) {
  const { saved } = useSaved();
  const kept = saved.includes(id);
  // A short pop when a verse is saved, so the tap feels answered.
  const [popped, setPopped] = useState(false);
  return (
    <button
      type="button"
      className={["save-button", kept ? "kept" : "", popped ? "pop" : ""].filter(Boolean).join(" ")}
      aria-pressed={kept}
      onClick={() => {
        if (!kept) {
          setPopped(true);
          setTimeout(() => setPopped(false), 700);
        }
        toggleSaved(id);
      }}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M5 2.5h10v15l-5-3.6-5 3.6z" fill={kept ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {kept ? "Saved to your library" : "Save this verse"}
    </button>
  );
}

export function VerseLayers({
  verse,
  showSource = true,
}: {
  verse: VerseView;
  showSource?: boolean;
}) {
  const { notes } = useSaved();
  const note = notes[verse.id];
  const [draft, setDraft] = useState(note?.text ?? "");
  const [kept, setKept] = useState(false);

  return (
    <div className="layers">
      {(showSource || verse.editionNote) && (
        <p className="layers-source small">
          {showSource &&
            "Translation: Annie Besant, 1922. Transliteration and Sanskrit from the same verse record."}
          {verse.editionNote && ` ${verse.editionNote}`}
        </p>
      )}

      <section className="layer">
        <h3>Where this comes in</h3>
        <p>
          {verse.speaker} is speaking. {verse.context.chapter}
        </p>
        {verse.context.section ? (
          <p>
            <b>{verse.context.section.title}.</b> {verse.context.section.line}
            <span className="label-ours"> In our words.</span>
          </p>
        ) : verse.ours ? (
          <p className="missing">
            We haven’t written notes on this part of the chapter yet.
          </p>
        ) : (
          <p className="missing">
            We haven’t written notes on this part of the chapter, or this verse
            in plain words, yet. Besant’s English is the full text.
          </p>
        )}
      </section>

      {(verse.ours || verse.context.section) && (
        <section className="layer">
          <h3>Understand it simply</h3>
          {verse.ours ? (
            <div className="ours leaf">
              <p className="small">
                Our explanation. It is an interpretation, not a translation of
                the Sanskrit.
              </p>
              {verse.ours.lead && (
                <p>
                  <b>{verse.ours.lead}</b>
                </p>
              )}
              <p>{verse.ours.text}</p>
              {verse.ours.note && <p className="small">{verse.ours.note}</p>}
              {verse.lesson && (
                <a className="text-link" href={verse.lesson.href}>
                  See it in real life: {verse.lesson.title}
                </a>
              )}
            </div>
          ) : (
            <p className="missing">
              We haven’t written this verse in plain words yet. Besant’s English
              above is the full text.
            </p>
          )}
        </section>
      )}

      <div className="layers-side">
        <details className="layer">
          <summary>Think about it</summary>
          <p className="reflect-question">{reflectionFor(verse.id)}</p>
          <p className="small">
            Only if you want to. Nothing here is checked or scored.
          </p>
          <textarea
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setKept(false);
            }}
            rows={3}
            aria-label="Your thought on this verse"
            placeholder="Write a thought for yourself"
          />
          <div className="reflect-row">
            <button
              type="button"
              className="other-button"
              onClick={() => {
                saveNote(verse.id, draft);
                setKept(true);
              }}
            >
              Keep this thought
            </button>
            <span className="small" aria-live="polite">
              {kept
                ? draft.trim()
                  ? "Kept in your library."
                  : "Removed."
                : "Only you can see it. It stays in this browser."}
            </span>
          </div>
        </details>

        <details className="layer">
          <summary>Explore deeper</summary>
          {verse.concepts.length > 0 ? (
            <>
              <p className="small">This verse is part of</p>
              <ul className="concept-chips">
                {verse.concepts.map((concept) => (
                  <li key={concept.slug}>
                    <a href={`/explore/${concept.slug}`}>{concept.title}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="missing">
              We haven’t linked this verse to an idea yet.
            </p>
          )}
          {verse.related.length > 0 && (
            <>
              <p className="small">Verses on the same ideas</p>
              <ul className="concept-chips">
                {verse.related.map((id) => (
                  <li key={id}>
                    <a href={verseLink(id)}>{id}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {verse.chunks ? (
            <>
              <h4>Word by word</h4>
              <WordByWord chunks={verse.chunks} note={verse.lesson?.wordNote} />
              <p className="small">
                Word meanings:{" "}
                <a href="https://archive.org/details/wg1100">
                  Besant and Das, 1905
                </a>
              </p>
            </>
          ) : (
            <p className="missing">
              Word-by-word meanings for this verse aren’t added yet.
            </p>
          )}
        </details>

        <SaveButton id={verse.id} />
      </div>
    </div>
  );
}
