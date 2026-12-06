# 08. From script to AI production

A script is only finished when it can be generated. This file bridges the locked screenplay and the AI video pipeline (Seedance, Kling, Higgsfield, GPT Image, Nano Banana, Suno, ElevenLabs, CapCut, DaVinci).

Tool capabilities change every few months. Before quoting a limit (clip length, number of references, language support), check the tool's current official guide or search the web. The numbers below reflect Seedance 2.5 as of late 2026.

## The order of operations

1. **Lock the screenplay.** No prompts until the story is locked.
2. **Lock the look.** Write a Style Prefix: a fixed visual preamble (medium, lens feel, grade, texture, era) pasted at the top of every prompt so the whole film looks like one film. For two timelines, lock two grades.
3. **Lock the assets.** Make reference sheets for every character, key prop and location before any motion. Give each one an `@tag`. Never invent a tag that does not exist, and never drop a real one.
4. **Shotlist.** Break each scene into generation units with timing.
5. **Generate in segments.** Separate clips assembled in post are more reliable than one long continuous generation for complex scenes.
6. **Over-generate the hero frame.** It carries the thumbnail and the emotional payload.
7. **Post:** dub, music, text, logos, grade, subtitles.

## Reference sheets

- Character sheet: front, three-quarter left, three-quarter right, full profile (four-panel), or close-up face, side face, full body (three-panel).
- Flat neutral studio lighting, plain grey or white background, no dramatic grade. Lighting baked into a reference fights the lighting of every shot.
- Repeat signature props in the prompt (a measuring tape around the neck, a needle in the hair bun) because image models tend to drop them.
- If faces drift across panels, generate each view as a separate image.

## Writing for what AI renders well

| Renders well | Renders badly |
|---|---|
| Motion, spectacle, weather, water, fabric physics | Long static dialogue, tight talking heads |
| Atmosphere and reveals | Many consistent faces in one frame |
| Stylized animation with a locked look | Precise logos and text |
| Masks, helmets, veils, silhouettes (faces protected) | Lip-sync in many non-English languages |
| One or two characters per shot | Complex hand contact and grappling in close-up |

Write the script so the emotional weight lands in shots the tool can deliver.

## Face drift and identity

- Give each character their own solo cuts wherever possible.
- Use over-the-shoulder framing for two-person dialogue.
- In unavoidable shared frames, cover faces (visors, masks, backlight, distance).
- Add a persistent differentiator to each character (stubble, brow weight, a prop, wardrobe color). Two characters in identical uniforms will merge.
- Add an explicit reference lock block in multi-character prompts binding each reference to exactly one character.

## Describe what is visible, not what is missing

Models default to the normal body and the normal object. If a character has lost a leg, "wrap the leg in a cloth" produces two legs. Write what the camera actually sees: "one bare foot on the footrest, the left side of the shorts lies flat and empty." The same applies to empty chairs, missing objects and damaged things.

## Language and speech

- Many video models fail at Bangla (and other regional language) speech. Generate in English or silent, then dub in post with your own voice or a voice tool.
- Masks, helmets and wide shots hide lip movement and protect the dub.
- Ask for "no subtitles, no BGM" in every prompt and add your own in post.

## Filters and copyright

- Describe uniforms and gear as "plain and unmarked, no patches, insignia, logos or text".
- Avoid shot-for-shot recreations of famous film sequences. Rebuild the beat in a different way.
- No real public figures' likeness without rights.

## Seedance 2.5 prompt structure

**Formula:** reference description + one-sentence summary + timestamped plot + global supplement.

1. **References:** list each uploaded asset in upload order with its purpose ("@image1 is the character's face, @image2 is the location, @video1 is camera movement only").
2. **One-sentence summary:** subject + location + event + style + special camera move.
3. **Timestamped plot:** cut the clip into time slices. For each slice: picture content, camera movement, action, dialogue, sound effects. Add negatives where needed.
4. **Global supplement:** restate what must be constant (camera position, environment, lighting, sound) and global negatives (no subtitles, no BGM, no morphing).

For long clips, add a **global settings** block (environment and texture, visual style, camera language, character styling, core performance, prohibited items) above the timestamp storyboard.

**Realistic character formula:** age and ethnicity + skin tone and texture (ask for real pores and texture) + facial details (3 to 4 features) + eyes and what they convey + hair + clothing and fabric + body, mood and presence.

**Useful numbers (Seedance 2.5, verify before relying on them):** clips of about 4 to 30 seconds; video extension up to about 60 seconds; a long-video mode up to about 180 seconds; many image references per request; 1 to 5 main subjects is most stable.

**Practical clip lengths from production experience:** action beats 12 to 18 seconds for stability; held or beauty beats 20 to 25 seconds; one shot built for one emotional beat.

## Transitions to write into the script

Name the transition in the script so it can go into the prompt: natural cut, fade, dissolve (memories), white or black flash (impact, beat sync), wipe (location change), mask transition (camera passes behind an object), similar-object match cut (full moon to round latte), motion whip, action relay (jump out of one frame, land in the next), zoom into a detail (pupil opens into a new world), ink spread (folk or historical tone).

## Music

- Score by emotion per part, not one track for the whole film.
- A strong move: one central melody or lullaby, re-arranged in different emotional registers across the film (happy, thriller, melancholy, suspense, silence, resolved).
- Decide tempo deliberately. Tearjerkers usually want slow tempo and no aggression.

## Deliverables a full production handoff should include

- Locked screenplay.
- Style Prefix.
- Asset list with `@tags` and reference sheet prompts.
- Shotlist with prompt per shot, timing, and which shots are hero frames.
- Music cue list.
- Post notes (dub, text, logo, subtitles, end card).
- Platform copy (title, description, captions).
