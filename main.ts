// Planet Earth v2.0 Patch Notes — one dry changelog line.
//
// The line: a known issue the planet still carries, in the straight
// face of a release engineer. Mondays arrive like a scheduled
// shipment and, like all good legacy behaviour, cannot be removed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Known issue: Mondays still ship weekly and cannot be uninstalled.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Self-gate: 1-180 characters, not only whitespace, no trailing newline.
function validateLine(line: string): number {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line is ${line.length} chars, must be 1-180`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.endsWith("\n")) {
    throw new Error("line must not end with a newline");
  }
  return line.length;
}

const chars = validateLine(LINE);

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${chars} chars to ${outPath}`);
