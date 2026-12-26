"use client";

// Only for choosing between the three home pages. It goes away once one is picked.

import { type ReactNode, useSyncExternalStore } from "react";

const subscribe = (update: () => void) => {
  window.addEventListener("version", update);
  return () => window.removeEventListener("version", update);
};

export function VersionSwitch({ names, versions }: { names: string[]; versions: ReactNode[] }) {
  const chosen = Number(useSyncExternalStore(subscribe, () => sessionStorage.getItem("version") ?? "0", () => "0"));
  return (
    <>
      <nav className="switch" aria-label="Versions to compare">
        {names.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === chosen}
            onClick={() => {
              sessionStorage.setItem("version", String(i));
              window.dispatchEvent(new Event("version"));
              window.scrollTo(0, 0);
            }}
          >
            {i + 1}. {name}
          </button>
        ))}
      </nav>
      {versions[chosen]}
    </>
  );
}
