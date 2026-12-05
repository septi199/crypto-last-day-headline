// The Headline From Crypto's Last Day — make.fun bounty entry.
//
// Writes a single newspaper headline, as if printed on crypto's last
// day, to $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output/entry.txt).
// Node 22, no dependencies, fully deterministic: the same bytes on
// every run.
//
// The headline is assembled from two clauses — the death notice and
// the survivors line, in the style of a newspaper obituary — then
// validated against the competition gate (1–200 characters, one
// line, not only whitespace) before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEATH_NOTICE = "Crypto Dies at 17";
const SURVIVORS =
  "Survived by 40,000 Worthless Coins and One Man Still Buying the Dip";

function buildHeadline(): string {
  return `${DEATH_NOTICE}; ${SURVIVORS}`;
}

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`headline must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("headline must be a single non-blank line");
  }
}

const headline = buildHeadline();
assertGate(headline);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline + "\n", "utf8");
