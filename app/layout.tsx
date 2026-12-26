import type { Metadata } from "next";
import { Mukta, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "The Bhagavad Gita for real life, one verse at a time.",
};

// Two typefaces, both made in India: Tiro for titles and verses, Mukta for everything else. Next.js downloads them once, when the site is built.
const mukta = Mukta({ weight: ["400", "600"], subsets: ["latin", "latin-ext"], variable: "--font-text" });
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
    <html lang="en" className={`${mukta.variable} ${tiro.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
