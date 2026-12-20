import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 160;

// Candidate 8 from candidates.md: concrete, original, and tied directly to missing work.
const excuse = "I cannot come in—my tissues have unionized and are demanding a shorter workday.";

if (excuse.length === 0) {
  throw new Error("Excuse text is empty.");
}

if (excuse.length > MAX_LENGTH) {
  throw new Error(
    `Excuse text is ${excuse.length} characters, which exceeds the ${MAX_LENGTH} character limit.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
