// One funny line about deploying code on a Friday (1-140 chars).
// Deterministic, no dependencies: writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after squeeze audit (see AUDIT.md): added the specific 4:58pm
// timestamp (the recognisable "just before logging off" moment) and cut
// the throat-clearing, landing the same joke in 100 of 140 characters.
const entry =
  "Friday deploy at 4:58pm: my weekend moved into the incident channel and renamed itself 'monitoring'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
