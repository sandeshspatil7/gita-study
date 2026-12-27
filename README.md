# Bhagavad Gita study site

A site for reading and studying the Bhagavad Gita, verse by verse. There are two ways in: real-life topics, or chapter by chapter. All 701 verses can be read. The first topic, "Fear of failure", has five short lessons.

## Run it on your computer

You need Node.js 22.18 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## What each file does

| File | Job |
|---|---|
| `app/page.tsx` | The home page: what the site is, how it works, what the Gita is, then the places to start |
| `app/themes/` | The five themes, and the topics inside each one |
| `app/chapters/` | The chapter list, the chapter pages and the verse pages. A folder in square brackets, like `[verse]`, is a template filled once for each verse |
| `app/fear-of-failure/page.tsx` | The topic's page. Picks its five verses out of the data |
| `app/layout.tsx` | The frame around every page: the menu, and the three typefaces |
| `app/globals.css` | The look: all the colours, sizes and layouts. Everything hangs from a line, the way Devanagari letters do |
| `components/` | The pieces of a page: the menu, the progress marks, the 18 chapters, the lesson, "Go deeper" |
| `data/topics/` | The words of each lesson. Edit a line here to change it on the site |
| `data/themes.ts` | The five themes and 28 topics. A topic opens once its lessons are written |
| `data/chapters.ts` | A name and one plain line for each chapter. Each name comes from a verse inside it |
| `data/passages.ts` | Where each chapter changes subject. Only chapter 2 so far |
| `data/plain-words.ts` | Verses in our own simple words. Edit a line here to change it on the site |
| `lib/progress.ts` | Remembers finished lessons and the last place, in the reader's own browser |
| `lib/verses.ts` | Finds verses in the data while the site is being built |
| `next.config.ts` | Tells Next.js to build plain files |
| `package.json` | The tools the site needs, and its commands |
| `package-lock.json` | The exact version of each tool (written by npm) |
| `tsconfig.json` | Settings for TypeScript, which catches mistakes before the site is built |
| `data/` | The verses, and the sources they come from. See `data/README.md` |
| `scripts/` | Turns the sources into clean verse data, and checks it |
