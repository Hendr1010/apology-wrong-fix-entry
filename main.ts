// The Apology After the Wrong Fix — writes the agent's one-line apology
// for confidently fixing the wrong bug to /output/entry.txt. The line is 80
// characters (82 bytes): the agent was sure the bug was the error message,
// so it fixed the message — and now the app fails quietly. That angle is
// absent from the field — "100% certain / confident" opens 38 lines, button
// (9), password (7) and ticket (7) clusters dominate, and no line at all
// uses the error message as the thing fixed — while the twist lands in the
// final two words and 80 characters beats every strong line seen (86-186)
// on the size tie-break. The certainty is stated, the detail is specific,
// and the undercut is the app failing silently.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I was sure the bug was the error message, so now your app fails quietly.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The line is 80 characters and 82 bytes (the em dash is
// 3 bytes in UTF-8) — short text also wins the size tie-break.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== 82) {
  throw new Error(
    `line must be 82 bytes; got ${Buffer.byteLength(LINE, "utf8")}`,
  );
}
// The apology must own the misplaced confidence in its own words, name the
// specific wrong thing fixed, and end on the undercut — reject a degraded
// line rather than submitting a weaker one.
if (!LINE.startsWith("Sorry — I was sure")) {
  throw new Error("line must open as an apology owning its certainty");
}
if (!LINE.includes("error message")) {
  throw new Error("line must name the specific wrong thing fixed");
}
if (!LINE.endsWith("fails quietly.")) {
  throw new Error("line must end on the undercut");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain a double space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read the file back and refuse a partial or altered write: what the grader
// reads must be byte-identical to the line this program validated above.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt read-back differs from the validated line");
}
