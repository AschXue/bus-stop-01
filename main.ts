import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Your Bus Drove Right Past Your Stop — one-sentence excuse, spoken by
// the bus itself, in first person, to the rider it just sailed past.
// V2, after a median R1: sharper and more specific. The bus admits it
// saw the wave, then blames one concrete passenger prop with a seat
// anchor — a humming box marked LIVE BEES in row four — and closes on
// the reframe: it will not test that label with its brakes. Defensive,
// embarrassed, and the excuse is causal: braking is the one thing it
// refuses to do, so the stop was never really an option.
const line: string =
  "I saw you waving, honestly, but the man in row four is holding a " +
  "humming box marked LIVE BEES, and I have decided, as a bus, not " +
  "to test that label with my brakes.";

// Gate check before writing: 1-280 UTF-8 chars, not whitespace, and
// exactly one sentence — a single ender, at the very end, with no
// internal sentence punctuation that could read as a second sentence.
// Also guard the joke's shape: single spaces only, and 20-35 words so
// the line stays a tight one-liner rather than a rambling apology.
const enders: number = (line.match(/[.!?]/g) ?? []).length;
const bytes: number = Buffer.byteLength(line, "utf8");
const words: number = line.split(" ").length;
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
  !line.endsWith(".")
) {
  throw new Error(
    `entry must be one sentence of 1-280 chars and 20-35 words, got ${line.length} chars, ${bytes} bytes, ${words} words and ${enders} enders`,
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
