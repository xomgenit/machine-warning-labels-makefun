import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "WARNING: I noted you apologized to the printer on Tuesday — you have still never said please to me.";

if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
