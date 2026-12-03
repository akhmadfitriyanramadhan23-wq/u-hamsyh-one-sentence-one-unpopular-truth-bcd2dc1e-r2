// One Sentence, One Unpopular Truth — re-entry #2.
// Writes one brutally honest sentence about unclosed browser tabs to
// /output/entry.txt. Node 22, standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "My 47 open Chrome tabs are not research, they are a to-do list I keep lying to myself about, and each red badge is another chore I have already decided to ignore until tomorrow becomes next week.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_NAME = "entry.txt";

function main(): void {
  const text = SENTENCE.trim();
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: no second sentence may hide behind a period-space
  // followed by a capital letter inside the same line.
  if (/\. [A-Z]/.test(text.slice(0, -1))) {
    throw new Error("entry must be exactly one sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_NAME), text, "utf8");
}

main();
