# Bhagavad Gita study site

A site for reading and studying the Bhagavad Gita, verse by verse. The site is one "hello" page so far. The verse data is being built, with chapters 1 to 10 done so far.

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
| `app/page.tsx` | The home page |
| `app/layout.tsx` | The frame around every page |
| `next.config.ts` | Tells Next.js to build plain files |
| `package.json` | The tools the site needs, and its commands |
| `package-lock.json` | The exact version of each tool (written by npm) |
| `tsconfig.json` | Settings for TypeScript, which catches mistakes before the site is built |
| `data/` | The verses, and the sources they come from. See `data/README.md` |
| `scripts/` | Turns the sources into clean verse data, and checks it |
