import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the funniest excuse for missing the morning standup meeting.
// Exactly 178 characters, a single line, no trailing newline.
const LINE =
  "Sorry I missed standup \u2014 my neighbour's parrot learned my Slack ping and has been answering 'on it' to every message since 7am, so I genuinely believed the meeting was cancelled.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644); // guarantee world-readable even under a strict umask
