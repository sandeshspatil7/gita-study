// Turns Devanagari into IAST (Roman letters with accents), one letter at a time.

const vowels: Record<string, string> = {
  अ: "a", आ: "ā", इ: "i", ई: "ī", उ: "u", ऊ: "ū", ऋ: "ṛ", ॠ: "ṝ", ऌ: "ḷ",
  ए: "e", ऐ: "ai", ओ: "o", औ: "au",
};

// The same vowels, as the signs written onto a consonant.
const vowelSigns: Record<string, string> = {
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "ṛ", "ॄ": "ṝ", "ॢ": "ḷ",
  "े": "e", "ै": "ai", "ो": "o", "ौ": "au",
  "्": "", // the "no vowel" sign
};

const consonants: Record<string, string> = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ṅ",
  च: "c", छ: "ch", ज: "j", झ: "jh", ञ: "ñ",
  ट: "ṭ", ठ: "ṭh", ड: "ḍ", ढ: "ḍh", ण: "ṇ",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", व: "v",
  श: "ś", ष: "ṣ", स: "s", ह: "h",
};

const others: Record<string, string> = {
  "ं": "ṃ", "ः": "ḥ", "ँ": "m̐", "ऽ": "’", "ॐ": "oṃ",
  "।": "", "॥": "", " ": " ", "\n": "\n",
};

export function toIast(devanagari: string): string {
  const letters = [...devanagari];
  let result = "";

  letters.forEach((letter, i) => {
    if (letter in consonants) {
      // A consonant carries a short "a" unless a vowel sign follows it.
      const hasSign = (letters[i + 1] ?? "") in vowelSigns;
      result += consonants[letter] + (hasSign ? "" : "a");
    } else if (letter in vowelSigns) {
      // A vowel sign only makes sense straight after a consonant.
      if (!((letters[i - 1] ?? "") in consonants)) {
        throw new Error(`Misplaced sign "${letter}" in: ${devanagari}`);
      }
      result += vowelSigns[letter];
    } else {
      const roman = vowels[letter] ?? others[letter];
      if (roman === undefined) {
        throw new Error(`Unknown letter "${letter}" in: ${devanagari}`);
      }
      result += roman;
    }
  });

  return result.trim();
}
