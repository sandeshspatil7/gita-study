// A small friendly drawing for the top of the home page: an open book, a peacock feather resting on it,
// and a lamp. Soft colour shapes sit behind the lines. It is decoration only, so screen readers skip it.

export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 240 160" aria-hidden="true">
      <ellipse className="blob sky" cx="92" cy="92" rx="78" ry="58" />
      <circle className="blob sun" cx="190" cy="48" r="28" />
      <ellipse className="blob lotus" cx="170" cy="126" rx="44" ry="22" />
      <g className="line">
        {/* the open book */}
        <path d="M40 112c22-10 46-10 68 2v-56c-22-12-46-12-68-2z" className="page-fill" />
        <path d="M176 112c-22-10-46-10-68 2v-56c22-12 46-12 68-2z" className="page-fill" />
        <path d="M52 70c14-5 30-5 44 0M52 82c14-5 30-5 44 0M52 94c14-5 30-5 44 0" className="thin" />
        <path d="M120 70c14-5 30-5 44 0M120 82c14-5 30-5 44 0" className="thin" />
        {/* the peacock feather lying across the right page */}
        <path d="M126 104c18-22 34-44 52-74" />
        <path d="M176 34c-10 2-16 12-12 20 8 2 16-6 12-20z" className="feather" />
        <circle cx="171" cy="44" r="3.2" className="eye" />
        <path d="M150 74l-8-3M156 66l-8-3M162 58l-8-2M144 82l-8-3M150 74l3-8M156 66l3-8M162 58l3-7" className="thin" />
      </g>
      <g className="line">
        {/* the lamp */}
        <path d="M188 120h28c-2 8-8 12-14 12s-12-4-14-12z" className="lamp-fill" />
        <path d="M202 120c-5-6-4-12 0-18 4 6 5 12 0 18z" className="flame" />
      </g>
    </svg>
  );
}
