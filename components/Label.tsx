// The matchbox label: a lotus from verse 5.10, drawn like a Sivakasi print.
// It has two printings: a red one with the sun for day, a dark one with the moon and stars for night.
// The inks are set in globals.css, so the picture changes with the light and dark button.
// Colour is printed first and the dark outline second, slightly out of line, as on the old presses.

const PETALS = [
  "M100 118C66 126 38 110 30 82C62 80 88 94 100 118z",
  "M100 118C134 126 162 110 170 82C138 80 112 94 100 118z",
  "M100 118C70 116 54 92 58 56C84 66 98 90 100 118z",
  "M100 118C130 116 146 92 142 56C116 66 102 90 100 118z",
  "M100 118C78 104 78 62 100 34C122 62 122 104 100 118z",
];
const PETAL_LINES =
  "M100 110V62M92 104C90 92 90 82 92 72M108 104C110 92 110 82 108 72M88 104C78 94 72 84 68 72M112 104C122 94 128 84 132 72M78 108C66 104 54 98 46 90M122 108C134 104 146 98 154 90";
const LEAF =
  "M14 152C40 132 160 132 186 152C160 176 122 178 104 168L96 178C70 178 34 172 14 152z";
const LEAF_LINES =
  "M100 148C80 146 50 148 30 152M100 148C80 156 64 164 56 168M100 148C120 146 150 148 170 152M100 148C124 156 138 164 146 168M100 148L102 166";
const WATER = "M6 186H70M88 186H150M164 186H194";
const DROPS = [
  [66, 146, 6],
  [136, 148, 7],
  [118, 160, 4.5],
];

// The sun's points, all the way round a circle.
function rays(cx: number, cy: number, radius: number) {
  const count = 34;
  const half = (Math.PI / count) * 0.62;
  const point = (r: number, angle: number) =>
    `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`;
  let path = "";
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * i) / count;
    path += `M${point(radius - 1, angle - half)}L${point(radius + 15, angle)}L${point(radius - 1, angle + half)}z`;
  }
  return path;
}

// Four-pointed stars for the night sky, kept to the edges so the moon doesn't cover them.
function stars(width: number, height: number) {
  const places = [
    [0.09, 0.27, 7], [0.2, 0.17, 4], [0.07, 0.56, 4], [0.13, 0.8, 6],
    [0.91, 0.24, 5], [0.81, 0.18, 7], [0.93, 0.52, 6], [0.88, 0.8, 4],
  ];
  return places
    .map(([x, y, r]) => {
      const inner = r * 0.3;
      return `M${x * width} ${y * height - r}l${inner} ${r - inner}l${r - inner} ${inner}l${inner - r} ${inner}l${-inner} ${r - inner}l${-inner} ${inner - r}l${inner - r} ${-inner}l${r - inner} ${-inner}z`;
    })
    .join("");
}

export function Label({ title, verse, width, height }: { title: string; verse: string; width: number; height: number }) {
  const cx = width / 2;
  const cy = 52 + (height - 82) / 2 - 1;
  const radius = (height - 82) / 2 - 17;
  const scale = (radius * 1.72) / 200;
  const place = `translate(${cx - 100 * scale} ${cy - 100 * scale}) scale(${scale})`;

  return (
    <svg className="label" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title}, Gita ${verse}`}>
      {/* Wobbles the edges and leaves small gaps, like ink on cheap paper. */}
      <filter id="rough-ink" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="3" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.2" result="print" />
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="8" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.7" result="gaps" />
        <feComposite in="print" in2="gaps" operator="in" />
      </filter>
      <filter id="rough-line" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency=".14" numOctaves="2" seed="5" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="1.7" />
      </filter>

      <rect width={width} height={height} className="ink-paper" />

      <g filter="url(#rough-ink)">
        <rect x="5" y="5" width={width - 10} height={height - 10} className="ink-ground" />
        <path d={rays(cx, cy, radius)} className="ink-light only-day" />
        <path d={stars(width, height)} className="ink-light only-night" />
        <circle cx={cx} cy={cy} r={radius} className="ink-disc" />
        <g transform={place}>
          {PETALS.map((petal) => (
            <path key={petal} d={petal} className="ink-petal" />
          ))}
          <path d={LEAF} className="ink-leaf" />
        </g>
      </g>

      <g filter="url(#rough-line)" transform="translate(1.1 .9)">
        <circle cx={cx} cy={cy} r={radius} fill="none" className="ink-line" strokeWidth="2.2" />
        <g transform={place} fill="none" className="ink-line" strokeLinejoin="round" strokeLinecap="round">
          {PETALS.map((petal) => (
            <path key={petal} d={petal} className="ink-petal" strokeWidth="3.2" />
          ))}
          <path d={PETAL_LINES} strokeWidth="2" />
          <path d={LEAF} strokeWidth="3.4" />
          <path d={LEAF_LINES} strokeWidth="1.9" />
          {DROPS.map(([x, y, r]) => (
            <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.72} className="ink-drop" strokeWidth="2.2" />
          ))}
          <path d={WATER} strokeWidth="2.4" />
        </g>
        <rect x="5" y={height - 35} width={width - 10} height="30" className="ink-band" />
        <rect x="6" y="6" width={width - 12} height={height - 12} fill="none" className="ink-line" strokeWidth="2.4" />
        <text x={cx} y="44" textAnchor="middle" fontWeight="700" fontSize="38" className="ink-light">
          {title}
        </text>
        <text x={cx} y={height - 14} textAnchor="middle" fontWeight="600" fontSize="17" className="ink-light">
          गीता {verse}
        </text>
      </g>
    </svg>
  );
}
