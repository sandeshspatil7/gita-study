"use client";

// The reader's own trail: where they stopped, what they kept, what they've explored.
// It counts exploring, never understanding, and never how often anyone came or what they missed.

import { chapters } from "../data/chapters.ts";
import { concepts } from "../data/explore.ts";
import { themes, writtenBoxes } from "../data/themes.ts";
import { CHAPTER_VERSES, discovered, readPerChapter } from "../lib/exploration.ts";
import { saveNote, toggleSaved, toggleSavedConcept, usePlace, useSaved } from "../lib/progress.ts";
import { Emblem } from "./Emblem.tsx";

const boxes = themes.flatMap(writtenBoxes);
const verseLink = (id: string) => `/chapters/${id.split(".")[0]}#${id.split(".")[1]}`;

// Where "Continue" goes: the next lesson of the topic they were in, or the verse they stopped at.
function useNext() {
  const { lit } = useSaved();
  const place = usePlace();
  const [kind, name] = place?.split(":") ?? [];
  if (kind === "box") {
    const box = boxes.find((topic) => topic.slug === name);
    if (box) {
      const lesson = box.lessons.findIndex((_, i) => !lit.includes(`${box.slug}/${i + 1}`)) + 1;
      if (lesson) return { href: `/${box.slug}#${lesson}-situation`, words: `Lesson ${lesson} of ${box.title}` };
      const chapter = box.lessons[0].verse.split(".")[0];
      return { href: `/chapters/${chapter}`, words: `Chapter ${chapter}, after ${box.title}` };
    }
  }
  if (kind === "verse") {
    const [chapter, verse] = name.split(".");
    return { href: `/chapters/${chapter}#${verse}`, words: `Chapter ${chapter}, verse ${verse}` };
  }
  return undefined;
}

