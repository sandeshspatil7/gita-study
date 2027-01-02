"use client";

// Share one verse: a clean picture of it to send to a friend, and a link that opens this very verse.
// The picture is drawn in the reader's own browser from the verse itself (Sanskrit, how to say it, Besant's
// English), so nothing is sent anywhere until they choose to share it.

import { useState } from "react";

type Props = { id: string; sanskrit: string[]; iast: string[]; english: string; place: string };

const W = 1080;
const H = 1350;

// next/font renames each typeface, so read the real family names off the page.
function family(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

// Breaks text into lines that fit the width.
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > width && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

async function drawCard({ id, sanskrit, iast, english, place }: Props): Promise<Blob> {
  const verseFont = family("--font-verse", "serif");
  const bookFont = family("--font-book", "serif");
  const textFont = family("--font-text", "sans-serif");
  // Wait for the typefaces. A face that fails to load (like a local fallback) must not stop the picture.
  await Promise.all(
    [
      [`44px ${verseFont}`, sanskrit.join(" ")],
      [`40px ${bookFont}`, english],
      [`italic 30px ${bookFont}`, iast.join(" ")],
      [`600 28px ${textFont}`, "Bhagavad Gita"],
    ].map(([font, text]) => document.fonts.load(font, text).catch(() => [])),
  );

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // The night band from the home page, with one pool of lamp light.
  ctx.fillStyle = "#151a30";
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(170, 170, 0, 170, 170, 560);
  glow.addColorStop(0, "rgba(242, 179, 61, 0.30)");
  glow.addColorStop(1, "rgba(242, 179, 61, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const left = 100;
  const width = W - left * 2;

  // Sizes that fit: the Sanskrit on its printed lines, the English as large as the space allows.
  let size = 58;
  ctx.font = `${size}px ${verseFont}`;
  while (sanskrit.some((l) => ctx.measureText(l).width > width) && size > 30) {
    size -= 2;
    ctx.font = `${size}px ${verseFont}`;
  }
  ctx.font = `italic 30px ${bookFont}`;
  const iastLines = iast.flatMap((l) => wrap(ctx, l, width));
  let englishSize = 52;
  ctx.font = `${englishSize}px ${bookFont}`;
  let lines = wrap(ctx, english, width);
  const heightOf = () =>
    74 + 110 + sanskrit.length * size * 1.55 + 16 + iastLines.length * 44 + 36 + 76 + lines.length * englishSize * 1.4;
  while (heightOf() > H - 330 && englishSize > 28) {
    englishSize -= 2;
    ctx.font = `${englishSize}px ${bookFont}`;
    lines = wrap(ctx, english, width);
  }

  // Centre the whole verse between the top edge and the footer.
  let y = Math.max(140, (H - 200 - heightOf()) / 2 + 40);

  ctx.fillStyle = "#f2b33d";
  ctx.font = `600 32px ${textFont}`;
  ctx.fillText(`Bhagavad Gita ${id}`, left, y);
  ctx.fillStyle = "rgba(238, 234, 246, 0.7)";
  ctx.font = `400 28px ${textFont}`;
  y += 46;
  ctx.fillText(place, left, y);

  // The Sanskrit, line by line as it is printed.
  y += 110;
  ctx.fillStyle = "#eeeaf6";
  ctx.font = `${size}px ${verseFont}`;
  for (const line of sanskrit) {
    ctx.fillText(line, left, y);
    y += size * 1.55;
  }

  // How to say it.
  y += 16;
  ctx.fillStyle = "rgba(238, 234, 246, 0.72)";
  ctx.font = `italic 30px ${bookFont}`;
  for (const line of iastLines) {
    ctx.fillText(line, left, y);
    y += 44;
  }

  // A thin line in marigold, then Besant's English.
  y += 36;
  ctx.fillStyle = "#f2b33d";
  ctx.fillRect(left, y, 80, 4);
  y += 76;
  ctx.fillStyle = "#ffffff";
  ctx.font = `${englishSize}px ${bookFont}`;
  for (const line of lines) {
    ctx.fillText(line, left, y);
    y += englishSize * 1.4;
  }

  // Footer: whose English it is, and where to read more.
  ctx.fillStyle = "rgba(238, 234, 246, 0.72)";
  ctx.font = `400 28px ${textFont}`;
  ctx.fillText("English by Annie Besant, 1922", left, H - 124);
  ctx.fillStyle = "#f2b33d";
  ctx.font = `600 28px ${textFont}`;
  ctx.fillText(window.location.host, left, H - 78);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No picture"))), "image/png"),
  );
}

export function ShareVerse(props: Props) {
  const [status, setStatus] = useState("");
  const [picture, setPicture] = useState<string | null>(null);
  const link = () => `${window.location.origin}/chapters/${props.id.replace(".", "/")}`;

  async function shareImage() {
    setStatus("Making the picture…");
    let blob: Blob;
    try {
      blob = await drawCard(props);
    } catch {
      setStatus("Couldn’t make the picture on this device.");
      return;
    }
    const file = new File([blob], `gita-${props.id}.png`, { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `Bhagavad Gita ${props.id}: ${link()}` });
        setStatus("");
        return;
      }
    } catch (error) {
      // Closing the share sheet is the reader's choice, not a failure.
      if ((error as Error).name === "AbortError") {
        setStatus("");
        return;
      }
    }
    // No share sheet here, as on most laptops: show the picture with a button to save it.
    if (picture) URL.revokeObjectURL(picture);
    setPicture(URL.createObjectURL(blob));
    setStatus("");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link());
      setStatus("Link copied. It opens this verse.");
    } catch {
      setStatus(link());
    }
  }

  return (
    <div className="share-verse">
      <button type="button" className="other-button" onClick={shareImage}>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path d="M10 13V3m0 0-3.5 3.5M10 3l3.5 3.5M4 11v5.5h12V11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Share as a picture
      </button>
      <button type="button" className="text-button" onClick={copyLink}>
        Copy link
      </button>
      <span className="small" aria-live="polite">
        {status}
      </span>
      {picture && (
        <figure className="share-preview">
          <img src={picture} alt={`Bhagavad Gita ${props.id}, as a picture to share`} width={270} height={338} />
          <figcaption>
            <a className="main-button" href={picture} download={`gita-${props.id}.png`}>
              Save the picture
            </a>
            <button type="button" className="text-button" onClick={() => setPicture(null)}>
              Close
            </button>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
