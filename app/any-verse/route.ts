// One small file with every verse in English, made when the site is built. The "Surprise me" match picks from it.

import verses from "../../data/verses.json";
import type { VerseRecord } from "../../scripts/verse-record.ts";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    (verses as VerseRecord[]).map(({ id, speaker, translations }) => ({
      id,
      speaker,
      text: translations.find((t) => t.source === "besant-1922")!.text,
    })),
  );
}
