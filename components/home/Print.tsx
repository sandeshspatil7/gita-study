// A small matchbox print: just the picture on its ink, with no words.

import type { Picture } from "../pictures.tsx";

export function Print({ picture }: { picture: Picture }) {
  return (
    <svg className="print" viewBox="0 0 240 200" aria-hidden="true">
      <g filter="url(#rough-ink)">
        <circle cx="120" cy="100" r="88" className="ink-disc" />
        <g transform="translate(46 26) scale(.74)">{picture.colour}</g>
      </g>
      <g filter="url(#rough-line)" transform="translate(1.1 .9)" fill="none" className="ink-line">
        <circle cx="120" cy="100" r="88" strokeWidth="2.2" />
        <g transform="translate(46 26) scale(.74)" strokeLinejoin="round" strokeLinecap="round">
          {picture.lines}
        </g>
      </g>
    </svg>
  );
}
