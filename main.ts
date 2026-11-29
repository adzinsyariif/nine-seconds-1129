// Nine seconds before the deadline — entry program for a video-on-X bounty.
// The scored entry is the public X post itself (native video + counts).
// This Node 22 program has one job: copy POST.json from the repo root
// into the output directory the gate reads. Standard library only,
// no network, no clock reads, so two runs always write the same bytes.
// Local check: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputRoot, { recursive: true });

try {
  copyFileSync(join(repoRoot, "POST.json"), join(outputRoot, "POST.json"));
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POST.json from ${repoRoot}: ${detail}`);
  process.exit(1);
}
