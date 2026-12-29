"use client";

import { useEffect, useState } from "react";

// Only on the preview, so Sandesh can compare colour sets on the real pages.
// It is not shown on the live site, and it goes away once one set is picked.
const palettes = [
  { id: "peacock", name: "Peacock" },
  { id: "lotus", name: "Lotus" },
  { id: "sage", name: "Sage" },
];

export function PaletteSwitch() {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState("peacock");

  useEffect(() => {
    const host = location.hostname;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(host.includes("-git-") || host === "localhost");
    setCurrent(document.documentElement.dataset.palette || "peacock");
  }, []);

  if (!show) return null;

  function pick(id: string) {
    setCurrent(id);
    document.documentElement.dataset.palette = id;
    try {
      localStorage.setItem("gita-study-palette", id);
    } catch {}
  }

  return (
    <div className="palette-switch" role="group" aria-label="Try a colour set">
      <span>Colours</span>
      {palettes.map((p) => (
        <button key={p.id} type="button" aria-pressed={current === p.id} onClick={() => pick(p.id)} data-swatch={p.id}>
          <i aria-hidden="true" />
          {p.name}
        </button>
      ))}
    </div>
  );
}
