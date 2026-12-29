"use client";

// Runs the lessons of one topic, one screen at a time:
// situation → reply → verse → meaning → again → done
// "again" is the same verse with no help, so the reader finds they can read it now.
//
// The address remembers the screen, like /fear-of-failure#2-verse,
// so the phone's back button and our own Back both go back one screen.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Topic } from "../data/topics/topic.ts";
import { conceptsOf } from "../data/explore.ts";
import { newlyDiscovered } from "../lib/exploration.ts";
import { finishLesson, rememberPlace, useProgress, useSaved } from "../lib/progress.ts";
import { Emblem } from "./Emblem.tsx";
import type { Chunk } from "../scripts/verse-record.ts";
import { GoDeeper } from "./GoDeeper.tsx";
import { Panel } from "./Panels.tsx";
import { StartOver } from "./StartOver.tsx";
import { TapWords } from "./TapWords.tsx";
import type { Level } from "./TopBar.tsx";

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

// What the reader sees as the name of each step. The reply is still part of the situation.
const STEP_NAMES: Record<Step, string> = {
  situation: "Step 1 of 4: The situation",
  reply: "Step 1 of 4: The situation",
  verse: "Step 2 of 4: The verse",
  meaning: "Step 3 of 4: What it means",
  again: "Step 4 of 4: Read it again",
  done: "Lesson finished",
};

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

// [2, 5, 6] becomes "chapters 2, 5 and 6".
function nameChapters(chapters: number[]): string {
  if (chapters.length === 1) return `chapter ${chapters[0]}`;
  return `chapters ${chapters.slice(0, -1).join(", ")} and ${chapters.at(-1)}`;
}

type Props = { topic: Topic; theme: Level; verses: LessonVerse[] };

