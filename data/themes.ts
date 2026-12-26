// The five broader themes and their 28 topics. The grouping is ours, not the Gita's.
// A topic can be opened once its lessons are written and reviewed. Then it gets a `box`.

import { fearOfFailure } from "./topics/fear-of-failure.ts";
import type { Topic } from "./topics/topic.ts";

export type Theme = {
  slug: string; // the address: /themes/work-and-purpose
  title: string;
  colour: "yellow" | "red" | "navy" | "paper" | "teal";
  topics: { title: string; box?: Topic }[];
};

const notWrittenYet = (...titles: string[]) => titles.map((title) => ({ title }));

export const themes: Theme[] = [
  {
    slug: "my-mind",
    title: "My mind",
    colour: "yellow",
    topics: notWrittenYet(
      "Anger",
      "Restless mind",
      "Cravings and habits",
      "Guilt",
      "Self-doubt",
      "Easy now or good later",
    ),
  },
  {
    slug: "work-and-purpose",
    title: "Work and purpose",
    colour: "red",
    topics: [
      { title: fearOfFailure.title, box: fearOfFailure },
      ...notWrittenYet(
        "Burnout",
        "Finding my purpose",
        "Work and life balance",
        "Leading when it’s unclear",
        "Can’t decide",
        "Starting over",
        "Duty against attachment",
      ),
    ],
  },
  {
    slug: "people-around-me",
    title: "People around me",
    colour: "navy",
    topics: notWrittenYet(
      "Unfair people",
      "Comparison and envy",
      "Criticism and praise",
      "Loneliness",
      "Pride after success",
    ),
  },
  {
    slug: "loss-and-change",
    title: "Loss and change",
    colour: "paper",
    topics: notWrittenYet("Losing someone", "Fear of death"),
  },
  {
    slug: "the-big-questions",
    title: "The big questions",
    colour: "teal",
    topics: notWrittenYet(
      "Doubting my faith",
      "Who am I really",
      "What is God",
      "How do I meditate",
      "What is devotion",
      "Why are people so different",
      "What kind of person should I become",
    ),
  },
];

export const writtenBoxes = (theme: Theme): Topic[] => theme.topics.flatMap((topic) => topic.box ?? []);
