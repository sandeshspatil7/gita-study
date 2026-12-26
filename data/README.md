# How the verse data is made

```
data/raw/  →  scripts/build-verses.ts  →  data/verses.json
                 ↑
   fixes.json, differences.json and words.json
```

| File | Job |
|---|---|
| `raw/gita-gita.json` | The Sanskrit of all 701 verses, copied from `gita/gita`. Only the verse text is kept, because the word meanings there may be copyrighted |
| `raw/besant-1922.json` | Besant's book as typed on Wikisource, page by page, with each page's revision number |
| `fixes.json` | Mistakes we correct: what the source says, what it should say, and why |
| `differences.json` | Places where two editions really do print different words. We keep ours and note theirs. `readerNote` is filled in only when the English on the page doesn't match our Sanskrit in meaning. The site shows it behind a small ⓘ. Spelling differences have `null` |
| `words.json` | Word meanings from the 1905 book, typed from the scanned page. Each chunk of the verse lists the words inside it. `ourPlainLine` is our own simpler wording, not the book's |
| `sources.json` | Each source's link and licence, and whether we may publish it |
| `checks/answer-key.json` | Sample verses prepared separately, which the script's output must match |
| `verses.json` | The result. Never edit it by hand: the next build replaces it |

To correct a mistake, add a line to `fixes.json` and run `npm run data:build`, then `npm test`.
