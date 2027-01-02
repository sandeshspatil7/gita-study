"use client";

// One verse on a path, as a short visit in steps: where it comes in, the verse, our plain words, a question to
// think with, and a line to keep. A step shows only when we have its words, so nothing is padded or made up.
// The verse itself, and the question, are always there.

import { useState } from "react";
import { reflectionFor } from "../data/explore.ts";
import type { VerseView } from "../lib/verse-view.ts";
import { saveNote, useSaved } from "../lib/progress.ts";
import { SaveButton, VerseText } from "./VerseLayers.tsx";
import { ShareVerse } from "./ShareVerse.tsx";
import { WordByWord } from "./WordByWord.tsx";

const verseLink = (id: string) => `/chapters/${id.split(".")[0]}#${id.split(".")[1]}`;

function Step({ n, title, children, className }: { n: number; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={["visit-step", className].filter(Boolean).join(" ")}>
      <h3>
        <span className="visit-num" aria-hidden="true">
          {n}
        </span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function VerseVisit({ verse }: { verse: VerseView }) {
  const { notes } = useSaved();
  const note = notes[verse.id];
  const [draft, setDraft] = useState(note?.text ?? "");
  const [kept, setKept] = useState(false);

  // Plain words come from our explanation, or from the word meanings where those exist.
  const plain = Boolean(verse.ours || verse.chunks);
  let n = 0;

  return (
    <div className="visit">
      <div className="visit-main">
        <Step n={++n} title="Where it comes in" className="visit-context">
          <p>
            {verse.speaker} is speaking. {verse.context.chapter}
          </p>
          {verse.context.section && (
            <p>
              <b>{verse.context.section.title}.</b> {verse.context.section.line}
              <span className="label-ours"> In our words.</span>
            </p>
          )}
        </Step>

        <Step n={++n} title="The verse" className="visit-verse">
          <div className="path-verse-text">
            <VerseText verse={verse} showNumber={false} />
          </div>
          <p className="small">English by Annie Besant, 1922.</p>
          {verse.editionNote && <p className="small">{verse.editionNote}</p>}
        </Step>
      </div>

      <div className="visit-side">
        {plain && (
          <Step n={++n} title="In plain words">
            {verse.ours && (
              <div className="ours leaf">
                <p className="small">Our explanation. It is an interpretation, not a translation of the Sanskrit.</p>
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
            )}
            {verse.chunks && (
              <details className="visit-words">
                <summary>Word by word</summary>
                <WordByWord chunks={verse.chunks} note={verse.lesson?.wordNote} />
                <p className="small">
                  Word meanings: <a href="https://archive.org/details/wg1100">Besant and Das, 1905</a>
                </p>
              </details>
            )}
          </Step>
        )}

        <Step n={++n} title="Think with this">
          <p className="reflect-question">{reflectionFor(verse.id)}</p>
          <p className="small">Just for you to think about. Nothing here is checked or scored.</p>
        </Step>

        <Step n={++n} title="Keep a line" className="visit-keep">
          <textarea
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setKept(false);
            }}
            rows={2}
            aria-label={`Your line on verse ${verse.id}`}
            placeholder="One line in your own words, to take with you"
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
              Keep this line
            </button>
            <span className="small" aria-live="polite">
              {kept
                ? draft.trim()
                  ? "Kept in your library."
                  : "Removed."
                : "Only you can see it. It stays in this browser."}
            </span>
          </div>
          <SaveButton id={verse.id} />
          <ShareVerse
            id={verse.id}
            sanskrit={verse.sanskrit}
            iast={verse.iast}
            english={verse.english}
            place={verse.context.chapterName}
          />
        </Step>

        {(verse.concepts.length > 0 || verse.related.length > 0) && (
          <details className="layer visit-deeper">
            <summary>Go deeper</summary>
            {verse.concepts.length > 0 && (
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
            <a className="text-link" href={verseLink(verse.id)}>
              Read it in the whole chapter
            </a>
          </details>
        )}
      </div>
    </div>
  );
}
