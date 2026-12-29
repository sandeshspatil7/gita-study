"use client";

// Makes all the text smaller or larger. The choice is saved, and layout.tsx applies it on the next visit.

const sizes = ["small", "normal", "large", "larger"] as const;

function step(by: number) {
  const root = document.documentElement;
  const now = sizes.indexOf((root.dataset.size as (typeof sizes)[number]) ?? "normal");
  const next = sizes[Math.min(sizes.length - 1, Math.max(0, (now < 0 ? 1 : now) + by))];
  root.dataset.size = next;
  try {
    localStorage.setItem("gita-study-size", next);
  } catch {
    // Storage is blocked. The size still changes for this visit.
  }
}

export function TextSize() {
  return (
    <span className="text-size" role="group" aria-label="Text size">
      <button type="button" onClick={() => step(-1)} aria-label="Smaller text">
        A<span aria-hidden="true">−</span>
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Larger text">
        A<span aria-hidden="true">+</span>
      </button>
    </span>
  );
}
