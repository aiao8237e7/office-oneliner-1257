import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One office joke: a concrete break-room scene with an earned twist.
// Setup promises collaboration; the punchline delivers it, in the worst way.
const JOKE =
  "My boss said our open-plan office would boost collaboration. He was right: now instead of one person ignoring my emails, all forty of us do it together in real time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
