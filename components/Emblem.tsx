// Small line drawings, one for each chapter, topic and part of the site, so the eye can find things before reading.
// Each one is drawn from the chapter's own image: the bow Arjuna puts down, the lamp in a windless place, the pearls on a string.
// They take the colour of the text around them.

import type { ReactNode } from "react";

const drawings: Record<string, ReactNode> = {
  // The 18 chapters
  "chapter-1": (
    <>
      <path d="M15 6c12 9 12 27 0 36" />
      <path d="M15 6v36" />
      <path d="M7 38l34-12" />
      <path d="M37 24l4 2-3 3" />
    </>
  ),
  "chapter-2": (
    <>
      <circle cx="24" cy="15" r="6" />
      <path d="M7 30h34M12 35h24M17 40h14" />
    </>
  ),
  "chapter-3": (
    <>
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="3" />
      <path d="M24 8v13M24 27v13M8 24h13M27 24h13M12.7 12.7l9.2 9.2M26.1 26.1l9.2 9.2M35.3 12.7l-9.2 9.2M21.9 26.1l-9.2 9.2" />
    </>
  ),
  "chapter-4": (
    <>
      <path d="M24 6c6 9 12 14 11 23-1 8-6 12-11 12s-11-4-11-11c0-6 5-9 6-15 3 3 5 7 4 12 4-2 5-12 1-21z" />
    </>
  ),
  "chapter-5": (
    <>
      <path d="M24 36c-7-6-7-17 0-25 7 8 7 19 0 25z" />
      <path d="M24 36c-9-1-15-7-16-14 8 0 14 6 16 14zM24 36c9-1 15-7 16-14-8 0-14 6-16 14z" />
      <path d="M6 41h36" />
    </>
  ),
  "chapter-6": (
    <>
      <path d="M24 29c-4-5-3-11 0-17 3 6 4 12 0 17z" />
      <path d="M9 32h30c-2 6-8 9-15 9s-13-3-15-9z" />
    </>
  ),
  "chapter-7": (
    <>
      <path d="M5 16c6 13 32 13 38 0" />
      <circle cx="10" cy="21" r="2.6" />
      <circle cx="17" cy="24.6" r="2.6" />
      <circle cx="24" cy="25.8" r="2.6" />
      <circle cx="31" cy="24.6" r="2.6" />
      <circle cx="38" cy="21" r="2.6" />
    </>
  ),
  "chapter-8": (
    <>
      <path d="M12 31a12 12 0 0 1 24 0" />
      <path d="M5 31h38M10 37h28M24 11v5M12 17l3 3M36 17l-3 3" />
    </>
  ),
  "chapter-9": (
    <>
      <path d="M8 38c0-10 7-16 14-16 0 9-6 16-14 16z" />
      <circle cx="34" cy="31" r="6" />
      <path d="M34 25v-4M34 21c2-2 4-2 5-1" />
      <circle cx="22" cy="11" r="2" />
      <path d="M22 5v3M22 14v3M16 11h3M25 11h3" />
    </>
  ),
  "chapter-10": (
    <>
      <circle cx="24" cy="24" r="3" />
      <path d="M24 6v10M24 32v10M6 24h10M32 24h10M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" />
    </>
  ),
  "chapter-11": (
    <>
      <circle cx="24" cy="24" r="7" />
      <circle cx="24" cy="24" r="12" strokeDasharray="2 3" />
      <path d="M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4" />
    </>
  ),
  "chapter-12": (
    <>
      <path d="M7 41L36 12" />
      <circle cx="15" cy="33" r="1.2" />
      <circle cx="20" cy="28" r="1.2" />
      <circle cx="25" cy="23" r="1.2" />
      <path d="M31 6c8 3 11 12 5 19-7-1-10-10-5-19z" />
      <circle cx="33.5" cy="15.5" r="2.5" />
    </>
  ),
  "chapter-13": (
    <>
      <path d="M11 15c8-9 18-9 26 0-8 9-18 9-26 0z" />
      <circle cx="24" cy="15" r="3" />
      <path d="M5 30c12-4 26-4 38 0M5 36c12-4 26-4 38 0M5 42c12-4 26-4 38 0" />
    </>
  ),
  "chapter-14": (
    <>
      <circle cx="24" cy="17" r="9" />
      <circle cx="17" cy="29" r="9" />
      <circle cx="31" cy="29" r="9" />
    </>
  ),
  "chapter-15": (
    <>
      <path d="M14 7h20M24 7v34" />
      <path d="M24 13l-9 8M24 13l9 8M24 21l-12 10M24 21l12 10M24 29l-8 11M24 29l8 11" />
    </>
  ),
  "chapter-16": (
    <>
      <path d="M24 42V28c0-8-10-12-14-22M24 28c0-8 10-12 14-22" />
      <circle cx="10" cy="6" r="1.5" />
      <circle cx="38" cy="6" r="1.5" />
    </>
  ),
  "chapter-17": (
    <>
      <path d="M9 28c4 11 26 11 30 0" />
      <path d="M24 26c-4-4-3-9 0-14 3 5 4 10 0 14z" />
      <path d="M15 34l-3 7M33 34l3 7" />
    </>
  ),
  "chapter-18": (
    <>
      <path d="M14 35c-5-12 5-25 18-23 8 2 9 14 1 18-6 3-10-2-8-6 2-3 6-2 6 1" />
      <path d="M14 35l-6 6M14 35c6 2 14 1 19-5" />
    </>
  ),

  // The topics
  "my-mind": (
    <>
      <circle cx="24" cy="24" r="3" />
      <circle cx="24" cy="24" r="10" />
      <circle cx="24" cy="24" r="17" strokeDasharray="3 4" />
    </>
  ),
  "work-and-purpose": (
    <>
      <circle cx="24" cy="24" r="15" />
      <circle cx="24" cy="24" r="7" />
      <path d="M24 24L41 7M35 7h6v6" />
    </>
  ),
  "people-around-me": (
    <>
      <circle cx="24" cy="15" r="5" />
      <circle cx="12" cy="21" r="4" />
      <circle cx="36" cy="21" r="4" />
      <path d="M15 38c0-7 4-12 9-12s9 5 9 12M4 36c0-5 3-9 8-9M44 36c0-5-3-9-8-9" />
    </>
  ),
  "loss-and-change": (
    <>
      <path d="M30 8a16 16 0 1 0 0 32 12 12 0 1 1 0-32z" />
    </>
  ),
  "the-big-questions": (
    <>
      <circle cx="24" cy="24" r="5" />
      <ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(-25 24 24)" />
      <circle cx="40" cy="15" r="1.6" />
    </>
  ),

  // The parts of the site
  start: (
    <>
      <path d="M8 40c6-2 6-10 14-12s10-8 8-14" strokeDasharray="1 4" />
      <path d="M30 14l2-8 6 6z" />
      <circle cx="8" cy="40" r="2.5" />
    </>
  ),
  topics: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M30 18l-4 8-8 4 4-8z" />
      <path d="M24 7v3M24 38v3M7 24h3M38 24h3" />
    </>
  ),
  book: (
    <>
      <path d="M24 13c-5-4-12-5-18-4v27c6-1 13 0 18 4 5-4 12-5 18-4V9c-6-1-13 0-18 4z" />
      <path d="M24 13v27" />
    </>
  ),
  day: (
    <>
      <path d="M12 32a12 12 0 0 1 24 0" />
      <path d="M5 32h38M24 10v6M10 18l4 3M38 18l-4 3" />
      <path d="M18 39h12" />
    </>
  ),
  progress: (
    <>
      <circle cx="24" cy="24" r="16" strokeOpacity="0.35" />
      <path d="M24 8a16 16 0 0 1 15 21" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  words: (
    <>
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontSize="24"
        fill="currentColor"
        stroke="none"
        style={{ fontFamily: "var(--font-verse), serif" }}
      >
        अ
      </text>
      <path d="M10 38h28" strokeDasharray="2 3" />
    </>
  ),
};

