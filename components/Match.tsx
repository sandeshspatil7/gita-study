// One matchstick. A lit match has a burnt head, so progress reads at a glance.

export function Match({ lit, flame = false }: { lit: boolean; flame?: boolean }) {
  return (
    <svg className={lit ? "match match-lit" : "match"} viewBox="0 0 14 44" aria-hidden="true">
      <path d="M7 43V10" className="match-stick" />
      {lit && <path d="M7 20V12" className="match-burnt" />}
      <ellipse cx="7" cy="8" rx="4.4" ry="6" className="match-head" />
      {flame && <path d="M7 -12c6 8 7 12 0 20c-7 -8 -6 -12 0 -20z" className="match-flame" />}
    </svg>
  );
}
