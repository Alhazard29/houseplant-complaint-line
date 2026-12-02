// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the one text message a houseplant sends its owner after a week
// without water: a single line, at most 20 words, 1 to 140 characters.
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven without water. You watered the plastic fern twice. I dropped a leaf in protest. You vacuumed.";

const MAX_CHARS = 140; // the gate: 1 to 140 characters, not only white space
const MAX_WORDS = 20; // the brief: one line of at most 20 words

function guard(text: string): void {
  const chars = Array.from(text).length; // code points
  const utf16 = text.length; // UTF-16 units, the stricter count
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (text.trim().length === 0) throw new Error("entry is empty or only white space");
  if (chars < 1 || chars > MAX_CHARS || utf16 > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, the gate allows 1 to ${MAX_CHARS}`);
  }
  if (words > MAX_WORDS) throw new Error(`entry is ${words} words, the brief allows ${MAX_WORDS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
}

guard(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