type Props = { name: string; size?: number; className?: string };

export function Emblem({ name, size = 40, className }: Props) {
  return (
    <svg
      className={className ? `emblem ${className}` : "emblem"}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}

// The wheel of Arjuna's chariot, drawn large and faint behind the opening of the home page.
// Krishna is his charioteer, so the whole conversation happens beside this wheel.
export function ChariotWheel({ className }: { className?: string }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  const beads = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg className={className} viewBox="-250 -250 500 500" fill="none" stroke="currentColor" aria-hidden="true">
      <circle r="238" strokeWidth="1.2" />
      <circle r="222" strokeWidth="2.4" />
      <circle r="196" strokeWidth="1" />
      {beads.map((angle) => (
        <circle
          key={angle}
          r="3.2"
          cx={209 * Math.cos((angle * Math.PI) / 180)}
          cy={209 * Math.sin((angle * Math.PI) / 180)}
          strokeWidth="1"
        />
      ))}
      {spokes.map((angle) => (
        <line
          key={angle}
          x1={62 * Math.cos((angle * Math.PI) / 180)}
          y1={62 * Math.sin((angle * Math.PI) / 180)}
          x2={196 * Math.cos((angle * Math.PI) / 180)}
          y2={196 * Math.sin((angle * Math.PI) / 180)}
          strokeWidth={angle % 30 === 0 ? 2.6 : 1}
        />
      ))}
      {spokes
        .filter((angle) => angle % 30 === 0)
        .map((angle) => (
          <circle
            key={`m${angle}`}
            r="11"
            cx={130 * Math.cos((angle * Math.PI) / 180)}
            cy={130 * Math.sin((angle * Math.PI) / 180)}
            strokeWidth="1.2"
          />
        ))}
      <circle r="62" strokeWidth="2" />
      <circle r="44" strokeWidth="1" />
      <circle r="18" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => i * 45).map((angle) => (
        <path
          key={`p${angle}`}
          d="M0 -20 C10 -30 10 -38 0 -44 C-10 -38 -10 -30 0 -20Z"
          transform={`rotate(${angle})`}
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
