import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A disappointed alien tourist files his one-star review of Earth:
// one specific grievance, deadpan, closing on a verdict.
const line =
  "The locals queue for hours to buy water in plastic, then throw the plastic into the water. One star; leaving a review was the best part of the trip.";

// Write exactly the review, no trailing newline, so the entry is 1-250 chars.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
