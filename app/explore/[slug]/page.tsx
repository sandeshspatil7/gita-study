// One way into the Gita, such as "/explore/restless-mind" or "/explore/equanimity": a few verses on one question
// or idea, each in layers, ending with where they connect. Built once for each question and idea.

import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "../../../components/Emblem.tsx";
import { CountWhenRead, NextPath, PathEnd, PathProgress } from "../../../components/PathParts.tsx";
import { KeepIdeaButton } from "../../../components/Trail.tsx";
import { VerseLayers, VerseText } from "../../../components/VerseLayers.tsx";
import { type Concept, concepts, findPath, type Question, questions } from "../../../data/explore.ts";
import { viewOf } from "../../../lib/verse-view.ts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...questions, ...concepts].map((path) => ({ slug: path.slug }));
}
export const dynamicParams = false;

const titleOf = (path: Question | Concept) => ("question" in path ? path.question : path.title);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = findPath((await params).slug)!;
  return { title: `${titleOf(path)} | Bhagavad Gita study site`, description: path.line };
}

export default async function PathPage({ params }: Props) {
  const path = findPath((await params).slug)!;
  const isQuestion = "question" in path;
  const ideas = concepts.filter((c) => (isQuestion ? path.concepts : path.related).includes(c.slug));

  return (
    <main className="path">
      <header className="path-head">
        <nav className="trail" aria-label="You are here">
          <Link href="/explore">Explore</Link>
          <span aria-hidden="true">/</span>
          <span>{isQuestion ? "A question" : "An idea"}</span>
        </nav>
        <div className="reader-title">
          <Emblem name={path.mark} size={64} />
          <h1>{titleOf(path)}</h1>
        </div>
        <p className="chapter-line">{path.line}</p>
        <p className="small">
          {isQuestion
            ? "Our words, to say why we chose these verses. The Gita doesn’t promise to fix anything; it gives a way to look at it."
            : "Our words, to say what this idea is about. The verses below are the Gita’s own."}
        </p>
        <p className="small">
          Each verse is in Sanskrit, with how to say it and Annie Besant’s English from 1922. Open more under any verse
          if you want it.
        </p>
        {!isQuestion && <KeepIdeaButton slug={path.slug} />}
      </header>

      <PathProgress verses={path.verses} />

      <div className="path-verses">
        {path.verses.map((id, index) => {
          const verse = viewOf(id);
          const next = path.verses[index + 1];
          return (
            <CountWhenRead key={id} id={id}>
              <p className="path-verse-head">
                <span className="path-step">
                  {index + 1} of {path.verses.length}
                </span>
                <a href={`/chapters/${verse.chapter}#${verse.number}`}>Verse {id}</a>
                <span className="small">{verse.speaker}</span>
              </p>
              <div className="path-verse-text">
                <VerseText verse={verse} showNumber={false} />
              </div>
              <VerseLayers verse={verse} showSource={false} />
              <a className="path-next" href={next ? `#v${next}` : "#path-end"}>
                {next ? `Next verse, ${next}` : "See where this leads"}
              </a>
            </CountWhenRead>
          );
        })}
      </div>

      <footer className="path-end" id="path-end">
        <PathEnd verses={path.verses} kind={isQuestion ? "question" : "idea"} />
        {isQuestion && path.lesson && (
          <p>
            There’s also a guided lesson on this: <a href={path.lesson.href}>{path.lesson.title}</a>, about three
            minutes.
          </p>
        )}
        {ideas.length > 0 && (
          <>
            <p className="small">{isQuestion ? "The ideas behind these verses" : "Ideas this one connects to"}</p>
            <ul className="idea-cards">
              {ideas.map((idea) => (
                <li key={idea.slug}>
                  <a href={`/explore/${idea.slug}`}>
                    <Emblem name={idea.mark} size={36} />
                    <strong>{idea.title}</strong>
                    <span>{idea.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        <NextPath slug={path.slug} />
        <p className="small">
          You can stop here, or <a href="/explore">go back to Explore</a>.
        </p>
      </footer>
    </main>
  );
}
