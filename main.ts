// Funniest One-Line Review of Being Human Wins
// Slug: u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
// Gate: 1-180 chars, single sentence, 25 words or fewer, closes with star rating
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Great graphics, terrible battery life, and the subscription renews itself with rent, back pain, and passwords. ★★☆☆☆";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
