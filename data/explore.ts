// Ways into the Gita that don't need a chapter number: a question from life, or one of its big ideas.
// Each one is a short path of real verses, checked against Besant's English. The lines here are ours, and the
// site labels them as ours. They say where to look, never what the Gita promises.

export type Concept = {
  slug: string;
  title: string;
  line: string; // what the idea is about, in one plain sentence of ours
  mark: string; // drawing from Emblem.tsx
  verses: string[];
  related: string[]; // other concepts it connects to
};

export type Question = {
  slug: string;
  question: string;
  line: string; // why these verses, in our words
  mark: string;
  verses: string[];
  concepts: string[];
  lesson?: { href: string; title: string }; // a guided lesson on the same idea, where one exists
};

export const concepts: Concept[] = [
  {
    slug: "karma-and-action",
    title: "Karma and action",
    line: "What it means to act, and why the Gita says nobody can simply stop.",
    mark: "chapter-3",
    verses: ["3.5", "3.8", "2.47", "3.19", "4.18"],
    related: ["attachment-and-expectations", "dharma-and-responsibility", "equanimity"],
  },
  {
    slug: "dharma-and-responsibility",
    title: "Dharma and responsibility",
    line: "Your own duty, and why the Gita weighs it above someone else’s done well.",
    mark: "chapter-1",
    verses: ["2.31", "2.33", "3.35", "18.45", "18.47"],
    related: ["karma-and-action", "self-knowledge"],
  },
  {
    slug: "attachment-and-expectations",
    title: "Attachment and expectations",
    line: "Giving the work everything, without holding on to what it brings.",
    mark: "chapter-5",
    verses: ["2.47", "2.48", "4.20", "5.10"],
    related: ["karma-and-action", "equanimity", "desire-and-discipline"],
  },
  {
    slug: "equanimity",
    title: "Equanimity",
    line: "Staying steady through pleasure and pain, gain and loss, praise and blame.",
    mark: "chapter-2",
    verses: ["2.14", "2.38", "2.56", "6.7", "12.18"],
    related: ["attachment-and-expectations", "karma-and-action", "the-nature-of-the-mind", "self-knowledge"],
  },
  {
    slug: "the-nature-of-the-mind",
    title: "The nature of the mind",
    line: "A mind as restless as the wind, and how the Gita says it can be steadied.",
    mark: "chapter-6",
    verses: ["6.5", "6.6", "6.26", "6.34", "6.35"],
    related: ["desire-and-discipline", "equanimity"],
  },
  {
    slug: "self-knowledge",
    title: "Self-knowledge",
    line: "The one who lives in the body, and what the Gita says does not end.",
    mark: "chapter-13",
    verses: ["2.13", "2.20", "2.22", "13.2", "6.29"],
    related: ["equanimity", "dharma-and-responsibility"],
  },
  {
    slug: "desire-and-discipline",
    title: "Desire and discipline",
    line: "How wanting turns into anger and confusion, step by step, and what holds it back.",
    mark: "chapter-4",
    verses: ["2.62", "2.63", "3.37", "3.43", "16.21"],
    related: ["the-nature-of-the-mind", "attachment-and-expectations"],
  },
];

export const questions: Question[] = [
  {
    slug: "restless-mind",
    question: "When my mind feels restless",
    line: "Arjuna says it himself: the mind is as hard to hold as the wind. Krishna doesn’t argue. He tells him how it can be steadied.",
    mark: "chapter-6",
    verses: ["6.34", "6.35", "6.26"],
    concepts: ["the-nature-of-the-mind"],
  },
  {
    slug: "difficult-decision",
    question: "When I am facing a difficult decision",
    line: "The Gita begins with a man who can’t decide, and ends with Krishna telling him to reflect fully, then choose.",
    mark: "chapter-16",
    verses: ["2.7", "3.35", "18.63"],
    concepts: ["dharma-and-responsibility"],
  },
  {
    slug: "worry-about-outcomes",
    question: "When I worry too much about outcomes",
    line: "Three verses on doing the work fully and letting the result go, including the Gita’s best-known line.",
    mark: "work-and-purpose",
    verses: ["2.47", "2.48", "4.20"],
    concepts: ["attachment-and-expectations", "karma-and-action"],
    lesson: { href: "/fear-of-failure#1-situation", title: "Fear of failure" },
  },
  {
    slug: "expectations",
    question: "When I struggle with expectations",
    line: "On things that come and go, and on a mind that stays still while they do.",
    mark: "chapter-2",
    verses: ["2.14", "2.56", "2.70"],
    concepts: ["equanimity", "desire-and-discipline"],
  },
  {
    slug: "purpose",
    question: "When I am trying to understand my purpose",
    line: "The Gita’s word for this is svadharma, your own duty, and it says yours matters even when you do it imperfectly.",
    mark: "chapter-18",
    verses: ["3.35", "18.45", "3.8"],
    concepts: ["dharma-and-responsibility", "karma-and-action"],
  },
  {
    slug: "understand-the-gita",
    question: "When I want to understand the Bhagavad Gita",
    line: "Start with the scene: a blind king asks what happened, a warrior puts down his bow, and a conversation begins.",
    mark: "book",
    verses: ["1.1", "1.47", "2.7", "2.11"],
    concepts: ["self-knowledge"],
  },
];

// Concepts that share an edge on the map. Each pair is listed once.
export const links: [string, string][] = concepts.flatMap((concept) =>
  concept.related
    .filter((other) => concept.slug < other)
    .map((other): [string, string] => [concept.slug, other]),
);

export const conceptsOf = (verse: string) => concepts.filter((concept) => concept.verses.includes(verse));
export const findPath = (slug: string) =>
  questions.find((q) => q.slug === slug) ?? concepts.find((c) => c.slug === slug);

// One optional question to think about, the same one for the same verse each time.
const reflections = [
  "Have you experienced something like this?",
  "What do you think this teaching is trying to say?",
  "Is there a part of this idea you find hard to agree with?",
  "Where could this idea matter in your everyday life?",
];
export function reflectionFor(id: string) {
  const [chapter, verse] = id.split(".").map(Number);
  return reflections[(chapter * 7 + verse) % reflections.length];
}
