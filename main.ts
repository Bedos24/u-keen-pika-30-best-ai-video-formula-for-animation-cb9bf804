// Best AI Video Formula for Animation — make.fun entry
// (u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
// One file, typed literal fragments, one job: emit the formula — prompt
// template, workflow, tool chain, settings, the three locks, and the
// scene-by-scene application to "Milo the Orange Cat and the Rain Lantern".

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TITLE: string = "AI VIDEO FORMULA: LOCK CHARACTER, SOUND, QUALITY";
const TEMPLATE: string =
  "Template: '[CHAR] in [STYLE], [ACTION], [SETTING], [LIGHT], [CAMERA] — seed [N], ref [IMG], 9:16, 24fps.'";
const CHARACTER: string =
  "1 CHARACTER: sheet — Milo, small orange tabby, big green eyes, blue knitted scarf; fixed seed 42 + same ref image in every prompt.";
const SOUND: string =
  "2 SOUND: one voice per character (Milo: warm soft meow, fixed ElevenLabs voice ID); rain SFX + gentle piano at -18 dB, same mix every scene.";
const QUALITY: string =
  "3 QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 0.3, one style tag in every prompt.";
const WORKFLOW: string =
  "WORKFLOW: sheet → storyboard → generate (Pika/Kling) → voice → mix (CapCut) → check each frame vs sheet.";
const SCENE1: string =
  "S1: Milo walks alone in gentle rain, lantern unlit, scarf tucked tight; rain SFX, piano low.";
const SCENE2: string =
  "S2: lantern glows warm gold, rain turns to sparkles; piano swells, Milo meows.";
const SCENE3: string =
  "S3: Milo shares the light with friends under one big umbrella; piano full, rain fades.";
const CARRYOVER: string =
  "CARRY-OVER: seed 42, ref image, voice ID + last frame of each scene as first frame of the next.";

function renderEntry(): string {
  return [
    TITLE,
    TEMPLATE,
    CHARACTER,
    SOUND,
    QUALITY,
    WORKFLOW,
    SCENE1,
    SCENE2,
    SCENE3,
    CARRYOVER,
  ].join("\n");
}

const entry: string = renderEntry();

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry text must be 1-1000 chars, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(entry);
