import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Your Bus Drove Right Past Your Stop — one-sentence excuse, spoken by
// the bus itself, in first person, to the rider it just sailed past.
// The excuse is physical, not traffic: a three-tier wedding cake was
// left on the back seat two stops ago, so braking honestly would send
// the bride and groom through the rear window. One concrete prop, one
// confession, punchline in the final clause.
const line: string =
  "I saw you waving, honestly, but someone left a three-tier wedding " +
  "cake on my back seat two stops ago and I have been driving ever " +
  "since like a hearse in a hurry, because one honest brake and the " +
  "bride and groom were going through my rear window.";

// Gate check before writing: 1-280 UTF-8 chars, not whitespace, and
// exactly one sentence — a single ender, at the very end, with no
// internal sentence punctuation that could read as a second sentence.
const enders: number = (line.match(/[.!?]/g) ?? []).length;
const bytes: number = Buffer.byteLength(line, "utf8");
if (
  line.trim() !== line ||
  line.includes("\n") ||
  line.length < 1 ||
  line.length > 280 ||
  bytes > 280 ||
  enders !== 1 ||
  !line.endsWith(".")
) {
  throw new Error(
    `entry must be one sentence of 1-280 chars, got ${line.length} chars, ${bytes} bytes and ${enders} enders`,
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
