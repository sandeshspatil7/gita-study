"use client";

// Runs the lessons of one box, one screen at a time:
// situation → reply → verse → (strike) → meaning → again → done
//
// The address remembers the screen, like /fear-of-failure#2-verse,
// so the phone's back button goes back one screen instead of leaving the lesson.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Topic } from "../data/topics/topic.ts";
import { lightMatch, rememberPlace, useProgress } from "../lib/progress.ts";
import type { Chunk } from "../scripts/verse-record.ts";
import { GoDeeper } from "./GoDeeper.tsx";
import { Label } from "./Label.tsx";
import { Match } from "./Match.tsx";
import { lotus } from "./pictures.tsx";
import { Striker } from "./Striker.tsx";
import { ThemeButton } from "./ThemeButton.tsx";

// Only the parts of a verse record that a lesson shows.
export type LessonVerse = {
  id: string;
  lines: string[];
  iast: string;
  besant: { text: string; link: string };
  words: { page: number; link: string };
  chunks: Chunk[];
};

const STEPS = ["situation", "reply", "verse", "meaning", "again", "done"] as const;
type Step = (typeof STEPS)[number];

function goTo(match: number, step: Step) {
  window.location.hash = `${match}-${step}`;
}

function subscribeToAddress(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

// Reads "#2-verse" from the address. Anything unexpected starts at the first situation.
function usePlace(total: number): { match: number; step: Step } {
  const hash = useSyncExternalStore(
    subscribeToAddress,
    () => window.location.hash,
    () => "",
  );
  const [number, name] = hash.slice(1).split("-");
  const match = Number(number);
  const step = STEPS.find((s) => s === name);
  if (!Number.isInteger(match) || match < 1 || match > total) return { match: 1, step: "situation" };
  return { match, step: step ?? "situation" };
}

const AGAIN = {
  same: { say: "Same pick", reply: "Fair. It’s one verse, not a magic switch." },
  changed: { say: "Changed my mind", reply: "Good. That’s the match doing its job." },
};

export function Lessons({ topic, verses }: { topic: Topic; verses: LessonVerse[] }) {
  const total = topic.lessons.length;
  const place = usePlace(total);
  const { match } = place;
  const lesson = topic.lessons[match - 1];
  const verse = verses[match - 1];
  const { isLit } = useProgress(topic.slug);

  // What the reader chose, by match number. Only needed until the page is closed.
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [answers, setAnswers] = useState<Record<number, keyof typeof AGAIN>>({});
  const [justStruck, setJustStruck] = useState(false);
  const pick = lesson.picks[picks[match]];
  const answer = AGAIN[answers[match]];

  // After a refresh there is no pick to reply to, so ask again.
  let step = place.step;
  if (step === "reply" && !pick) step = "situation";
  if (step === "done" && !answer) step = "again";

  // On each new screen, start at the top and tell screen readers what is new.
  const heading = useRef<HTMLHeadingElement>(null);
  const screen = `${match}-${step}`;
  const lastScreen = useRef(screen);
  useEffect(() => {
    if (lastScreen.current === screen) return;
    lastScreen.current = screen;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [screen]);

  // The home page offers to continue from here.
  useEffect(() => rememberPlace(`box:${topic.slug}`), [topic.slug]);

  const onLit = useCallback(() => {
    lightMatch(topic.slug, match);
    setJustStruck(true);
    goTo(match, "meaning");
  }, [topic.slug, match]);

  const numbers = topic.lessons.map((_, i) => i + 1);
  const litCount = numbers.filter(isLit).length;
  const allLit = litCount === total;
  // The next unlit match, or simply the next one when rereading a finished box.
  const next = allLit
    ? numbers.find((n) => n > match)
    : (numbers.find((n) => n > match && !isLit(n)) ?? numbers.find((n) => !isLit(n)));

  return (
    <main className="lesson" data-step={step}>
      <header className="lesson-top">
        <Link href="/">Close the box</Link>
        <div className="lesson-matches" role="img" aria-label={`Match ${match} of ${total}, ${litCount} lit`}>
          {numbers.map((n) => (
            <span key={n} className={n === match ? "now" : undefined}>
              <Match lit={isLit(n)} flame={n === match && step === "meaning"} />
            </span>
          ))}
        </div>
        <ThemeButton />
      </header>

      {/* On a laptop this side stays put. On a phone it only shows on the verse screen. */}
      <section className="lesson-art">
        <Label title={topic.title} band={`गीता ${verse.id}`} picture={lotus} width={420} height={360} />
        {step !== "situation" && step !== "reply" && (
          <p className="sanskrit" lang="sa">
            {verse.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        )}
      </section>

      <section key={screen} className={step === "meaning" && justStruck ? "lesson-side catching-light" : "lesson-side"}>
        {step === "situation" && (
          <>
            <h1 ref={heading} tabIndex={-1}>
              {lesson.situation}
            </h1>
            <div className="choices">
              {lesson.picks.map((option, i) => (
                <button
                  key={option.say}
                  type="button"
                  className="choice"
                  onClick={() => {
                    setPicks({ ...picks, [match]: i });
                    goTo(match, "reply");
                  }}
                >
                  {option.say}
                </button>
              ))}
            </div>
          </>
        )}

        {step === "reply" && (
          <>
            <h1 ref={heading} tabIndex={-1}>
              {pick.reply}
            </h1>
            <button type="button" className="main-button" onClick={() => goTo(match, "verse")}>
              See what Krishna says
            </button>
          </>
        )}

        {step === "verse" && (
          <>
            <h1 ref={heading} tabIndex={-1} className="only-for-screen-readers">
              Verse {verse.id}
            </h1>
            <Striker onLit={onLit} />
          </>
        )}

        {step === "meaning" && (
          <>
            <h1 ref={heading} tabIndex={-1}>
              {lesson.meaning.lead}
            </h1>
            <p className="rest">{lesson.meaning.rest}</p>
            {lesson.honestNote && <p className="honest-note">{lesson.honestNote}</p>}
            <p className="small">Verse {verse.id}, in our words</p>
            <GoDeeper lesson={lesson} verse={verse} />
            <button type="button" className="main-button" onClick={() => goTo(match, "again")}>
              Next
            </button>
          </>
        )}

        {step === "again" && (
          <>
            <h1 ref={heading} tabIndex={-1}>
              Would you still pick the same?
            </h1>
            {pick && <p className="your-pick">{pick.say}</p>}
            <div className="choices">
              {(["same", "changed"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="choice"
                  onClick={() => {
                    setAnswers({ ...answers, [match]: key });
                    goTo(match, "done");
                  }}
                >
                  {AGAIN[key].say}
                </button>
              ))}
            </div>
          </>
        )}

        {step === "done" && (
          <>
            <h1 ref={heading} tabIndex={-1}>
              {answer.reply}
            </h1>
            <p className="rest">
              {!allLit
                ? `${litCount} ${litCount === 1 ? "match" : "matches"} lit, ${total - litCount} to go.`
                : next
                  ? "All five matches are lit."
                  : topic.closing}
            </p>
            <Link className="text-link" href={`/chapters/${verse.id.replace(".", "/")}`}>
              Read {verse.id} in its chapter
            </Link>
            {next ? (
              <button
                type="button"
                className="main-button"
                onClick={() => {
                  setJustStruck(false);
                  goTo(next, "situation");
                }}
              >
                Next match
              </button>
            ) : (
              <Link href="/" className="main-button">
                Close the box
              </Link>
            )}
          </>
        )}
      </section>
    </main>
  );
}
