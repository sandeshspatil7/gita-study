// Where the Gita moves from one subject to the next, so a chapter can be read in parts.
// The titles and lines are ours, and still a draft. Only chapter 2 is split so far.

export type Passage = { from: number; to: number; title: string; line: string };

export const passages: Record<number, Passage[]> = {
  2: [
    { from: 1, to: 3, title: "Krishna’s first words", line: "Arjuna is in tears. Krishna tells him to stand up." },
    {
      from: 4,
      to: 10,
      title: "Arjuna asks for help",
      line: "He can’t see how fighting people he reveres could be right. He asks Krishna to teach him, and falls silent.",
    },
    { from: 11, to: 30, title: "What never dies", line: "Krishna starts with grief. Bodies end, he says. The one living in them does not." },
    {
      from: 31,
      to: 38,
      title: "A warrior’s duty",
      line: "Krishna speaks to Arjuna as a warrior, about duty and honour in this war.",
    },
    { from: 39, to: 53, title: "Acting without clinging", line: "How to act fully without holding on to what the action brings." },
    {
      from: 54,
      to: 72,
      title: "What a steady person is like",
      line: "Arjuna asks how such a person speaks, sits and walks. Krishna answers to the end of the chapter.",
    },
  ],
};
