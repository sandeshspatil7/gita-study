// The "Fear of failure" box, at the address "/fear-of-failure".
// This part runs once, when the site is built. It picks five verses out of the big data file,
// so the reader's phone downloads those five and not the whole Gita.

import type { Metadata } from "next";
import { Lessons, type LessonVerse } from "../../components/Lessons.tsx";
import sources from "../../data/sources.json";
import { themes, writtenBoxes } from "../../data/themes.ts";
import { fearOfFailure } from "../../data/topics/fear-of-failure.ts";
import verses from "../../data/verses.json";
import type { VerseRecord } from "../../scripts/verse-record.ts";

export const metadata: Metadata = {
  title: "Fear of failure | Bhagavad Gita study site",
  description: "Five short lessons from the Bhagavad Gita on the fear of failing.",
};

function lessonVerse(id: string): LessonVerse {
  const record = (verses as VerseRecord[]).find((verse) => verse.id === id);
  const besant = record?.translations.find((translation) => translation.source === "besant-1922");
  if (!record || !besant || record.words.status !== "done") {
    throw new Error(`Verse ${id} is not ready for a lesson`);
  }
  // Leave out "The Blessed Lord said", so the screen shows the verse alone.
  const withoutSpeaker = (text: string) => text.split("\n").slice(-2);
  return {
    id,
    lines: withoutSpeaker(record.sanskrit.text),
    iast: withoutSpeaker(record.iast.text).join("\n"),
    besant: { text: besant.text, link: sources["besant-1922"].link },
    words: { page: record.words.page, link: sources["besant-das-1905"].link },
    chunks: record.words.chunks,
  };
}

export default function FearOfFailurePage() {
  const theme = themes.find((t) => writtenBoxes(t).includes(fearOfFailure))!;
  return (
    <Lessons
      topic={fearOfFailure}
      theme={{ href: `/themes/${theme.slug}`, title: theme.title }}
      verses={fearOfFailure.lessons.map((lesson) => lessonVerse(lesson.verse))}
    />
  );
}
