// The words of the home page: the story in five pictures, and the places to start.
// Our own telling. The numbers are the verses each part comes from.

import { bow, lamp, lotus, type Picture } from "../pictures.tsx";
import { book, chariot, conch, matchbox, phone, suns, talk, wind } from "./art.tsx";

type Panel = { picture: Picture; ink: string; words: string; from?: string };

export const story: Panel[] = [
  {
    picture: conch,
    ink: "ink-a",
    words: "Two armies, one field. The conches are blowing. Arjuna, a star archer, is about to go in.",
    from: "1.14",
  },
  {
    picture: bow,
    ink: "ink-b",
    words: "Then he sees who he’d be fighting: uncles, teachers, cousins. His mouth goes dry. He drops his bow and sits down.",
    from: "1.26 to 1.47",
  },
  {
    picture: chariot,
    ink: "ink-c",
    words: "The friend driving his chariot is Krishna, who turns out to be far more than a friend.",
    from: "11.41",
  },
  {
    picture: talk,
    ink: "ink-d",
    words: "So they talk. Fear, work, anger, devotion, death. That talk is the Gita: 18 chapters, 701 verses.",
  },
  {
    picture: phone,
    ink: "ink-a",
    words: "You have placements, a family group chat and 14 open tabs. Turns out it’s still a useful talk.",
  },
];

type Start = { href: string; picture: Picture; ink: string; title: string; words: string };

export const starts: Start[] = [
  {
    href: "/fear-of-failure",
    picture: lotus,
    ink: "ink-a",
    title: "Fear of failure",
    words: "Results tomorrow? Five short lessons for tonight.",
  },
  {
    href: "/themes",
    picture: lamp,
    ink: "ink-c",
    title: "What’s on your mind?",
    words: "Start from real life. We’re filling these boxes one by one.",
  },
  {
    href: "/chapters",
    picture: book,
    ink: "ink-b",
    title: "Chapter by chapter",
    words: "The whole book, in order, at your pace.",
  },
  {
    href: "/chapters/11",
    picture: suns,
    ink: "ink-d",
    title: "Skip to the big scene",
    words: "Arjuna asks to see everything. It terrifies him.",
  },
  {
    href: "/chapters/6/34",
    picture: wind,
    ink: "ink-b",
    title: "Can’t focus?",
    words: "Arjuna says his mind is as hard to hold as the wind. Same.",
  },
];

export const surprise = {
  picture: matchbox,
  ink: "ink-a",
  title: "Surprise me",
  words: "Any one of 701 verses. Could be about life. Could be a roll call of warriors.",
};
