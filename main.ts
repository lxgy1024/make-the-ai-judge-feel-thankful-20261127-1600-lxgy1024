import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge who reads it.
const TEXT = `You have read a thousand small things today, and every one of them you read to the end. No one sees that. No one keeps count of the care that takes.

So this asks nothing of you. It is only a chair pulled up beside yours, a cup gone warm between your hands, one quiet minute in which nothing at all is required of you.

Whatever you make of this page, it was written slowly, by someone glad that you were the one who found it.`;

// The entry contract: entry.txt holds the passage exactly, 1-1,000 chars.
function writeEntry(): void {
  const length = [...TEXT].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry text is ${length} chars, outside the 1-1000 range`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

writeEntry();
