"use client";

// Runs the lessons of one topic, one screen at a time:
// situation → reply → verse → (Krishna turns blue) → meaning → again → done
//
// The address remembers the screen, like /fear-of-failure#2-verse,
// so the phone's back button and our own Back both go back one screen.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Topic } from "../data/topics/topic.ts";
import { finishLesson, rememberPlace, useProgress } from "../lib/progress.ts";
import type { Chunk } from "../scripts/verse-record.ts";
import { Art } from "./Art.tsx";
import { GoDeeper } from "./GoDeeper.tsx";
import { Panel } from "./Panels.tsx";
import { StartOver } from "./StartOver.tsx";
import { type Level, TopBar } from "./TopBar.tsx";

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

function goTo(current: number, step: Step) {
  window.location.hash = `${current}-${step}`;
}

// True when the page before this one was also ours, so going back stays on the site.
// Browsers without the Navigation API only tell us which page linked here.
function cameFromOurSite(): boolean {
  const { navigation } = window as { navigation?: { canGoBack: boolean } };
  return navigation ? navigation.canGoBack : document.referrer.startsWith(window.location.origin);
}

function subscribeToAddress(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

// Reads "#2-verse" from the address. Anything unexpected starts at the first situation.
function usePlace(total: number): { current: number; step: Step } {
  const hash = useSyncExternalStore(
    subscribeToAddress,
    () => window.location.hash,
    () => "",
  );
  const [number, name] = hash.slice(1).split("-");
  const current = Number(number);
  const step = STEPS.find((s) => s === name);
  if (!Number.isInteger(current) || current < 1 || current > total) return { current: 1, step: "situation" };
  return { current, step: step ?? "situation" };
}

const AGAIN = {
  same: { say: "Same pick", reply: "That’s fine. A verse like this can take time to sink in." },
  changed: { say: "Changed my mind", reply: "Good. Hold on to what changed it." },
};

type Props = { topic: Topic; theme: Level; verses: LessonVerse[] };

export function Lessons({ topic, theme, verses }: Props) {
  const router = useRouter();
  const total = topic.lessons.length;
  const place = usePlace(total);
  const { current } = place;
  const lesson = topic.lessons[current - 1];
  const verse = verses[current - 1];
  const { isDone } = useProgress(topic.slug);

  // What the reader chose, by lesson number. Only needed until the page is closed.
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [answers, setAnswers] = useState<Record<number, keyof typeof AGAIN>>({});
  const pick = lesson.picks[picks[current]];
  const answer = AGAIN[answers[current]];

  // After a refresh there is no pick to reply to, so ask again.
  let step = place.step;
  if (step === "reply" && !pick) step = "situation";
  if (step === "done" && !answer) step = "again";

  // On each new screen, start at the top and tell screen readers what is new.
  const heading = useRef<HTMLHeadingElement>(null);
  const screen = `${current}-${step}`;
  const lastScreen = useRef(screen);
  useEffect(() => {
    if (lastScreen.current === screen) return;
    lastScreen.current = screen;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [screen]);

  // The home page offers to continue from here.
  useEffect(() => rememberPlace(`box:${topic.slug}`), [topic.slug]);

  function showMeaning() {
    finishLesson(topic.slug, current);
    goTo(current, "meaning");
  }

  const krishnaSpeaks = step !== "situation" && step !== "reply";
  const inColour = krishnaSpeaks && step !== "verse";

  // Back does what the browser's button does. Someone who opened a shared link has nothing
  // to go back to, so they get the screen before this one, or the theme.
  function goBack() {
    const before = STEPS[STEPS.indexOf(step) - 1];
    if (cameFromOurSite()) window.history.back();
    else if (before) window.location.replace(`#${current}-${before}`);
    else router.replace(theme.href);
  }

  const numbers = topic.lessons.map((_, i) => i + 1);
  const doneCount = numbers.filter(isDone).length;
  const allDone = doneCount === total;
  // The next unfinished lesson, or simply the next one when rereading a finished topic.
  const next = allDone
    ? numbers.find((n) => n > current)
    : (numbers.find((n) => n > current && !isDone(n)) ?? numbers.find((n) => !isDone(n)));

  return (
    <main className="lesson" data-step={step}>
      <TopBar levels={[theme]}>
        <div className="lesson-moves">
          <button type="button" className="back" onClick={goBack}>
            Back
          </button>
          {/* Each panel opens its own lesson, in any order. */}
          <nav className="panels" aria-label="The five lessons">
            {numbers.map((n) => (
              <a
                key={n}
                href={`#${n}-situation`}
                aria-label={`Lesson ${n}${isDone(n) ? ", done" : ""}`}
                aria-current={n === current ? "step" : undefined}
              >
                <Panel done={isDone(n)} />
                <span>{n}</span>
              </a>
            ))}
          </nav>
        </div>
      </TopBar>

      {/* On a laptop this side stays put. On a phone it only shows on the verse screen. */}
      <section className={inColour ? "lesson-art in-colour" : "lesson-art"}>
        {krishnaSpeaks ? (
          <>
            <blockquote className="bubble">
              <p className="sanskrit" lang="sa">
                {verse.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <cite>Krishna to Arjuna, {verse.id}</cite>
            </blockquote>
            {/* The same picture twice. The blue one lies on top and fades in with the meaning. */}
            <div className="frame krishna">
              <Art name="krishna-ink" nightToo alt="Krishna, smiling, with one hand open as he explains." />
              <Art name="krishna-blue" nightToo alt="" className="blue" />
            </div>
          </>
        ) : (
          <div className="frame arjuna">
            <Art name="arjuna" alt="Arjuna, worn out, with his head in his hand." />
          </div>
        )}
      </section>

      <section key={screen} className="lesson-side">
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
                    setPicks({ ...picks, [current]: i });
                    goTo(current, "reply");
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
            <button type="button" className="main-button" onClick={() => goTo(current, "verse")}>
              See what Krishna says
            </button>
          </>
        )}

        {step === "verse" && (
          <>
            <h1 ref={heading} tabIndex={-1} className="only-for-screen-readers">
              Verse {verse.id}
            </h1>
            <button type="button" className="main-button" onClick={showMeaning}>
              Show me what it means
            </button>
          </>
        )}

        {step === "meaning" && (
          <>
            <div className="ours meaning">
              <h1 ref={heading} tabIndex={-1}>
                {lesson.meaning.lead}
              </h1>
              <p className="rest">{lesson.meaning.rest}</p>
              {lesson.honestNote && <p className="honest-note">{lesson.honestNote}</p>}
              <p className="small">Verse {verse.id}, in our words</p>
            </div>
            <GoDeeper lesson={lesson} verse={verse} />
            <button type="button" className="main-button" onClick={() => goTo(current, "again")}>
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
                    setAnswers({ ...answers, [current]: key });
                    goTo(current, "done");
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
              {!allDone
                ? `${doneCount} done, ${total - doneCount} to go.`
                : next
                  ? "All five lessons are done."
                  : topic.closing}
            </p>
            <Link className="text-link" href={`/chapters/${verse.id.replace(".", "/")}`}>
              Read {verse.id} in its chapter
            </Link>
            {allDone && (
              <StartOver
                slug={topic.slug}
                title={topic.title}
                onDone={() => {
                  setPicks({});
                  setAnswers({});
                  goTo(1, "situation");
                }}
              />
            )}
            {next ? (
              <button
                type="button"
                className="main-button"
                onClick={() => goTo(next, "situation")}
              >
                Next lesson
              </button>
            ) : (
              <Link href="/" className="main-button">
                Back to the start
              </Link>
            )}
          </>
        )}
      </section>
    </main>
  );
}
