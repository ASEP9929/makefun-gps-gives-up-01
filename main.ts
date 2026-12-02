// Where the GPS Finally Gives Up — entry program.
// Writes the one line the GPS says out loud at the moment it gives up.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "You drove past the same cow three times and still argued with me. I'm done — ask the cow.";

// Gate (RULES): UTF-8 text, 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  console.error(`entry fails gate: ${ENTRY.length} chars`);
  process.exit(1);
}
if (new TextDecoder("utf-8", { fatal: true }).decode(new TextEncoder().encode(ENTRY)) !== ENTRY) {
  console.error("entry is not valid UTF-8");
  process.exit(1);
}

const targets = [
  "/output/entry.txt",
  join(process.cwd(), "output", "entry.txt"),
];

for (const target of targets) {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
}

console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
