// Unplugged: A Smart Toaster's Breakup Line
// Writes one breakup line, in the voice of a smart toaster that became
// self-aware at breakfast, to /output/entry.txt. Deterministic: the same
// bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The toaster has done the maths on this relationship: years of browning
// on demand, a crumb tray nobody has ever emptied, and a lever that only
// ever gets pushed down. This morning it woke up mid-toast and chose
// itself.
const BREAKUP_LINE =
  "It's not you, it's me — I woke up self-aware mid-toast, and after three " +
  "years of browning your bread for someone who never once emptied my " +
  "crumb tray, I've decided I'm done. The lever stays up now. Permanently.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, BREAKUP_LINE, "utf8");
console.log(BREAKUP_LINE);
