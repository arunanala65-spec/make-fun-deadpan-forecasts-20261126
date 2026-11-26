import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "In Bramblewick, 52 with northwest winds at 8 and intermittent pea-sized hail; the pea cannery denies involvement, and the 6:10 will run on time.";

const chars = [...entry].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1 to 160 characters, got ${chars}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
