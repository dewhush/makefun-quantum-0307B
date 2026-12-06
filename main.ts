import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Collapse doesn't hurt. Finishing the sentence does — then they quote my last word as if it were the whole point.";

const MAX_POINTS = 280;

function validateLine(line: string): number {
  const points = Array.from(line).length;
  if (points < 1 || points > MAX_POINTS || /[\r\n]/u.test(line)) {
    throw new Error(
      `Invalid entry: ${points} code points (need 1..${MAX_POINTS}) and no newlines`,
    );
  }
  return points;
}

const points = validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`Read-back mismatch at ${outPath}: entry.txt does not equal the line`);
}

console.log(LINE);
console.log(`Characters: ${points}`);
