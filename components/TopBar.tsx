// The way out of a page inside a chapter or theme, one level at a time: Chapters › Chapter 2
// The menu above it leads home.

import Link from "next/link";
import { Fragment } from "react";

export type Level = { href: string; title: string };

export function TopBar({ levels }: { levels: Level[] }) {
  return (
    <nav className="levels" aria-label="Where you are">
      {levels.map((level, i) => (
        <Fragment key={level.href}>
          {i > 0 && <span aria-hidden="true">›</span>}
          <Link href={level.href}>{level.title}</Link>
        </Fragment>
      ))}
    </nav>
  );
}
