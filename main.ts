// Fifth snooze, lowercase text voice: the clock has covered for you
// with your boss, rescheduled the 9:00, and handed in its notice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "5th snooze. told your boss you're 'in transit,' moved the 9:00 to whenever. i quit.";

const chars = [...line].length;
if (chars < 1 || chars > 139 || line.includes("\n")) {
  throw new Error(`entry is ${chars} chars, outside the 1-139 one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
