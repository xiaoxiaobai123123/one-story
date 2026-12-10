// One whole tiny story in a single line, written out by this script.
// Deterministic: no clock, no network, no randomness.
import * as fs from "node:fs";

const TALE =
  "For forty years Elias wrote letters to an address that didn't exist, until one Tuesday the postman knocked and handed him a reply — in his own handwriting.";

function checkSize(s: string): void {
  const n = [...s].length;
  if (n < 1 || n > 240) throw new Error(`length ${n} outside 1-240`);
}
checkSize(TALE);

const out = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/entry.txt`, TALE, "utf8");
