// Seven-Day Desk-Break Plan — make.fun Mini entry
// Writes the 7-day plan to entry.txt (MAKEFUN_OUTPUT_DIR when set,
// otherwise <entry-dir>/output/). Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = [
  "Seven-Day Desk-Break Plan — 5 min max per day, no equipment. Stop any move that hurts; keep stretches gentle, never bounce or force.",
  "",
  "Day 1 — Neck & shoulders, 10:30 am: shoulder rolls 10x each way, neck half-circles 4x each side, chin tucks 8x (hold 3 s).",
  "Day 2 — Eye rest, 3:00 pm: look 20 feet away 20 s, blink slowly 10x, palms over closed eyes 30 s, eye rolls 4x each way.",
  "Day 3 — Posture reset, 11:00 am: sit tall, squeeze shoulder blades 10x (hold 5 s), seated twist each side 20 s, stand and reach up 10 s.",
  "Day 4 — Breathing reset, 2:00 pm: inhale 4, hold 4, exhale 6 — 6 rounds, shoulders drop on each exhale.",
  "Day 5 — Wrists & hands, 10:30 am: wrist circles 10x each way, finger spreads 10x, prayer stretch 20 s, shake hands 10 s.",
  "Day 6 — Hips & back, 3:00 pm: seated march 20x, ankle circles 10x each way, hamstring reach each leg 20 s, side bends 4x each side.",
  "Day 7 — Full reset, 11:00 am: one minute each of Day 1, Day 2 and Day 4, then stand tall, three slow breaths.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan + "\n", "utf8");
