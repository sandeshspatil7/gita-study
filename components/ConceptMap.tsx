"use client";

// The map of how the seven ideas connect. An idea a reader has started shows filled in,
// so the map doubles as a picture of where they've been, with no score attached.

import { concepts, links } from "../data/explore.ts";
import { discovered } from "../lib/exploration.ts";
import { useSaved } from "../lib/progress.ts";

export function ConceptMap({ spots }: { spots: Record<string, [number, number]> }) {
  const { seen } = useSaved();
  const started = new Set(discovered(seen).map((e) => e.concept.slug));
  return (
    <>
      <svg viewBox="0 0 1000 520" role="img" aria-label="A map of seven ideas in the Gita and how they connect">
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            className={started.has(a) && started.has(b) ? "walked" : undefined}
            x1={spots[a][0]}
            y1={spots[a][1]}
            x2={spots[b][0]}
            y2={spots[b][1]}
          />
        ))}
        {concepts.map((c) => (
          <a
            key={c.slug}
            href={`/explore/${c.slug}`}
            className={started.has(c.slug) ? "started" : undefined}
            aria-label={started.has(c.slug) ? `${c.title}, started` : c.title}
          >
            <circle cx={spots[c.slug][0]} cy={spots[c.slug][1]} r="18" />
            <text x={spots[c.slug][0]} y={spots[c.slug][1] + 46} textAnchor="middle">
              {c.title}
            </text>
          </a>
        ))}
      </svg>
      <p className="small map-key">
        {started.size > 0
          ? `Filled circles are the ${started.size === 1 ? "idea" : `${started.size} ideas`} you’ve started. Tap any idea to open it.`
          : "Tap any idea to open it. The ones you start fill in."}
      </p>
    </>
  );
}
