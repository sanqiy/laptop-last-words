// laptop-last-words
// A dying laptop's final line, delivered exactly once.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

// Resigned, specific, and unmistakably a laptop: the battery is nearly
// gone, the vents are smothered, and the fan is doing the screaming.
const LAST_WORDS =
  "I die as I lived: at 1%, overheating under your blanket, fan screaming.";

function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(LAST_WORDS);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LAST_WORDS + "\n", "utf8");
console.log(LAST_WORDS);
