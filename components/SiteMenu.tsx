// The menu at the top of every page, so a reader always sees what the site has and how to get home.

import Link from "next/link";
import { ThemeButton } from "./ThemeButton.tsx";

// Where "Start here" and "Start with one verse" go: verse 2.47, the first lesson.
export const FIRST_LESSON = "/fear-of-failure#1-situation";

export function SiteMenu() {
  return (
    <header className="site-menu">
      <Link href="/" className="site-name">
        <span lang="sa" aria-hidden="true">
          गीता
        </span>
        Bhagavad Gita
      </Link>
      <ThemeButton />
      <nav aria-label="Main menu">
        {/* A plain link, because the lesson listens for changes to the part after the #. */}
        <a href={FIRST_LESSON}>Start here</a>
        <Link href="/themes">Topics</Link>
        <Link href="/chapters">Chapters</Link>
      </nav>
    </header>
  );
}
