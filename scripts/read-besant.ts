// Reads Besant's book from the raw Wikisource pages and splits it into verses.

export type RawPage = { chapter: number; page: number; revision: number; text: string };
export type BesantVerse = { sanskrit: string; english: string };

// The book prints the wrong number after these English verses. The number after the Sanskrit is right.
const misprintedNumbers: Record<string, number> = { "17.19": 20, "18.14": 15 };

// Marks a line break that must survive the clean-up.
const LINE = "¶";

// Removes Wikisource's layout codes and keeps the words.
function removeCodes(text: string): string {
  const cleaned = text
    .replace(/<ref[^>]*\/>/g, "") // repeat footnote marks
    .replace(/<ref[^>]*>.*?<\/ref>/gs, "") // footnotes
    .replace(/\{\{(?:sc|small-caps)\|([^}]*)\}\}/g, "$1") // small capitals
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1") // links
    .replace(/''/g, "") // italics
    .replace(/\{\{c\|([^{}]* said:)\}\}/g, `${LINE}$1${LINE}`) // "Arjuna said:" on its own line
    .replace(/\{\{(?:-|nop|dhr|rule)(?:\|[^}]*)?\}\}/g, "") // gaps and lines
    .replace(/\{\{(?:larger block|block center)(?:\/[se])?(?:\|width=\d+px)?(?:\}\}|\|)/g, "")
    .replace(/\}\}/g, "")
    .replace(/\s+/g, " ")
    .split(LINE)
    .map((line) => line.trim())
    .filter((line) => line !== "")
    .join("\n");
  // Stop on any code we have not met before, instead of publishing it.
  if (/[{}<>[\]|]/.test(cleaned)) throw new Error(`Unknown Wikisource code in: ${cleaned}`);
  return cleaned;
}

const inDevanagari = (number: number) => String(number).replace(/\d/g, (digit) => "०१२३४५६७८९"[Number(digit)]);

export function readBesantChapter(pages: RawPage[]): BesantVerse[] {
  const book = pages
    .map((page) => page.text.replace(/<noinclude>.*?<\/noinclude>/gs, "")) // page headers
    .join("\n")
    // Some verses are poems. Keep their line breaks.
    .replace(/<poem>(.*?)<\/poem>/gs, (_, poem: string) => LINE + poem.replace(/\n/g, LINE) + LINE)
    .replace(/-\n(?=[a-z])/g, "") // a word split across two pages
    .replace(/\{\{gap(?:\|[^{}]*)?\}\}/g, "") // blank space
    .replace(/\{\{SIC\|[^{}|]*\|([^{}|]*)\}\}/g, "$1") // a marked misprint: keep the correction
    .replace(/\{\{SIC\|([^{}|]*)\}\}/g, "$1"); // an odd spelling, marked but not corrected

  // Besant prints "(47)" at the end of verse 47, so we cut the book there.
  const pieces = book.split(/\{\{float right\|\{\{larger\|\(?(\d+)\)\}\}\}\}/); // 18.32 lost its first bracket
  const verses: BesantVerse[] = [];

  for (let i = 0; i + 1 < pieces.length; i += 2) {
    const number = verses.length + 1;
    const printed = Number(pieces[i + 1]);
    if (printed !== (misprintedNumbers[`${pages[0].chapter}.${number}`] ?? number)) {
      throw new Error(`Besant: expected verse ${number}, found ${printed}`);
    }

    // Each piece holds the Sanskrit, then "॥ ४७ ॥", then the English.
    const parts = pieces[i].split(/॥\s*([०-९]+)\s*॥/);
    if (parts.length !== 3 || parts[1] !== inDevanagari(number)) throw new Error(`Besant: cannot separate Sanskrit and English in verse ${number}`);

    const sanskritLines = parts[0]
      .split("\n")
      .filter((line) => /[\u0900-\u097f]/.test(line))
      .map((line) => line.replace(/\{\{parabr\}\}|\{\{c\||\}\}/g, "").trim());

    // "Arjuna said:" at the start is dropped, because the record has a box for it.
    // In the middle of a verse it stays, because the reader needs it there.
    const english = removeCodes(parts[2]).replace(/^(Sanjaya|Arjuna|The Blessed Lord|Dhritarâshtra) said:\s*/, "");

    verses.push({ sanskrit: sanskritLines.join("\n"), english });
  }
  return verses;
}
