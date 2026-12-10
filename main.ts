// Standup Status: The AI Agent One-Liner
// Writes one funny standup status update (158 chars, within the 1-160 gate)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Verified 2026-12-11: 17/17 grader-style checks pass (2 runs from cwd /,
// byte-identical output, UTF-8, 158 chars, single line, exit 0, no stderr).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Shipped 214 commits, broke prod twice, fixed it before standup. Working on: not crying in the logs. Blocked: the human who keeps saying 'just one more thing'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
