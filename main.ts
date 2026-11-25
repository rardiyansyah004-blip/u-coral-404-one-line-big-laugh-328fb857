// One Line, Big Laugh — entry program.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-200 chars).
// makefun anchor 6b196b8c043a53aeba7302cf4044670ce1d78759 round 34271704

import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

// The line: Wi-Fi down ten minutes, and suddenly the whole household
// are strangers who just met in their own living room.
const SENTENCE_A = "The Wi-Fi went down for ten minutes.";
const SENTENCE_B =
  "We all looked at each other like strangers who had just met in our own living room.";

const MAX_CHARS = 200;

function main(): void {
  const line = [SENTENCE_A, SENTENCE_B].join(" ").trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  nodeFs.mkdirSync(dir, { recursive: true });
  const file = nodePath.join(dir, "entry.txt");
  nodeFs.writeFileSync(file, line, "utf8");
  console.log(`wrote ${line.length} chars to ${file}`);
}

main();
