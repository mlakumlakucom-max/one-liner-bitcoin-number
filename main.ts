import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// REVISED v2 — sharper causal chain: realized-price breach (first since
// 2023) + quantum-fear liquidations still flushing leveraged longs; the
// $41,800 number is a retest of the $41,000-$42,000 shelf, ~5% below the
// ~$43,900 level at writing, so reason and size of move fit.
const ENTRY =
  "$41,800 at 00:00 UTC on 8 December 2026: quantum-fear liquidations that cut BTC 26% in a week to $40,833 and pushed it below its $45,316 realized price keep flushing leveraged longs, so the $44,000 bounce fades and price retests the $41,000-$42,000 shelf.\n";

if (!ENTRY.trim()) {
  console.error("error: entry text is empty");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
