// The shape of one verse record. Every verse on the site has exactly these boxes.

export type Speaker = "Krishna" | "Arjuna" | "Sanjaya" | "Dhritarashtra";

export type Status = "not started" | "no commentary exists" | "AI draft" | "reviewed" | "needs fixing";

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
  textDifferences: { ours: string; theirs: string; source: string; note: string }[];
  translations: { source: string; covers: string[]; text: string }[];
  words: { status: Status };
  interpretations: Record<"plain" | "advaita" | "vishishtadvaita" | "dvaita", { status: Status }>;
  audio: { status: Status };
};
