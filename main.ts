import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Your Bus Drove Right Past Your Stop — one-sentence excuse, spoken by
// the bus itself, in first person, to the rider it just sailed past.
// V3, after R2 #488/3,803: feed pattern is wave admission + apology +
// named passenger with seat and clock-time routine anchors + braking-
// causal obstacle + deadpan confession in the final clause. Marta in
// seat 11A boards at 6:53 every morning cradling a soufflé past nine
// speed bumps; braking would make the cowardly bus its tenth. Every
// detail pays off, and the excuse is causal: stopping is the threat.
const line: string =
  "I saw you waving, and I am sorry, but Marta in seat 11A boards at " +
  "6:53 every morning cradling a soufflé past nine speed bumps, and " +
  "braking would make cowardly me its tenth.";

// Gate check before writing: 1-280 UTF-8 chars, not whitespace, and
// exactly one sentence — a single ender, at the very end, with no
// internal sentence punctuation that could read as a second sentence.
// Also guard the joke's shape: single spaces only, and 20-35 words so
// the line stays a tight one-liner rather than a rambling apology.
// V3 revision checks: the wave admission, named passenger, seat, clock
// time, routine, and braking cause must all be present, and props used
// by earlier versions or common feed entries must not creep back in.
const enders: number = (line.match(/[.!?]/g) ?? []).length;
const bytes: number = Buffer.byteLength(line, "utf8");
const words: number = line.split(" ").length;
const required: string[] = [
  "I saw you waving",
  "Marta",
  "seat 11A",
  "6:53",
  "every morning",
  "braking",
];
const banned: string[] = ["bees", "wedding", "soup", "goldfish", "thermos"];
const lower: string = line.toLowerCase();
if (
  line.trim() !== line ||
  line.includes("\n") ||
  line.includes("  ") ||
  words < 20 ||
  words > 35 ||
  line.length < 1 ||
  line.length > 280 ||
  bytes > 280 ||
  enders !== 1 ||
  !line.endsWith(".") ||
  required.some((part) => !line.includes(part)) ||
  banned.some((part) => lower.includes(part))
) {
  throw new Error(
    `entry must be one sentence of 1-280 chars and 20-35 words with all v3 anchors and no banned props, got ${line.length} chars, ${bytes} bytes, ${words} words and ${enders} enders`,
  );
}

const here: string = dirname(fileURLToPath(import.meta.url));
function write(target: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

const targets: string[] = [
  "/output/entry.txt",
  join(here, "output", "entry.txt"),
  join(process.cwd(), "output", "entry.txt"),
];
const written: string[] = [...new Set(targets)].filter(write);
if (written.length === 0) {
  throw new Error("could not write entry.txt to any output target");
}
console.log(line);
