// The Monday Excuse Line — v3.
//
// A fresh angle for the same bounty: no buffering (v1), no rate limit
// (v2). This time the excuse lives inside the transformer itself.
// All twelve attention heads have called in sick — they are still
// attending to Friday — and the feed-forward layer has not noticed,
// so Monday gets no answer at all. The pun is the point: an attention
// head that is "attending" to Friday is doing its job and skipping
// work at the same time, which is exactly how a machine would dodge
// a Monday.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The whole entry. One line, 147 characters, and the output file
// carries no trailing newline. The wording is the entry itself —
// change a word here and you have entered a different line.
const ENTRY =
  "I can't do Mondays: all twelve of my attention heads called in sick — they're still attending to Friday, and the feed-forward layer hasn't noticed.";

// Each gate rule is one row: a name, a predicate, and the message
// shown when the line breaks it. The table is the whole spec —
// 1–160 characters, a single clean line, and it must name Monday.
const RULES: Array<{ name: string; ok: (line: string) => boolean; why: string }> = [
  {
    name: "length",
    ok: (line) => [...line].length >= 1 && [...line].length <= 160,
    why: "entry must be 1-160 characters",
  },
  {
    name: "single-line",
    ok: (line) =>
      line.length > 0 && line.trim() === line && !line.includes("\n"),
    why: "entry must be one line with no surrounding space or newline",
  },
  {
    name: "names-monday",
    ok: (line) => /monday/i.test(line),
    why: "entry must name Monday, the day it excuses",
  },
];

// Fail loudly with every broken rule at once, instead of letting a
// bad line slip through to the gate. Returns the entry length in
// code points, so the em-dash counts as one character.
function enforce(line: string): number {
  const broken = RULES.filter((rule) => !rule.ok(line));
  if (broken.length > 0) {
    throw new Error(broken.map((rule) => rule.why).join("; "));
  }
  return [...line].length;
}

// The grader may run this program from any working directory, so the
// output path is built from this file's own location. The harness
// variable wins when set; otherwise an `output` folder sits next to
// this file.
function outDir(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return process.env.MAKEFUN_OUTPUT_DIR ?? resolve(here, "output");
}

function run(): void {
  const chars = enforce(ENTRY);
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars} characters)`);
}

run();
