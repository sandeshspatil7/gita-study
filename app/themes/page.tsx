// The first door, at "/themes": the five broader themes, stacked like matchboxes seen from the side.

import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "../../components/TopBar.tsx";
import { themes, writtenBoxes } from "../../data/themes.ts";

export const metadata: Metadata = {
  title: "What’s on your mind? | Bhagavad Gita study site",
  description: "Five themes from real life, and what the Bhagavad Gita says about them.",
};

export default function ThemesPage() {
  return (
    <main className="page split">
      <TopBar />
      <div>
        <h1 className="poster">What’s on your mind?</h1>
        <p>Pick the one closest to today.</p>
      </div>
      <ul className="stack">
        {themes.map((theme) => (
          <li key={theme.slug}>
            {writtenBoxes(theme).length > 0 ? (
              <Link href={`/themes/${theme.slug}`} className={`box-side ${theme.colour}`}>
                <span>{theme.title}</span>
              </Link>
            ) : (
              <p className="box-side not-yet">
                <span>{theme.title}</span>
                <small>Coming later</small>
              </p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
