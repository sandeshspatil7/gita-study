import type { Metadata } from "next";
import { Fraunces, Literata, Mukta, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { PaletteSwitch } from "../components/PaletteSwitch.tsx";
import { SiteMenu } from "../components/SiteMenu.tsx";
import "./globals.css";
import "./playful.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "Some questions are timeless. Explore the Bhagavad Gita one verse at a time, in Sanskrit and English.",
};

// Three typefaces, each with one job.
// Tiro is for the Sanskrit. Literata, a book face, is for the Gita's English and for headings.
// Mukta, drawn in India for Devanagari and English, is for our own words and the buttons.
const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  subsets: ["devanagari", "latin", "latin-ext"],
  variable: "--font-verse",
});

const literata = Literata({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-book",
});

// Fraunces with its soft, rounded corners is for our headings and names, so the site around the text feels friendly.
// The Gita's own English stays in Literata, calm and bookish.
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-play",
});

const mukta = Mukta({ weight: ["400", "500", "700"], subsets: ["latin", "latin-ext"], variable: "--font-text" });

// Runs before the page is drawn, so a dark page never flashes white.
const applyTheme = `
  try { var saved = localStorage.getItem("gita-study-theme"); } catch (e) {}
  var night = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (night ? "dark" : "light");
  try { var size = localStorage.getItem("gita-study-size"); } catch (e) {}
  if (size) document.documentElement.dataset.size = size;
  try {
    var pick = new URLSearchParams(location.search).get("palette");
    if (pick) localStorage.setItem("gita-study-palette", pick);
    var palette = pick || localStorage.getItem("gita-study-palette");
    if (palette && palette !== "peacock") document.documentElement.dataset.palette = palette;
  } catch (e) {}
`;

// The frame around every page. Each page is placed where {children} is.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tiro.variable} ${literata.variable} ${fraunces.variable} ${mukta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        <SiteMenu />
        {children}
        <PaletteSwitch />
      </body>
    </html>
  );
}
