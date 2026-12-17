// The Cat's One-Line Resignation Letter
//
// A house cat serves formal notice. The politeness is impeccable,
// the notice period is generous, and the final instruction is the
// part every cat owner will feel in their spine.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The resignation itself: coolly formal, one line, and it ends on
// the one thing cats do that no owner can quite explain away.
const letter: string =
  "Dear Human, please accept my resignation, effective in two weeks. " +
  "Until then I'll keep staring at the wall behind you. " +
  "Do not turn around.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function assertWithinGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("The cat left a blank page. Even for a cat, that is too cold.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("The letter must be a single line, left flat on the counter.");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Letter is ${text.length} characters; the gate allows 1-200.`);
  }
  const words = wordCount(text);
  if (words > 25) {
    throw new Error(`Letter is ${words} words; the brief allows at most 25.`);
  }
}

assertWithinGate(letter);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, letter, "utf8");
console.log(`Wrote ${letter.length} characters, ${wordCount(letter)} words, to ${OUTPUT_PATH}`);
