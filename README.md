# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Bedos24/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Bedos24/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video: prompt template, workflow, tool chain and exact settings that lock one character, one sound and one look across every scene — then applied scene by scene to "Milo the Orange Cat and the Rain Lantern" (3 scenes). `main.ts` is a single file of typed literal fragments assembled by one render function into the entry text, guarded to 1–1000 characters, and written to `/output/entry.txt`.

The entry:

> AI VIDEO FORMULA: LOCK CHARACTER, SOUND, QUALITY
> Template: '[CHAR] in [STYLE], [ACTION], [SETTING], [LIGHT], [CAMERA] — seed [N], ref [IMG], 9:16, 24fps.'
> 1 CHARACTER: sheet — Milo, small orange tabby, big green eyes, blue knitted scarf; fixed seed 42 + same ref image in every prompt.
> 2 SOUND: one voice per character (Milo: warm soft meow, fixed ElevenLabs voice ID); rain SFX + gentle piano at -18 dB, same mix every scene.
> 3 QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 0.3, one style tag in every prompt.
> WORKFLOW: sheet → storyboard → generate (Pika/Kling) → voice → mix (CapCut) → check each frame vs sheet.
> S1: Milo walks alone in gentle rain, lantern unlit; rain SFX, piano low.
> S2: lantern glows warm gold, rain turns to sparkles; piano swells, Milo meows.
> S3: Milo shares the light with friends under one big umbrella; piano full, rain fades.
> CARRY-OVER: seed 42, ref image, voice ID + last frame of each scene as first frame of the next.

Bounty: https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
