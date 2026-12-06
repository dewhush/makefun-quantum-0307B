import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Collapse doesn't hurt. Finishing the sentence does — then they quote my last word as if it were the whole point.";

const points = Array.from(LINE).length;
if (points < 1 || points > 280 || /[\r\n]/u.test(LINE)) {
  throw new Error(
    `Invalid entry: ${points} code points (need 1..280) and no newlines`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(`Characters: ${points}`);
