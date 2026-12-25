// Reads Besant's book from the raw Wikisource pages and splits it into verses.

export type RawPage = { chapter: number; page: number; revision: number; text: string };
export type BesantVerse = { sanskrit: string; english: string; speaker: string | null };

const speakers: Record<string, string> = {
  "Sanjaya said": "Sanjaya",
  "Arjuna said": "Arjuna",
  "The Blessed Lord said": "Krishna",
  "Dhritarâshtra said": "Dhritarashtra",
};

// Removes Wikisource's layout codes and keeps the words.
function removeCodes(text: string): string {
  const cleaned = text
    .replace(/<ref[^>]*\/>/g, "") // repeat footnote marks
    .replace(/<ref[^>]*>.*?<\/ref>/gs, "") // footnotes
    .replace(/\{\{SIC\|[^|}]*\|([^}]*)\}\}/g, "$1") // a marked misprint: keep the correction
    .replace(/\{\{(?:sc|small-caps)\|([^}]*)\}\}/g, "$1") // small capitals
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1") // links
    .replace(/''/g, "") // italics
    .replace(/\{\{(?:-|nop|dhr|rule)(?:\|[^}]*)?\}\}/g, "") // gaps and lines
    .replace(/\{\{(?:larger block|block center)\/[se]\}\}/g, "")
    .replace(/\}\}/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // Stop on any code we have not met before, instead of publishing it.
  if (/[{}<>[\]|]/.test(cleaned)) throw new Error(`Unknown Wikisource code in: ${cleaned}`);
  return cleaned;
}

export function readBesantChapter(pages: RawPage[]): BesantVerse[] {
  const book = pages
    .map((page) => page.text.replace(/<noinclude>.*?<\/noinclude>/gs, "")) // page headers
    .join("\n")
    .replace(/-\n(?=[a-z])/g, ""); // a word split across two pages

  // Besant prints "(47)" at the end of verse 47, so we cut the book there.
  const pieces = book.split(/\{\{float right\|\{\{larger\|\((\d+)\)\}\}\}\}/);
  const verses: BesantVerse[] = [];

  for (let i = 0; i + 1 < pieces.length; i += 2) {
    const number = Number(pieces[i + 1]);
    if (number !== verses.length + 1) throw new Error(`Besant: expected verse ${verses.length + 1}, found ${number}`);

    // Each piece holds the Sanskrit, then "॥ ४७ ॥", then the English.
    const parts = pieces[i].split(/॥\s*[०-९]+\s*॥/);
    if (parts.length !== 2) throw new Error(`Besant: cannot separate Sanskrit and English in verse ${number}`);

    const sanskritLines = parts[0]
      .replace(/\{\{SIC\|[^|}]*\|([^}]*)\}\}/g, "$1")
      .split("\n")
      .filter((line) => /[\u0900-\u097f]/.test(line))
      .map((line) => line.replace(/\{\{c\||\}\}/g, "").trim());

    let speaker: string | null = null;
    const english = parts[1].replace(/\{\{c\|([^}]*) said:\}\}/g, (_, name: string) => {
      speaker = speakers[`${name} said`] ?? null;
      if (!speaker) throw new Error(`Besant: unknown speaker "${name}" in verse ${number}`);
      return "";
    });

    verses.push({ sanskrit: sanskritLines.join("\n"), english: removeCodes(english), speaker });
  }
  return verses;
}
