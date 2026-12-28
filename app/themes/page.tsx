// "/themes": the five broader themes, one card each, with the topics inside them. Topics that are ready stand out.

import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "../../components/Emblem.tsx";
import { themes, writtenBoxes } from "../../data/themes.ts";

export const metadata: Metadata = {
  title: "What’s on your mind? | Bhagavad Gita study site",
  description: "Five themes from real life, and what the Bhagavad Gita says about them.",
};

export default function ThemesPage() {
  return (
    <main className="page">
      <div>
        <h1 className="poster">What’s on your mind?</h1>
        <p>Pick the one closest to today.</p>
      </div>
      <ul className="themes">
        {themes.map((theme) => {
          const ready = writtenBoxes(theme).length;
          return (
            <li key={theme.slug} className={ready ? "theme ready" : "theme"}>
              <Emblem name={theme.slug} size={52} />
              <h2>
                {ready > 0 ? <Link href={`/themes/${theme.slug}`}>{theme.title}</Link> : theme.title}
              </h2>
              <p className="small">
                {ready > 0 ? `${ready} ready to start, more coming` : "Coming later"}
              </p>
              <ul className="topic-names">
                {theme.topics.map((topic) => (
                  <li key={topic.title} className={topic.box ? "open" : undefined}>
                    {topic.title}
                  </li>
                ))}
              </ul>
              {ready > 0 && <p className="theme-go">Start with {writtenBoxes(theme)[0].title}</p>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
