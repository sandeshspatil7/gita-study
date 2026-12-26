"use client";

// The rough side of the box. Slide the match along it, tap it, or press Enter: all three strike it.

import { useEffect, useRef, useState } from "react";

type Props = { onLit: () => void; words?: string };

export function Striker({ onLit, words = "Strike the match for the meaning" }: Props) {
  const [struck, setStruck] = useState(false);
  const [slide, setSlide] = useState(0); // how far the finger has pulled the match, in pixels
  const startX = useRef<number | null>(null);

  // Wait for the flame to catch before showing the meaning.
  useEffect(() => {
    if (!struck) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(onLit, calm ? 0 : 620);
    return () => clearTimeout(timer);
  }, [struck, onLit]);

  return (
    <button
      type="button"
      className={struck ? "striker struck" : "striker"}
      onClick={() => setStruck(true)}
      onPointerDown={(event) => {
        startX.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (startX.current === null || struck) return;
        const room = event.currentTarget.clientWidth - 130;
        setSlide(Math.min(room, Math.max(0, event.clientX - startX.current)));
      }}
      onPointerUp={() => {
        // A long slide doesn't count as a click on a touch screen, so it is handled here.
        if (slide > 30) setStruck(true);
        startX.current = null;
      }}
      onPointerCancel={() => {
        startX.current = null;
        setSlide(0);
      }}
    >
      <span className="striker-strip">
        <span className="striker-match" style={struck ? undefined : { transform: `translateX(${slide}px)` }}>
          <span className="striker-flame" />
        </span>
      </span>
      <span className="striker-text">{words}</span>
    </button>
  );
}
