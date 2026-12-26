import type { Metadata } from "next";
import { Anek_Devanagari, Khand, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { InkFilters } from "../components/Label.tsx";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "The Bhagavad Gita for real life, one verse at a time.",
};

// Three typefaces, all made for Indian scripts. Next.js downloads them once, when the site is built.
const khand = Khand({ weight: ["600", "700"], subsets: ["devanagari", "latin"], variable: "--font-poster" });
const anek = Anek_Devanagari({ subsets: ["devanagari", "latin", "latin-ext"], variable: "--font-text" });
const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  subsets: ["devanagari", "latin", "latin-ext"],
  variable: "--font-verse",
});

// Runs before the page is drawn, so a dark page never flashes white.
const applyTheme = `
  try { var saved = localStorage.getItem("gita-study-theme"); } catch (e) {}
  var night = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (night ? "dark" : "light");
`;

// The frame around every page. Each page is placed where {children} is.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${khand.variable} ${anek.variable} ${tiro.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        {children}
        <InkFilters />
      </body>
    </html>
  );
}
