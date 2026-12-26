// The words of the home page. No jokes here: this is a holy book.
// Krishna and Arjuna only ever speak lines from the Gita.
// scripts/pages.test.ts checks that each quote is in our verse data, letter for letter.

export const arjunaSays = { verse: "1.30", words: "I am not able to stand, my mind is whirling" };

export const krishnaSays = { verse: "2.47", words: "Thy business is with the action only, never with its fruits" };

type Start = { href: string; title: string; words: string };

export const starts: Start[] = [
  { href: "/fear-of-failure", title: "Fear of failure", words: "Results tomorrow? Five short lessons for tonight." },
  { href: "/themes", title: "What’s on your mind?", words: "Start from real life. We’re adding topics one by one." },
  { href: "/chapters", title: "Chapter by chapter", words: "The whole book, in order, at your pace." },
  { href: "/chapters/11", title: "The great vision", words: "Arjuna asks to see Krishna’s divine form." },
  {
    href: "/chapters/6/34",
    title: "Can’t focus?",
    words: "Arjuna says his mind is as hard to hold as the wind. Krishna answers.",
  },
];
