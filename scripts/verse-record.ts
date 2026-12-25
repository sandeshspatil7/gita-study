// The shape of one verse record. Every verse on the site has exactly these boxes.

export type Speaker = "Krishna" | "Arjuna" | "Sanjaya" | "Dhritarashtra";

export type Status = "not started" | "no commentary exists" | "AI draft" | "reviewed" | "needs fixing";

// A chunk is what you see between two spaces in the verse. One chunk can hold several words.
// meaning is the book's own words. ourPlainLine is written by us, and the site must say so.
export type Word = { sanskrit: string; iast: string; splitsInto?: string; meaning: string; ourPlainLine?: string };
export type Chunk = { text: string; words: Word[] };

export type VerseRecord = {
  id: string; // "2.47", the permanent name
  chapter: number;
  verse: number;
  alsoNumbered: string | null; // the number in 700-verse editions, where it differs
  speaker: Speaker; // who is talking when the verse starts
  speakerChangesTo: Speaker | null; // set when someone else takes over partway
  speakerBasis: "named in the verse" | "carried on";
  sanskrit: { source: string; text: string };
  iast: { source: string; text: string };
  // readerNote is what the small ⓘ shows. It is null when the reader would see no difference in meaning.
  textDifferences: { ours: string; theirs: string; source: string; note: string; readerNote: string | null }[];
  translations: { source: string; covers: string[]; text: string }[];
  words: { status: "not started" } | { status: "done"; source: string; page: number; chunks: Chunk[] };
  interpretations: Record<"plain" | "advaita" | "vishishtadvaita" | "dvaita", { status: Status }>;
  audio: { status: Status };
};
