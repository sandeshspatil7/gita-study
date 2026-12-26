// The bar at the top of every page after the home page. Its links lead out, one level at a time:
// Home › Chapters › Chapter 2

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ThemeButton } from "./ThemeButton.tsx";

export type Level = { href: string; title: string };

export function TopBar({ levels = [], children }: { levels?: Level[]; children?: ReactNode }) {
  return (
    <header className="top-bar">
      <nav className="levels" aria-label="Where you are">
        {[{ href: "/", title: "Home" }, ...levels].map((level, i) => (
          <Fragment key={level.href}>
            {i > 0 && <span aria-hidden="true">›</span>}
            <Link href={level.href}>{level.title}</Link>
          </Fragment>
        ))}
      </nav>
      {children}
      <ThemeButton />
    </header>
  );
}
