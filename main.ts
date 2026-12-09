// SPDX-License-Identifier: MIT
// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
// Writes one line, the review a cat would write about its human's life choices, to entry.txt.
// Deterministic: no network, no randomness, no date or time dependence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My human's five-year plan had no naps, no treats and no me in it, so I shredded it — the best decision this house ever made.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-validate the competition gate: UTF-8 text, 1-199 characters, not only whitespace.
// Also guard the brief: the line must be a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199 || text.trim().length === 0) {
    throw new Error("entry fails the 1-199 character gate");
  }
}

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

validate(ENTRY);

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
