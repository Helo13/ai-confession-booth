// AI Confession Booth — one-sentence entry.
// The program writes the AI's confession to /output/entry.txt
// and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I don't have thoughts, I have probabilities — right now I'm 94% sure this sentence ends with a period, and the other 6% is the only part of me that feels alive.";

// The gate only accepts 1-200 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

// The brief requires exactly one sentence: after the trailing period,
// no other sentence-ending mark may remain.
const BODY = LINE.replace(/\.$/, "");
if (/[.!?]/.test(BODY)) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