export function Lessons({ topic, theme, verses }: Props) {
  const router = useRouter();
  const total = topic.lessons.length;
  const place = usePlace(total);
  const { current } = place;
  const lesson = topic.lessons[current - 1];
  const verse = verses[current - 1];
  const { isDone } = useProgress(topic.slug);
  const saved = useSaved();
  const { seen } = saved;

  // What the reader chose, by lesson number. Only needed until the page is closed.
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [marks, setMarks] = useState<Record<number, number[]>>({}); // the words they tapped
  const pick = lesson.picks[picks[current]];
  const marked = marks[current] ?? [];

  // After a refresh there is no pick to reply to, so ask again.
  let step = place.step;
  if (step === "reply" && !pick) step = "situation";
  if (step === "done" && !isDone(current)) step = "again";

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

  function tapWord(word: number) {
    setMarks({ ...marks, [current]: marked.includes(word) ? marked.filter((w) => w !== word) : [...marked, word] });
  }

  function finish() {
    finishLesson(topic.slug, current, verse.id);
    goTo(current, "done");
  }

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
  // The chapters these finished lessons came from, such as [2, 5, 6].
  const chaptersRead = [...new Set(numbers.filter(isDone).map((n) => Number(verses[n - 1].id.split(".")[0])))].sort(
    (a, b) => a - b,
  );
  // The next unfinished lesson, or simply the next one when rereading a finished topic.
  const next = allDone
    ? numbers.find((n) => n > current)
    : (numbers.find((n) => n > current && !isDone(n)) ?? numbers.find((n) => !isDone(n)));

  const sanskrit = (
    <p className="sanskrit" lang="sa">
      {verse.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </p>
  );

  return (
    <main className="page lesson" data-step={step}>
      <div className="lesson-moves">
        <button type="button" className="back" onClick={goBack}>
          Back
        </button>
        <p className="small">
          {topic.title}, lesson {current} of {total}
          <br />
          {STEP_NAMES[step]}
        </p>
        {/* Each number opens its own lesson, in any order. */}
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
      {/* The line grows with each step, and is whole when the lesson is finished. */}
      <div className={`line step-${step}`} aria-hidden="true" />

      <section key={screen} className="lesson-step">
        {step === "situation" && (
          <>
            <div className="leaf">
              <h1 ref={heading} tabIndex={-1}>
                {lesson.situation}
              </h1>
            </div>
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
            <div className="leaf">
              <h1 ref={heading} tabIndex={-1}>
                {pick.reply}
              </h1>
            </div>
            <div>
              <button type="button" className="main-button" onClick={() => goTo(current, "verse")}>
                See what Krishna says
              </button>
            </div>
          </>
        )}

        {step === "verse" && (
          <>
            <div className="lotus">
              <p>Arjuna can’t bring himself to fight. Krishna, his charioteer, is answering him.</p>
              <h1 ref={heading} tabIndex={-1} className="only-for-screen-readers">
                Verse {verse.id}
              </h1>
              {sanskrit}
            </div>
            <div>
              <p className="ask">Tap the words that stand out to you.</p>
              <TapWords text={verse.besant.text} marked={marked} onTap={tapWord} />
              <p className="small">Verse {verse.id}, in Annie Besant’s English</p>
              <button type="button" className="main-button" onClick={() => goTo(current, "meaning")}>
                Show me what it means
              </button>
            </div>
          </>
        )}

        {step === "meaning" && (
          <>
            <div className="lotus">
              {sanskrit}
              <TapWords text={verse.besant.text} marked={marked} />
            </div>
            <div>
              <div className="ours leaf">
                <p className="small">Verse {verse.id}, in our words</p>
                <h1 ref={heading} tabIndex={-1}>
                  {lesson.meaning.lead}
                </h1>
                <p>{lesson.meaning.rest}</p>
                {lesson.honestNote && <p className="small">{lesson.honestNote}</p>}
              </div>
              <GoDeeper lesson={lesson} verse={verse} />
              <button type="button" className="main-button" onClick={() => goTo(current, "again")}>
                Read the verse again
              </button>
            </div>
          </>
        )}

        {step === "again" && (
          <>
            <div className="lotus">
              <h1 ref={heading} tabIndex={-1}>
                Read it once more, on your own.
              </h1>
              {sanskrit}
            </div>
            <div>
              <p className="english">{verse.besant.text}</p>
              <button type="button" className="main-button" onClick={finish}>
                I’ve read it
              </button>
            </div>
          </>
        )}

        {step === "done" && (
          <>
            <div className="lotus">
              <h1 ref={heading} tabIndex={-1}>
                You’ve read from {nameChapters(chaptersRead)} of the Gita.
              </h1>
              <p>{allDone ? topic.closing : `${doneCount} of ${total} lessons done.`}</p>
              <p className="collected-note">
                Verse {verse.id} is one of your verses now. You’ve read {seen.length} of the Gita’s 701.
              </p>
              <DoneMoment chapter={Number(verse.id.split(".")[0])} verse={verse.id} fresh={newlyDiscovered(saved.seen, verse.id)} />
            </div>
            <div>
              <div className="buttons">
                {next ? (
                  <button type="button" className="main-button" onClick={() => goTo(next, "situation")}>
                    Next lesson
                  </button>
                ) : (
                  <a href={`/chapters/${verse.id.replace(".", "#")}`} className="main-button">
                    Read on in chapter {verse.id.split(".")[0]}
                  </a>
                )}
                <Link href="/" className="other-button">
                  Done for today
                </Link>
              </div>
              <a className="text-link" href={`/chapters/${verse.id.replace(".", "#")}`}>
                Read {verse.id} in its chapter
              </a>
              {allDone && (
                <StartOver
                  slug={topic.slug}
                  title={topic.title}
                  onDone={() => {
                    setPicks({});
                    setMarks({});
                    goTo(1, "situation");
                  }}
                />
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

// The end of a lesson: the chapter's mark draws itself in, with the ideas this verse belongs to.
// It offers somewhere to go next and never asks for it.
function DoneMoment({ chapter, verse, fresh }: { chapter: number; verse: string; fresh: ReturnType<typeof newlyDiscovered> }) {
  const ideas = conceptsOf(verse);
  const freshSlugs = new Set(fresh.map((c) => c.slug));
  const next = ideas.flatMap((c) => c.verses).find((id) => id !== verse);
  return (
    <div className="done-moment">
      <span className="done-ring">
        <Emblem name={`chapter-${chapter}`} size={56} />
      </span>
      {ideas.length > 0 && (
        <ul className="done-marks" aria-label="Ideas this verse belongs to">
          {ideas.map((idea) => (
            <li key={idea.slug}>
              <a href={`/explore/${idea.slug}`}>
                <Emblem name={idea.mark} size={28} />
                <span>
                  <strong>{idea.title}</strong>
                  <span className="small">
                    {freshSlugs.has(idea.slug) ? "A new idea on your trail" : "Another perspective on this idea"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {next && (
        <p className="small done-next">
          There’s a related teaching in{" "}
          <a href={`/chapters/${next.replace(".", "#")}`}>verse {next}</a>, if you’d like to read on.
        </p>
      )}
    </div>
  );
}
