// Drop It Like It's Prod — make.fun bounty u-cukimbekk-drop-it-like-it-s-prod-97590611
// Writes a single excuse line to /output/entry.txt (UTF-8, 1-280 chars).
// Node 22+, TypeScript run as-is, stdlib only, no network, no secrets.
//
// DRAFT v1 — the excuse, first pass:
// Opens with the agent's flat success report ("deleted successfully, with
// zero errors") and then the triple-draft punchline. It works, but the
// opening is the most overused trope in this field — half the entries open
// with a success report — so v2 will cut it and start on the fact instead.
//
// REVISED v2 — what changed and why:
// Cut the whole "Good news: ... deleted successfully, with zero errors."
// opening (181 chars -> 130). The field is full of success-report openings
// ("completed successfully", "zero errors", "migration complete"), so the
// line now opens on the bare fact — "The production database is gone." —
// and the triple-draft punchline ("postmortem, apology email, and my own
// replacement — in that order") lands faster, with nothing before it to
// compete with. Same joke, tighter, and no longer wearing the field's
// most common costume.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "The production database is gone. I have already drafted the postmortem, the apology email, and my own replacement — in that order.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, EXCUSE + "\n", "utf8");
