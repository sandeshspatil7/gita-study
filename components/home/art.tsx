// New drawings for the home page, in the same two layers as pictures.tsx.
// Things from the story, never Krishna himself: the conches (1.14), the chariot (1.21), the wind (6.34), the thousand suns (11.12).

import type { Picture } from "../pictures.tsx";

const SHELL = "M20 92L34 80C38 62 54 48 76 46C112 42 138 62 190 58C172 92 146 134 104 142C66 148 38 130 34 104z";
const MOUTH = "M80 122C104 112 140 92 168 72C152 104 122 130 80 122z";
export const conch: Picture = {
  colour: (
    <>
      <path d={SHELL} className="ink-drop" />
      <path d={MOUTH} className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d={SHELL} strokeWidth="4" />
      <path d={MOUTH} strokeWidth="3" />
      {/* The coils, tighter towards the tip. */}
      <path d="M34 80C42 84 42 98 34 104M52 58C68 74 68 112 50 128M78 46C98 66 98 98 76 116M106 47C120 62 120 82 108 102" strokeWidth="3" />
      <path d="M186 40L198 28M194 78L212 82M176 100L190 114" strokeWidth="5" />
      <path d="M44 164H150M162 164H178" strokeWidth="2.6" />
    </>
  ),
};

const CART = "M44 92H128L120 132H54z";
const FLAG = "M92 14L140 26L92 42z";
export const chariot: Picture = {
  colour: (
    <>
      <path d={CART} className="ink-petal" />
      <path d={FLAG} className="ink-petal" />
      <path d="M40 62C60 44 112 44 134 62L128 70H46z" className="ink-leaf" />
      <circle cx="84" cy="138" r="30" className="ink-drop" />
    </>
  ),
  lines: (
    <>
      <path d="M92 14V52M52 70V92M122 70V92" strokeWidth="4" />
      <path d={FLAG} strokeWidth="3" />
      <path d="M40 62C60 44 112 44 134 62L128 70H46z" strokeWidth="3.4" />
      <path d={CART} strokeWidth="3.6" />
      <circle cx="84" cy="138" r="30" strokeWidth="5" />
      <circle cx="84" cy="138" r="6" className="ink-solid" />
      <path d="M84 108V168M54 138H114M63 117L105 159M105 117L63 159" strokeWidth="2.8" />
      <path d="M122 118C146 116 160 104 186 104M176 94L188 104L176 114" strokeWidth="4" />
      <path d="M16 172H152M166 172H184" strokeWidth="2.6" />
    </>
  ),
};

const SAY = "M22 34H122V90H64L44 110V90H22z";
const ANSWER = "M78 104H180V156H160V176L138 156H78z";
export const talk: Picture = {
  colour: (
    <>
      <path d={SAY} className="ink-drop" />
      <path d={ANSWER} className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d={SAY} strokeWidth="4" />
      <path d={ANSWER} strokeWidth="4" />
      <path d="M62 54C62 42 82 42 82 54C82 62 72 62 72 70M72 78V79" strokeWidth="6" />
      <path d="M94 120H164M94 131H164M94 142H140" strokeWidth="4" />
    </>
  ),
};

export const phone: Picture = {
  colour: (
    <>
      <rect x="58" y="16" width="84" height="164" rx="12" className="ink-leaf" />
      <rect x="67" y="34" width="66" height="122" className="ink-drop" />
      <path d="M74 46H112V64H74zM88 72H126V90H88zM74 98H118V116H74z" className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <rect x="58" y="16" width="84" height="164" rx="12" strokeWidth="4.5" />
      <rect x="67" y="34" width="66" height="122" strokeWidth="3" />
      <path d="M74 46H112V64H74zM88 72H126V90H88zM74 98H118V116H74zM88 124H126V142H88z" strokeWidth="2.6" />
      <path d="M92 25H108M94 168H106" strokeWidth="4" />
      <path d="M44 60L30 50M42 82H24M156 60L170 50M158 82H176" strokeWidth="5" />
    </>
  ),
};

const PAGE = "M100 58C80 42 50 42 24 50V150C50 142 80 142 100 158C120 142 150 142 176 150V50C150 42 120 42 100 58z";
export const book: Picture = {
  colour: (
    <>
      <path d={PAGE} className="ink-drop" />
      <path d="M124 46H142V96L133 86L124 96z" className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d={PAGE} strokeWidth="4" />
      <path d="M100 58V158" strokeWidth="3.4" />
      <path d="M124 46V96L133 86L142 96V46" strokeWidth="2.8" />
      <path d="M38 68C54 64 72 66 86 72M38 86C54 82 72 84 86 90M38 104C54 100 72 102 86 108M38 122C54 118 72 120 86 126M114 108C130 102 146 100 162 104M114 126C130 120 146 118 162 122" strokeWidth="2.8" />
    </>
  ),
};

export const wind: Picture = {
  colour: <path d="M126 120C146 104 170 114 172 134C160 146 136 142 126 120z" className="ink-leaf" />,
  lines: (
    <>
      <path d="M14 74H118C146 74 146 36 120 38C104 40 104 60 118 60" strokeWidth="8" />
      <path d="M28 98H156C186 98 184 62 160 66" strokeWidth="8" />
      <path d="M14 122H92C118 122 116 160 92 156C80 154 80 140 90 140" strokeWidth="8" />
      <path d="M126 120C146 104 170 114 172 134C160 146 136 142 126 120zM126 120C142 122 156 126 172 134" strokeWidth="2.8" />
    </>
  ),
};

const spikes = (count: number, inner: number, outer: number) =>
  Array.from({ length: count * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / count;
    return `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  }).join("") + "z";
export const suns: Picture = {
  colour: (
    <>
      <path d={spikes(18, 66, 92)} className="ink-petal" />
      <path d={spikes(14, 44, 62)} className="ink-drop" />
      <circle cx="100" cy="100" r="30" className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d={spikes(18, 66, 92)} strokeWidth="3" />
      <path d={spikes(14, 44, 62)} strokeWidth="3" />
      <circle cx="100" cy="100" r="30" strokeWidth="3.4" />
      <circle cx="100" cy="100" r="16" strokeWidth="3" />
      <circle cx="100" cy="100" r="5" className="ink-solid" />
    </>
  ),
};

export const matchbox: Picture = {
  colour: (
    <>
      <path d="M22 92H122V160H22z" className="ink-petal" />
      <path d="M122 100H182V152H122z" className="ink-drop" />
      <path d="M118 22C130 38 134 50 126 60C120 68 108 66 106 56C104 44 112 38 118 22z" className="ink-petal" />
    </>
  ),
  lines: (
    <>
      <path d="M22 92H122V160H22zM122 100H182V152H122" strokeWidth="4" />
      <path d="M36 106H108V146H36z" strokeWidth="2.6" />
      <path d="M62 118C62 108 82 108 82 118C82 126 72 126 72 132M72 139V140" strokeWidth="5" />
      <path d="M122 114H164M122 126H170M122 138H160" strokeWidth="4" />
      <path d="M118 22C130 38 134 50 126 60C120 68 108 66 106 56C104 44 112 38 118 22z" strokeWidth="3" />
      <path d="M114 62L92 88" strokeWidth="6" />
      <path d="M90 34L80 26M86 52H72M148 34L158 26M150 52H164" strokeWidth="4" />
    </>
  ),
};
