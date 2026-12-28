// Finds verses in the big data file. Only used while the site is being built,
// so a reader's phone never downloads all 701 verses.

import data from "../data/verses.json";
import type { VerseRecord } from "../scripts/verse-record.ts";

export const verses = data as VerseRecord[];

export const versesIn = (chapter: number) => verses.filter((verse) => verse.chapter === chapter);

export const verseAddress = (id: string) => `/chapters/${id.replace(".", "/")}`;
