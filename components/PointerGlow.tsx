"use client";

// A soft light that follows the pointer across a verse card, as if the page caught the light.
// It only tells CSS where the pointer is. Phones and reduced motion get no light.

import { useEffect } from "react";

export function PointerGlow() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    function move(event: PointerEvent) {
      const card = (event.target as Element | null)?.closest<HTMLElement>(".glow");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
