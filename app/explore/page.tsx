// "/explore": every way into the Gita on one page. A question from life, one of its big ideas, or a chapter.

import type { Metadata } from "next";
import { Book } from "../../components/Book.tsx";
import { Emblem } from "../../components/Emblem.tsx";
import { ConceptMap } from "../../components/ConceptMap.tsx";
import { PathState } from "../../components/PathParts.tsx";
import { IdeaState } from "../../components/Trail.tsx";
import { chapters } from "../../data/chapters.ts";
import { concepts, questions } from "../../data/explore.ts";
import { CHAPTER_VERSES } from "../../lib/exploration.ts";

export const metadata: Metadata = {
  title: "Explore | Bhagavad Gita study site",
  description: "Explore the Bhagavad Gita by a question from life, by one of its ideas, or chapter by chapter.",
};

// Where each idea sits on the map, in a box 1000 wide and 520 tall.
const spots: Record<string, [number, number]> = {
  "karma-and-action": [250, 140],
  "attachment-and-expectations": [520, 90],
  "desire-and-discipline": [810, 140],
  "dharma-and-responsibility": [130, 360],
  equanimity: [520, 300],
  "the-nature-of-the-mind": [840, 380],
  "self-knowledge": [340, 450],
};

export default function ExplorePage() {
  return (
    <main className="page explore">
      <h1 className="poster">Explore</h1>
      <p className="lead-line">Start wherever you like. Every path is a few verses, read at your own pace.</p>

      <section aria-labelledby="by-question">
        <h2 id="by-question">Start from a question</h2>
        <ul className="question-list">
          {questions.map((q) => (
            <li key={q.slug}>
              <a href={`/explore/${q.slug}`}>
                <Emblem name={q.mark} size={36} />
                <span>
                  <strong>{q.question}</strong>
                  <span className="small">{q.verses.length} verses{q.lesson ? ", and a guided lesson" : ""}</span>
                </span>
                <PathState verses={q.verses} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="by-idea">
        <h2 id="by-idea">Explore by idea</h2>
        <p>Seven ideas that run through the whole Gita. Each one links to the others it touches.</p>
        <ul className="idea-cards">
          {concepts.map((c) => (
            <li key={c.slug}>
              <a href={`/explore/${c.slug}`}>
                <Emblem name={c.mark} size={36} />
                <strong>{c.title}</strong>
                <span>{c.line}</span>
                <IdeaState slug={c.slug} />
              </a>
            </li>
          ))}
        </ul>

        <figure className="concept-map">
          <figcaption>How the ideas connect</figcaption>
          <ConceptMap spots={spots} />
        </figure>
      </section>

      <section aria-labelledby="by-chapter">
        <h2 id="by-chapter">Explore by chapter</h2>
        <p>All 701 verses in order. New here? Chapter 1 is where the story begins.</p>
        <Book chapters={chapters} counts={CHAPTER_VERSES} />
      </section>
    </main>
  );
}
