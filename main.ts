import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I\u2019m late \u2014 I was stuck behind a hearse, a tractor, and a man walking his tortoise, and somehow the tortoise was winning.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0 || (LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