// On the home page, for someone who has been here before. A first-time visitor sees nothing.
export function ContinueStrip() {
  const { seen, notes } = useSaved();
  const next = useNext();
  if (!next && seen.length === 0) return null;
  const ideas = discovered(seen).slice(-3);
  const last = Object.entries(notes).sort((a, b) => b[1].at.localeCompare(a[1].at))[0];
  return (
    <section className="continue" aria-labelledby="continue">
      <div>
        <h2 id="continue">Continue from where you stopped</h2>
        {next && (
          <a className="main-button" href={next.href}>
            {next.words}
          </a>
        )}
      </div>
      {last && (
        <figure className="kept-line">
          <p className="small">The last line you kept, on verse {last[0]}</p>
          <blockquote>{last[1].text}</blockquote>
          <a className="text-link" href={verseLink(last[0])}>
            Read {last[0]} again
          </a>
        </figure>
      )}
      {ideas.length > 0 && (
        <div>
          <p className="small">Recently explored ideas</p>
          <ul className="concept-chips">
            {ideas.map(({ concept }) => (
              <li key={concept.slug}>
                <a href={`/explore/${concept.slug}`}>{concept.title}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <a className="text-link" href="/library">
        Open your library
      </a>
    </section>
  );
}

// The whole library page.
export function Library() {
  const { seen, saved, savedConcepts, notes } = useSaved();
  const next = useNext();
  const read = readPerChapter(seen);
  const ideas = discovered(seen);
  const thoughts = Object.entries(notes).sort((a, b) => b[1].at.localeCompare(a[1].at));
  const keptIdeas = concepts.filter((c) => savedConcepts.includes(c.slug));
  const visited = read.filter((n) => n > 0).length;
  const empty = seen.length === 0 && saved.length === 0 && thoughts.length === 0 && keptIdeas.length === 0;

  if (empty) {
    return (
      <section className="library-empty">
        <Emblem name="book" size={56} />
        <h2>Your library is empty for now</h2>
        <p>
          As you read, the verses you open, the ones you save and any thoughts you keep will gather here. Nothing is
          sent anywhere. It all stays in this browser.
        </p>
        <a className="main-button" href="/explore">
          Start exploring
        </a>
      </section>
    );
  }

  return (
    <div className="library">
      {next && (
        <section className="lib-block">
          <h2>Last explored</h2>
          <a className="main-button" href={next.href}>
            Continue: {next.words}
          </a>
        </section>
      )}

      <section className="lib-block">
        <h2>Saved verses</h2>
        {saved.length === 0 ? (
          <p className="missing">Nothing saved yet. Open any verse and choose “Save this verse”.</p>
        ) : (
          <ul className="lib-list">
            {saved.map((id) => (
              <li key={id}>
                <a href={verseLink(id)}>Verse {id}</a>
                <button type="button" className="text-button" onClick={() => toggleSaved(id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="lib-block">
        <h2>Your reflections</h2>
        <p className="small">Only you can see these. They stay in this browser and are never sent anywhere.</p>
        {thoughts.length === 0 ? (
          <p className="missing">No reflections yet. Each verse has an optional “Think about it”.</p>
        ) : (
          <ul className="lib-notes">
            {thoughts.map(([id, note]) => (
              <li key={id}>
                <p>
                  <a href={verseLink(id)}>Verse {id}</a> <span className="small">{note.at}</span>
                </p>
                <blockquote>{note.text}</blockquote>
                <button type="button" className="text-button" onClick={() => saveNote(id, "")}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="lib-block">
        <h2>Ideas to come back to</h2>
        {keptIdeas.length === 0 ? (
          <p className="missing">None kept yet. Each idea on the Explore page can be kept here.</p>
        ) : (
          <ul className="concept-chips">
            {keptIdeas.map((c) => (
              <li key={c.slug}>
                <a href={`/explore/${c.slug}`}>{c.title}</a>
                <button type="button" className="text-button" onClick={() => toggleSavedConcept(c.slug)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="lib-block">
        <h2>Your exploration</h2>
        <p className="trail-facts">
          <span>
            <b>{seen.length}</b> verses explored
          </span>
          <span>
            <b>{ideas.length}</b> of {concepts.length} ideas discovered
          </span>
          <span>
            <b>{visited}</b> of 18 chapters visited
          </span>
        </p>
        {ideas.length > 0 && (
          <ul className="concept-chips">
            {ideas.map(({ concept, explored }) => (
              <li key={concept.slug}>
                <a href={`/explore/${concept.slug}`}>
                  {concept.title} <span className="small">{explored} of {concept.verses.length} verses</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <ol className="journey">
          {chapters.map((chapter, i) => {
            const share = read[i] / CHAPTER_VERSES[i];
            return (
              <li key={chapter.name} className={share > 0 ? "begun" : undefined}>
                <a
                  href={`/chapters/${i + 1}`}
                  style={{ "--fill": `${share > 0 ? Math.max(4, share * 100) : 0}%` } as React.CSSProperties}
                  aria-label={`Chapter ${i + 1}, ${chapter.name}: ${read[i]} of ${CHAPTER_VERSES[i]} verses read`}
                >
                  <span className="journey-ring">
                    <Emblem name={`chapter-${i + 1}`} size={30} />
                  </span>
                  <span className="journey-number">{i + 1}</span>
                </a>
              </li>
            );
          })}
        </ol>
        {seen.length > 0 && (
          <>
            <p className="small">Verses you’ve explored, newest first</p>
            <ul className="collected">
              {[...seen].reverse().map((id) => (
                <li key={id}>
                  <a href={verseLink(id)}>{id}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}

export function KeepIdeaButton({ slug }: { slug: string }) {
  const { savedConcepts } = useSaved();
  const kept = savedConcepts.includes(slug);
  return (
    <button type="button" className={kept ? "save-button kept" : "save-button"} aria-pressed={kept} onClick={() => toggleSavedConcept(slug)}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M5 2.5h10v15l-5-3.6-5 3.6z" fill={kept ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {kept ? "Kept in your library" : "Keep this idea"}
    </button>
  );
}

// On the Explore page: which ideas are already on the reader's trail.
export function IdeaState({ slug }: { slug: string }) {
  const { seen } = useSaved();
  const entry = discovered(seen).find((e) => e.concept.slug === slug);
  if (!entry) return null;
  return (
    <span className="idea-state">
      Explored {entry.explored} of {entry.concept.verses.length}
    </span>
  );
}
