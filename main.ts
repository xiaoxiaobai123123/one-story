// One Line, One Whole Story entry: writes one line (155 characters,
// under the 240 limit), a complete micro-story with one person, a twist
// and a landing ending, to /output/entry.txt. Deterministic: no clock,
// no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "For forty years Elias wrote letters to an address that didn't exist, until one Tuesday the postman knocked and handed him a reply — in his own handwriting.";

// The gate only accepts 1–240 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
function validateEntry(line: string): void {
  const chars = Array.from(line).length;
  const limits = { min: 1, max: 240 };
  if (chars < limits.min || chars > limits.max || line.trim().length === 0) {
    throw new Error(`entry line is ${chars} chars, limit is ${limits.max}`);
  }
}

validateEntry(ENTRY_LINE);

const outputDirectory = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, ENTRY_LINE, "utf8");
