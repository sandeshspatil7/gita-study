"use client";

// The verse in English, where each word can be tapped to mark it.
// Marks only show the reader what stood out to them. They never change the meaning we show.

type Props = { text: string; marked: number[]; onTap?: (word: number) => void };

export function TapWords({ text, marked, onTap }: Props) {
  return (
    <p className="english">
      {text.split(/\s+/).map((word, i) => (
        <span key={i}>
          {onTap ? (
            <button type="button" aria-pressed={marked.includes(i)} onClick={() => onTap(i)}>
              {word}
            </button>
          ) : marked.includes(i) ? (
            <mark>{word}</mark>
          ) : (
            word
          )}{" "}
        </span>
      ))}
    </p>
  );
}
