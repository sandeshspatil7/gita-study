// The drawings on the labels. Each one is an image from the Gita itself:
// a lotus leaf (5.10), a lamp out of the wind (6.19), and the bow Arjuna puts down (1.47).
// Every drawing has two layers, as on the old presses: flat colour first, dark lines on top.

import type { ReactNode } from "react";

export type Picture = { colour: ReactNode; lines: ReactNode };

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

export const lotus: Picture = {
  colour: (
    <>
      {PETALS.map((petal) => (
        <path key={petal} d={petal} className="ink-petal" />
      ))}
      <path d={LEAF} className="ink-leaf" />
    </>
  ),
  lines: (
    <>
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
    </>
  ),
};

const FLAME = "M100 14C114 34 120 46 112 60C108 68 92 68 88 60C80 46 90 36 100 14z";
const BOWL = "M36 80C60 88 140 88 164 80C162 104 136 118 114 120H86C64 118 38 104 36 80z";
const STAND = "M90 120H110L107 134L116 146H84L93 134zM62 164C64 150 82 146 100 146S136 150 138 164z";
// The fine lines on the shaded side.
const SHADE = "M100 88H160M100 92.4H160M100 96.8H158M100 101.2H154M100 105.6H148M100 110H140M100 114.4H130M100 150H122M100 154H130M100 158H134";

export const lamp: Picture = {
  colour: (
    <>
      <path d={FLAME} className="ink-drop" />
      <path d={BOWL} className="ink-petal" />
      <path d={STAND} className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d={FLAME} strokeWidth="3" />
      <path d="M100 36C106 46 106 54 100 60C94 54 94 46 100 36z" className="ink-solid" />
      <path d={BOWL} strokeWidth="3.6" />
      <path d={STAND} strokeWidth="3.4" />
      <path d="M100 60V80" strokeWidth="4" />
      <path d={SHADE} strokeWidth="1.8" />
      <path d="M48 92C54 104 66 110 78 113M34 170H166" strokeWidth="2.6" />
    </>
  ),
};

const BOW = "M52 30C60 22 72 24 76 34C80 52 112 58 128 74C146 92 148 122 168 128C178 132 178 144 170 150";
const ARROW_HEAD = "M150 48L170 28L160 58L140 38z";
const FEATHERS = "M28 150L18 172L42 164L50 142z";

export const bow: Picture = {
  colour: (
    <>
      <path d={ARROW_HEAD} className="ink-leaf" />
      <path d={FEATHERS} className="ink-leaf" />
    </>
  ),
  lines: (
    <>
      {/* The thick dark line with a thinner red one on top makes the outline of the wood. */}
      <path d={BOW} strokeWidth="15" />
      <path d={BOW} strokeWidth="8.5" className="ink-wood" />
      <path d="M50 32L170 150" strokeWidth="2.2" />
      <path d="M34 158L150 48" strokeWidth="4" />
      <path d={ARROW_HEAD} strokeWidth="3" />
      <path d={FEATHERS} strokeWidth="2.4" />
      <path d="M34 158L18 172M32 152L38 146M40 162L46 154" strokeWidth="2.4" />
      <path d="M112 60L122 82M120 66L132 88M104 58L112 74" strokeWidth="2.6" />
      <path d="M22 182H92M106 182H146M160 182H184" strokeWidth="2.4" />
    </>
  ),
};
