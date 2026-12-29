"use client";

// The three places in the menu. The one you're in is marked, so you always know where you are.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Emblem } from "./Emblem.tsx";

const places = [
  { href: "/", name: "Home", mark: "day", match: (p: string) => p === "/" },
  {
    href: "/explore",
    name: "Explore",
    mark: "topics",
    match: (p: string) => p.startsWith("/explore") || p.startsWith("/chapters") || p.startsWith("/fear-of-failure"),
  },
  { href: "/library", name: "My Library", mark: "book", match: (p: string) => p.startsWith("/library") },
];

export function MenuLinks() {
  const path = usePathname() ?? "/";
  return (
    <nav aria-label="Main menu">
      {places.map((place) => (
        <Link key={place.href} href={place.href} aria-current={place.match(path) ? "page" : undefined}>
          <Emblem name={place.mark} size={20} />
          {place.name}
        </Link>
      ))}
    </nav>
  );
}
