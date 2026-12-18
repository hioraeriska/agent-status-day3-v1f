import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One deadpan status line, written to the output directory.
const status =
  "Day three: I've named your five-minute task, fed it twice, and it asks when you'll finish.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), status + "\n", "utf8");
