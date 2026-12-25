// The shape of one topic box. Every box on the shelf fills in the same blanks.

export type Pick = { say: string; reply: string };

export type Lesson = {
  verse: string; // points to a record in verses.json, so no verse is ever copied here
  name: string;
  situation: string;
  picks: Pick[];
  // Our own words. The lead is shown large, the rest follows in normal size.
  meaning: { lead: string; rest: string };
  // Says where our words go further than the verse. Always visible under the meaning.
  honestNote?: string;
  // About the translation. Sits next to Besant's English in "Go deeper".
  translationNote?: string;
  // A short note for one word that would look odd, by its IAST spelling.
  wordNote?: { iast: string; note: string };
};

export type Topic = {
  slug: string; // the address: /fear-of-failure
  title: string;
  pictureFrom: string; // the verse the drawing on the box comes from
  closing: string; // shown when every match is lit
  lessons: Lesson[];
};
