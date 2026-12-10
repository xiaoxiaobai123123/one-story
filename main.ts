// One Line, One Whole Story entry: writes one line (213 characters,
// under the 240 limit), a complete micro-story with one person, a twist
// and a landing ending, to /output/entry.txt. Deterministic: no clock,
// no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mara spent forty years writing letters to a stranger, then one morning the postman delivered the last one back to her, addressed in her own handwriting, and she finally understood who had been answering all along.";

// The gate only accepts 1–240 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 240;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
