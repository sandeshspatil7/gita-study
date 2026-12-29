import type { Metadata } from "next";
import { Mukta, Rozha_One, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { SiteMenu } from "../components/SiteMenu.tsx";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "The Bhagavad Gita for real life, one verse at a time.",
};

// Three typefaces, all drawn for Devanagari and English together. Next.js downloads them once, when the site is built.
// Tiro is for the verses, Rozha for headings, Mukta for everything else.
const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  subsets: ["devanagari", "latin", "latin-ext"],
  variable: "--font-verse",
});

const rozha = Rozha_One({ weight: "400", subsets: ["devanagari", "latin"], variable: "--font-heading" });
const mukta = Mukta({ weight: ["400", "700"], subsets: ["latin", "latin-ext"], variable: "--font-text" });

// Runs before the page is drawn, so a dark page never flashes white.
const applyTheme = `
  try { var saved = localStorage.getItem("gita-study-theme"); } catch (e) {}
  var night = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (night ? "dark" : "light");
`;

// The frame around every page. Each page is placed where {children} is.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tiro.variable} ${rozha.variable} ${mukta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        <SiteMenu />
        {children}
      </body>
    </html>
  );
}
