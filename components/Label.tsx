// A matchbox label, drawn like a Sivakasi print. The drawings are in pictures.tsx.
// It has two printings: a bright one with the sun for day, a dark one with the moon and stars for night.
// The inks are set in globals.css, so the picture changes with the light and dark button.
// Colour is printed first and the dark outline second, slightly out of line, as on the old presses.

import type { Picture } from "./pictures.tsx";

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

type LabelProps = {
  title: string;
  band: string; // the words on the strip at the bottom
  picture: Picture;
  width: number;
  height: number;
  titleSize?: number;
};

export function Label({ title, band, picture, width, height, titleSize = 38 }: LabelProps) {
  const cx = width / 2;
  const cy = 52 + (height - 82) / 2 - 1;
  const radius = (height - 82) / 2 - 17;
  const scale = (radius * 1.72) / 200;
  const place = `translate(${cx - 100 * scale} ${cy - 100 * scale}) scale(${scale})`;

  return (
    <svg className="label" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title}. ${band}`}>
      <rect width={width} height={height} className="ink-paper" />

      <g filter="url(#rough-ink)">
        <rect x="5" y="5" width={width - 10} height={height - 10} className="ink-ground" />
        <path d={rays(cx, cy, radius)} className="ink-rays only-day" />
        <path d={stars(width, height)} className="ink-light only-night" />
        <circle cx={cx} cy={cy} r={radius} className="ink-disc" />
        <g transform={place}>{picture.colour}</g>
      </g>

      <g filter="url(#rough-line)" transform="translate(1.1 .9)">
        <circle cx={cx} cy={cy} r={radius} fill="none" className="ink-line" strokeWidth="2.2" />
        <g transform={place} fill="none" className="ink-line" strokeLinejoin="round" strokeLinecap="round">
          {picture.lines}
        </g>
        <rect x="5" y={height - 35} width={width - 10} height="30" className="ink-band" />
        <rect x="6" y="6" width={width - 12} height={height - 12} fill="none" className="ink-line" strokeWidth="2.4" />
        <text x={cx} y={6 + titleSize} textAnchor="middle" fontWeight="700" fontSize={titleSize} className="ink-title">
          {title}
        </text>
        <text x={cx} y={height - 14} textAnchor="middle" fontWeight="600" fontSize="17" className="ink-light">
          {band}
        </text>
      </g>
    </svg>
  );
}

// The two printing effects. They sit on the page once, in layout.tsx, and every label uses them.
export function InkFilters() {
  return (
    <svg width="0" height="0" className="ink-filters" aria-hidden="true">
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
    </svg>
  );
}
