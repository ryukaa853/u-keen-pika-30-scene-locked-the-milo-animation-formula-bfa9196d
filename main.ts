// Scene-Locked: The Milo Animation Formula
// make.fun bounty u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
// Writes the scene-locked animation formula to /output/entry.txt.
// Gate: UTF-8 text, 1-1000 characters, not only whitespace. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO FORMULA — Scene-Locked v1
LOCK (paste verbatim into every shot prompt): Milo, small orange tabby, cream belly, white chest blaze, green eyes, pink nose, blue scarf; 3D Pixar-style, soft fur, big head, short legs, head:body 1:1.2. Never reword it.
STORY — 5 shots x 4s, 24fps: 1 Rainy street: Milo under awning, rain streaks, cold blue. 2 Alley: follows glowing paper lantern, warm amber spills. 3 Lantern lifts: Milo reaches, paw up, hum swells. 4 Rooftop: lantern rises, rain thins, gold rim light. 5 Glow: Milo curled by lantern, amber wash, rain stops.
SOUND LOCK: rain bed -18dB all shots; lantern hum 220Hz sine -24dB from shot 2; piano motif C-E-G, 72bpm; no dialogue, one meow shot 3.
PIPELINE: Midjourney v6 --ar 16:9 --style raw keyframes -> Runway Gen-4, motion 5, camera fixed -> Topaz 4K -> DaVinci: teal shadows / amber highlights, LUT RainGold, grain 8.
CHECK: freeze frame 1 vs 5 — same cat, same scarf; if drift, re-seed the keyframe.
Seed 42 fixed for every keyframe.`;

// Validate against the sealed gate before writing.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
