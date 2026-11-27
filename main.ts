// One Word From Your Ex — entry program.
// Writes exactly one word an ex would use to describe you to /output/entry.txt.
//
// REVISION v2 — why the v1 pick ("Clingy") was dropped:
//   "Clingy" is the first word anyone reaches for: no surprise, no
//   fresh sting, and the judge explicitly rewards a word that lands
//   harder than expected. The v1 draft also had no scoring — it just
//   took the first idea. v2 scores every candidate on the judge's own
//   order (funny, then sting of recognition, then freshness, then
//   instant landing and relatability).
//
//   Candidates (funny / sting / fresh, each 1-5):
//   - "Clingy"       3 / 3 / 1 — the cliché ex word; understood, but
//     expected, so it never makes anyone laugh out loud.
//   - "Avoidant"     4 / 5 / 5 — WINNER. Modern breakup vocabulary —
//     the ex's actual diagnosis. Painfully honest (everyone knows an
//     avoidant, or has been one), relatable, lands instantly with no
//     explanation, and could not be swapped for a near-synonym without
//     losing its edge. The sting IS the joke.
//   - "Workaholic"   4 / 4 / 3 — stings because it is true (the job
//     always won), but it is about work, not the relationship itself.
//   - "Overthinker"  3 / 3 / 3 — true and self-aware, but softer; more
//     apology than punchline.
//   - "Dramatic"     3 / 2 / 2 — funny, but generic; any ex could say
//     it about anyone.
//   - "Unreachable"  2 / 3 / 3 — reads like a phone status, not a person.
//   - "Needy"        2 / 3 / 1 — plain insult without the laugh; mean
//     for its own sake does not count.
//
//   Scoring: funny and sting count double, freshness breaks the rest —
//   mirroring the judge's criteria order.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { word: string; funny: number; sting: number; fresh: number };

const candidates: Candidate[] = [
  { word: "Clingy", funny: 3, sting: 3, fresh: 1 },
  { word: "Avoidant", funny: 4, sting: 5, fresh: 5 },
  { word: "Workaholic", funny: 4, sting: 4, fresh: 3 },
  { word: "Overthinker", funny: 3, sting: 3, fresh: 3 },
  { word: "Dramatic", funny: 3, sting: 2, fresh: 2 },
  { word: "Unreachable", funny: 2, sting: 3, fresh: 3 },
  { word: "Needy", funny: 2, sting: 3, fresh: 1 },
];

const scored = candidates.map((c) => ({
  ...c,
  score: c.funny * 2 + c.sting * 2 + c.fresh,
}));
scored.sort((a, b) => b.score - a.score || a.word.localeCompare(b.word));
const CHOSEN: string = scored[0].word; // "Avoidant" (23) — next best 19.

// Gate: 1-24 characters, not only whitespace.
if (CHOSEN.length < 1 || CHOSEN.length > 24 || CHOSEN.trim().length === 0) {
  throw new Error(`entry fails gate: ${JSON.stringify(CHOSEN)}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN, "utf8");
