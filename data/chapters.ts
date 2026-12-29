// The 18 chapters, in order, in our own words.
// Each name is taken from a verse inside that chapter, given in nameFrom. The names are drafts until Sandesh has checked them.
// line says what happens in the chapter.

export type Chapter = { name: string; nameFrom: string; line: string };

export const chapters: Chapter[] = [
  {
    name: "Arjuna puts down his bow",
    nameFrom: "1.47",
    line: "Arjuna sees his own family across the battlefield and can’t fight.",
  },
  {
    name: "The steady mind",
    nameFrom: "2.55",
    line: "Krishna starts to answer: what lasts, and how to act without clinging.",
  },
  { name: "Nobody can stop acting", nameFrom: "3.5", line: "Why doing nothing isn’t the way out." },
  { name: "The fire of wisdom", nameFrom: "4.37", line: "How knowing changes what your actions do to you." },
  { name: "The lotus leaf", nameFrom: "5.10", line: "Walk away from work, or work without clinging?" },
  {
    name: "A lamp with no wind",
    nameFrom: "6.19",
    line: "How to sit, how to meditate, and what to do with a mind that won’t stay still.",
  },
  { name: "Pearls on a string", nameFrom: "7.7", line: "Krishna begins to say who he is." },
  { name: "The last thought", nameFrom: "8.6", line: "What to remember at the end of life, and where it leads." },
  { name: "A leaf, a flower, a fruit", nameFrom: "9.26", line: "What Krishna calls the kingly secret." },
  {
    name: "A fragment of his splendour",
    nameFrom: "10.41",
    line: "Where to see Krishna in the world, from the sun to the letter A.",
  },
  {
    name: "A thousand suns",
    nameFrom: "11.12",
    line: "Arjuna asks to see Krishna’s divine form. It fills him with awe and fear.",
  },
  { name: "Dear to Krishna", nameFrom: "12.14", line: "What devotion looks like, and who Krishna calls dear." },
  { name: "The field and its knower", nameFrom: "13.2", line: "Telling the body apart from the one who knows it." },
  { name: "Harmony, motion, inertia", nameFrom: "14.5", line: "Three qualities that pull at everyone." },
  { name: "Roots above, branches below", nameFrom: "15.1", line: "An upside-down tree, and what lies beyond it." },
  { name: "Two natures", nameFrom: "16.6", line: "Two sets of qualities, and where each one leads." },
  { name: "You are your faith", nameFrom: "17.3", line: "Three kinds of faith, seen in food, worship and giving." },
  { name: "Do as you choose", nameFrom: "18.63", line: "Krishna ties it together, and Arjuna makes up his mind." },
];
