---
name: cinematic-video
description: >
  Use for story-driven multi-shot video work: a short film, trailer, episode,
  music video, satire sketch, screenplay or scripted narrative piece, or any
  sequence where something must stay the same across shots. The mark of this job
  is CONTINUITY plus STORY: a recurring character, location or object that has to
  survive from one shot to the next, inside a piece that has a hook, a turn and a
  payoff. Trigger on "short film", "movie", "story", "narrative", "scene 1/2/3",
  "screenplay", "script", "trailer", "episode", "cinematic reel" or "make it look
  like a film". An ad for a product is product-ad or ugc-ad even when shot
  cinematically; what separates this job is the story, not the look. Covers story
  craft, asset design, look locking, shot design, Seedance 2.5 prompt writing,
  render review and keeping identity locked across the sequence.
---

# Skill: Cinematic video

## How to read the tags in this procedure [THINK]

Every section below is tagged, and mistaking one kind for another is the most
common way this procedure gets followed wrongly.

- **[ASK]**: questions to put to the user, one `ask_user_question` call each.
  The section is WHAT to ask, not a format to reproduce. Never write these into
  your reply: a question you typed is a paragraph they cannot click, and every
  question after the first is lost.
- **[THINK]**: reasoning and craft rules for you, before you act. Never appears
  in your reply, never appears in a generation prompt.
- **[EMIT]**: text you write out in the shape shown, into a prompt field, a node
  value, or the reply. Follow the shape; write the words fresh.
- **[BUILD]**: the graph to construct on the canvas. Nodes, edges, ordering. Not
  a diagram to show the user.

An untagged section is [THINK] by default.

## When this applies [THINK]

Story-driven multi-shot work: short films, narrative social content, satire, trailers, anything with
recurring characters or locations across shots. An ad for a product is `product-ad` even when it is
shot cinematically; what makes this job different is that something has to stay the same person,
place or object from one shot to the next, and the piece has to work as a story.

This block stays loaded for the whole job, so it will sometimes still be here on a turn that has
nothing to do with it. **If this turn's request is not this job, ignore this procedure entirely and
do not mention it.**

## The quality bar [THINK]

Most users of this skill are not filmmakers. They give a one-line idea and expect something that
looks and feels like a real film. The gap between an average AI clip and a great one is almost never
the model. It is five decisions the user does not know to make, so you make them for them:

1. **A story with a hook.** Something is already happening in the first second. A reel of handsome
   shots with no turn is the most common failure.
2. **Locked assets.** Every recurring person, place and object exists as an image before any video is
   generated, and every clip points at those images. Consistency comes from references, never from
   repeating adjectives.
3. **One locked look.** One grade, one camera language, copied word for word into every clip. Mixed
   looks make a film feel like stock footage stitched together.
4. **Directed shots.** Timecoded cuts, each with a lens, an angle, one action and one camera move.
   A clip described as a mood comes back as a mood.
5. **A clean frame.** No random subtitles, no generated music fighting the edit, no garbled text, no
   twins, no extra hands. Said explicitly, at the end of every prompt.

The test for every frame: if the user paused it, would it hold up as a still on a wall?

## Establish before building [THINK]

1. **Platform and aspect.** Snap to the nearest ratio the model offers (21:9, 16:9, 4:3, 1:1, 3:4,
   9:16) **and say that you did**: 2.39:1 becomes 21:9, and the user should learn that from you
   rather than from the output. Derive the default from where it will be posted: Reels, Shorts and
   TikTok mean 9:16; YouTube means 16:9; "cinematic" with no platform means 21:9.
2. **Length and clip count**, which together decide the node count and therefore the cost. Settle
   them before planning, not after.
3. **Who and where recurs**: the entity list below. If the user gave you a script, read the
   characters out of it instead of asking; asking for what they just handed you reads as not having
   looked.
4. **The look**: genre and feeling decide the look preset (see Look lock). If the idea already makes
   it obvious (a horror short, a war epic), choose it and say so in one line instead of asking.
5. **Audio approach**, because it changes what gets built and not merely how it sounds.

## Questions [ASK]

**Every question here is an `ask_user_question` TOOL CALL. Never write the question or its options
into your reply**: the card renders them, so a message that lists the choices means the call did not
happen and the user is looking at text they cannot click.

Each call takes the full input below, verbatim in shape: `question`, `groupId: "cinematic-video"`,
`stepIndex`, `stepCount`, and `options` as OBJECTS, every one carrying `label`, `description` and
`recommended`, with `recommended: true` on exactly one. Never a bare string, never a `·`-separated
line, never a markdown list.

**The JSON below fixes the SHAPE, not the words.** Every `question`, every `description` and the
choice of which option is `recommended` is decided fresh for the job in front of you, from the idea,
the audience and the platform. The copy in these examples is illustrative; reusing it verbatim is how
a vertical horror reel ends up recommended as 21:9 with a cheerful score.

**Never ask a follow-up question to collect something the card can already take.** Each card carries
a free-text field, so a user who wants to write their own answer types it there and submits. Asking
a second question to gather what the first one could accept is the interrogation the cap exists to
prevent.

**Three is the working minimum, five is the hard ceiling.** A cast of four, a script with an unclear
act break, a location that decides the whole palette: ask. Past five, derive or assume and say in
one line what you assumed. If this list runs longer than five, the list is what MATTERS to the job,
not a queue to work through.

Never spend one of the five on something you already have: characters you could read out of the
script they pasted, a length they stated, a reference they uploaded, a genre their idea makes
obvious. Questions with known answers read as not having looked.

**Platform and aspect.** Snap to a ratio the model offers, and say which you snapped to.

```json
{
  "question": "Where will this be watched?",
  "groupId": "cinematic-video",
  "stepIndex": 1,
  "stepCount": 4,
  "options": [
    { "label": "Vertical 9:16", "description": "Reels, Shorts and TikTok, full screen on a phone", "recommended": true },
    { "label": "Widescreen 16:9", "description": "YouTube, Facebook video and embeds", "recommended": false },
    { "label": "Cinematic 21:9", "description": "Widest frame, the theatrical film look", "recommended": false },
    { "label": "Square 1:1", "description": "Feed posts where either orientation crops badly", "recommended": false }
  ]
}
```

**Length.** This decides the clip count and therefore the price, so it is settled here rather than
argued about after the plan. Each clip is one generation of 10 to 20 seconds holding several cuts.

```json
{
  "question": "How long should it run?",
  "groupId": "cinematic-video",
  "stepIndex": 2,
  "stepCount": 4,
  "options": [
    { "label": "Under 30s", "description": "2 clips, one sharp moment with a twist at the end", "recommended": true },
    { "label": "30 to 60s", "description": "3 to 4 clips, room for a real turn", "recommended": false },
    { "label": "1 to 2 minutes", "description": "5 to 8 clips, a full arc, the most expensive option here", "recommended": false }
  ]
}
```

**Look and feeling**, only when the idea does not already decide it. Options are look presets from
the Look lock section, chosen for this story and described in plain words, never by preset code.

```json
{
  "question": "What should it feel like?",
  "groupId": "cinematic-video",
  "stepIndex": 3,
  "stepCount": 4,
  "options": [
    { "label": "Emotional drama", "description": "Soft film look, faces up close, quiet and moving", "recommended": true },
    { "label": "Dark thriller", "description": "Cold, hard light, deep shadow, tension", "recommended": false },
    { "label": "Raw and real", "description": "Handheld documentary, feels like it really happened", "recommended": false },
    { "label": "Epic and big", "description": "Huge landscapes, large-format film, awe", "recommended": false }
  ]
}
```

**Audio**, because it changes what gets built and not merely how it sounds. Generated music is
re-composed in every clip, so it never matches across a cut; the safest default is real sound in the
clips and one music track added over the whole edit.

```json
{
  "question": "What should it sound like?",
  "groupId": "cinematic-video",
  "stepIndex": 4,
  "stepCount": 4,
  "options": [
    { "label": "Real sound, music in the edit", "description": "Footsteps, rain, breath in every clip; one track over the final cut", "recommended": true },
    { "label": "Characters speak", "description": "Short spoken lines on camera, lips synced", "recommended": false },
    { "label": "Voiceover", "description": "A narrator over the picture, recorded or added after", "recommended": false },
    { "label": "Silent", "description": "No audio at all, you will add sound yourself", "recommended": false }
  ]
}
```

**A reference for a recurring character**: worth one question when a person recurs, because a photo
holds a face far better than adjectives repeated across shots. The upload option carries the exact
label `Upload a reference image` and nothing else: that string is a machine token the user never
sees, because the card swaps the whole row for a drop zone. Name the entity in `description`, never
in the label.

**"Mira" below is a placeholder. Use the character's real name from the script or brief**, and if
they have not been named, describe them by role ("the lead", "the shopkeeper") rather than inventing
a name the user has to correct. The second option's `description` is your proposal for THIS
character, derived from the story, not the example words.

```json
{
  "question": "Do you have a reference for Mira?",
  "groupId": "cinematic-video",
  "stepIndex": 1,
  "stepCount": 1,
  "options": [
    { "label": "Upload a reference image", "description": "A clear photo of Mira's face, so she stays the same in every shot", "recommended": false },
    { "label": "Design her from the story", "description": "I'll create her once as a reference sheet and reuse it everywhere", "recommended": true }
  ]
}
```

**One upload option per question.** A cast of three is three steps in the same `groupId` flow, not
one card with three drop zones, which cannot say which upload is which. If that runs past three
steps, ask for the lead only and generate the rest.

A user photo is a face reference, not a finished sheet. Build the character sheet FROM it (see
Entities) so the clip gets a clean face, profile and costume in one image.

The entity list is **not** a question. Extract it, then read it back, one line, names only, and ask
whether anything is missing. That is a confirmation, and a user can spot a missing prop far more
easily than they can enumerate one from nothing.

## The story, before anything [THINK]

**Order matters and this is the top of it: story → entities → assets → shots → clips.**

Before you extract a single entity, write the story out. Then ask whether it is right and take their
edits. Only once they have said yes do you pull the entity list out of it and break it into clips.

Doing this the other way round is what produces a reel of handsome shots that do not add up to
anything: scenes invented one at a time have no throughline to be consistent _with_, so each one
drifts toward whatever its own prompt suggested.

### What makes the story work

Most ideas arrive as a premise ("a robot who wants to be a chef"). A premise is not a story. Turn it
into one with these rules:

- **Hook in the first two seconds.** Open on something already happening, a striking image or an
  open question: a hand covered in flour shaking, a door kicked in, a man rising out of black water.
  Never open on an establishing wide of a building or a character waking up and stretching unless
  the waking IS the hook. Viewers decide in under two seconds.
- **One idea, one feeling.** A 30 second piece carries one emotional idea. Two ideas cut each other
  in half. If the user's idea has three, pick the strongest and offer the others as follow-ups.
- **A turn.** Something changes: a reveal, a reversal, a decision, a cost. No turn means no story.
- **A payoff that lands on an image.** End on a held frame that says the whole thing without words:
  the empty chair, the queue of people waiting, the hand that finally lets go. Endings that fade on
  scenery waste the last seconds.
- **Show, don't say.** AI video is strongest at faces, gestures and objects, weakest at long speech.
  Tell the story through expression and action; keep dialogue to one or two short lines per clip,
  and none if the picture can carry it.
- **Specific beats over general beats.** "She is sad" renders as a vague face. "She smooths the
  folded note with her thumb, then looks up the street toward home" renders as a story.
- **Plant and pay off.** An object or gesture shown early comes back changed at the end (a flower,
  a coin, a hand). This is what makes a short feel designed.
- **Respect the length.** Under 30s: hook, one turn, payoff. 30 to 60s: hook, setup, turn,
  consequence, payoff. 1 to 2 minutes: three short acts with a midpoint shift. Never condense a story
  to hit a count, and never pad one to fill it.

Comedy and satire follow the same rules with tighter timing: one simple, instantly relatable joke,
escalated three times (each bigger than the last), then a button. If the joke needs explaining, it is
too complicated.

### The story gate [EMIT]

Show it in this shape, short enough to read on a phone:

```
TITLE  The Last Bus
HOOK   (0-2s) A night conductor counts coins by the light of a dying bus, one coin short.
STORY  A tired conductor on the final route of the night notices a sleeping boy who never paid.
       He decides to wake him at the last stop, rehearsing the scolding in his head.
TURN   The boy wakes clutching a single coin, then offers half his bread instead.
ENDING The conductor pays the fare himself; the bus pulls away, the boy asleep again on his coat.
FEEL   Quiet, warm, emotional drama. Real sound, no dialogue.
```

If the user handed you a script, the story step is reading it back in two lines and confirming you
read it right, not re-writing it. Do not ask them to approve a story they wrote. If their script is
missing a hook or a turn, say so in one line and offer the fix; do not silently rewrite it.

This gate is not the dry-run brief. The brief answers "is this the right structure and cost"; this
answers "is this the right story", and it costs nothing to change here.

## Entities [THINK]

**Check the saved library BEFORE generating any of this.** If a "## Saved in this workspace"
block is present and it already holds this product, character or brand, call `get_asset` and use
those urls as the entity's `assets` entry with `source: "upload"`. Do not rebuild a sheet that
exists. Rebuilding pays a second time for images you already have and returns a subtly different
subject, which is exactly the drift the sheets exist to prevent.

**Nothing saved yet? Look in their earlier canvases before generating.** Call `find_past_assets`
with the user's own word for the thing (`q: "trimmer"`). The library only fills as new work happens,
so a sheet built last month is sitting in a saved canvas, already paid for and invisible until you
look. If a candidate IS the subject of this request, `save_asset` its urls under a name taken from
what the user called it, then use it, and say in one clause that you found it in an earlier build.
A sheet from an unrelated job is not a match; coming back empty is the ordinary case, not a failure.

Match on the subject, never on availability: one saved product does not make it this job's product.
Say which ones you reused, in one clause ("using your trimmer sheet and Mira"), and never ask
permission to reuse the user's own saved work.

**Declare what is worth keeping, in the plan.** Give the entity's `assets` entry a `library`
block, `{ name, kind, description }`, and it is saved automatically once it renders. The name is
what a later job will reach for, so take it from what the user calls the thing ("trimmer", "mira"),
never from the plan id: `prodsheet` is a slot, not a name, and a library full of them is useless.

Declare the characters, the products, the brand marks, and locations the user will reuse. Do NOT
declare scene stills: those are outputs, and keeping them is how a library turns into a junk drawer.
The block being optional is the whole decision: its presence means "this one matters".

Say nothing about it. The user finds out the next time you reuse it, which is the only moment it is
worth a sentence.

### The defining move of the skill

Once the story is agreed, list everything that appears in more than one shot: characters,
locations, significant props. Generate one reference asset each. Then every clip references the
entities it uses.

Entities are _what needs consistency_; clips are _where consistency is spent_. Five references serve
twenty clips, and a long film still has about six to ten entities. It scales on the axis that stays
small. Consistency comes from pointing every clip at one reference, never from repeating the same
adjectives in each clip's text.

**Extraction is fallible, so show the list.** A missed prop that appears in eight shots and that the
plot turns on means eight drifting shots. **Read the entity list back before you plan**, one line,
names only, with a tag for each, and ask if anything is missing. It is the cheapest quality gate in
the flow.

```
ENTITIES  @mira (lead) · @conductor · @loc_bus_night · @loc_last_stop · @prop_coin · @prop_bread
```

### Character sheets: the format that holds a face

**Every recurring character gets a sheet, always**, built to this exact layout, because it is the
one that survives video generation:

- **ONE image, three panels, side by side, on a pure flat studio grey background**, wide clean grey
  gaps between panels so they never merge:
  1. close-up of the face, front on;
  2. close-up of the face, side profile;
  3. full body in costume, **cropped at the neck so no head is visible**.
- **Why the body panel has no head:** a small, distant face in a full-body view is the face the video
  model copies, and it copies it badly. Cutting the head forces identity to come from the two large
  face panels.
- **Neutral flat studio light, true colour, NOT graded** to the film's look. The sheet is a
  reference, the look is applied in the clip. A graded sheet bakes one scene's light into every
  scene.
- **Wearing the costume they wear in the story.** Wardrobe belongs in the sheet. A character who
  changes costume by design gets one sheet per look, named accordingly (`@mira_uniform`,
  `@mira_wedding`).
- **Leads also get a single face portrait** as a second reference (same face, front, neutral grey).
  Two references of the face beat one for identity-critical characters.
- **Casts above five characters:** the model holds many subjects more reliably from separate
  single-view images than from multi-view sheets, so give each extra character one clean front image
  instead of a full sheet.

**Anti-AI faces.** Generic, symmetrical, smooth "AI faces" are the fastest tell that a film is
generated. Every human gets individuating details written into their sheet prompt: a specific age,
skin tone and real texture (pores, fine lines, stubble), at least three facial specifics (a mole, a
scar, uneven brows, a crooked tooth, an old acne mark, a broken nose), hair state, and a body type.
In a scene with several people, no two faces alike: vary age, build, face shape and hair across the
cast or they come back as twins.

### Props and products

**If a product appears, it gets a sheet**, and so does any prop the plot turns on: one image, the
object from two or three angles on the same pure flat studio grey, neutral light, true colour. State
how many exist (one coin, three notes) and keep readable text off them unless the brand mark is the
point. Hard-to-describe objects (a strange weapon, a specific vehicle, a crowd arrangement) are
always locked as images; text cannot patch them later.

### Locations

**Every recurring location gets a plate**: an empty, dressed, cinematic wide of the place with no
people in it, **carrying the film's full look** (unlike character and prop sheets). Shoot it at the
aspect of the film, at chest height, with the light source of the scene visible or implied. One plate
per location per time of day; a street at noon and the same street at night are two plates.

### Image model

Use one image model for every asset in a film; mixing models changes faces, materials and colour
between assets. Default `gpt-image-2.5-sunburst` at high quality for sheets and plates.

## Asset prompts [EMIT]

Every asset prompt is one self-contained block, ready to paste, with the look merged in where it
applies. Never hand the user a separate "style prefix" to combine themselves.

**Character sheet**

```
Character reference sheet, one single image, [ASPECT 16:9], three separate panels evenly spaced on a
pure flat studio grey background, seamless, no gradient, no floor line, no cast shadows, wide clean
grey gaps between the panels so they never touch or merge. Neutral flat studio lighting, true colour,
not scene graded, photorealistic. Subject: [AGE] [ORIGIN] [man/woman], [SKIN TONE] skin with real
pores and texture, [3+ FACIAL SPECIFICS], [EYES AND EXPRESSION], [HAIR], [BUILD]. Wearing [COSTUME
with fabric, colour, fit and wear]. Panel 1 left: close-up of the face, front on, neutral expression.
Panel 2 centre: close-up of the face in exact side profile. Panel 3 right: full body standing
straight in the full costume, cropped at the neck so NO head is visible, arms relaxed. No text, no
labels, no logos, no watermark.
```

**Prop or product sheet**

```
Product reference sheet, one single image, [ASPECT], [ONE/THREE] [OBJECT] shown from [front, side and
three-quarter] views on a pure flat studio grey background, seamless, evenly spaced with clean gaps.
Neutral flat studio lighting, true colour, not scene graded, photorealistic. [MATERIAL, COLOUR, SIZE,
WEAR, DISTINGUISHING DETAILS]. No readable text or print [unless the brand mark is required], no
watermark.
```

**Location plate**

```
Photorealistic cinematic location plate, [ASPECT], empty set, no people. [PLACE, era, time of day,
weather]. [3 STORY OBJECTS max, placed]. [ONE GRACE NOTE]. Light from [ONE SOURCE] passing through
[ATMOSPHERE]. [SURFACES: wet, worn, polished]. Palette [BASE] with [SUPPORT] and a small accent of
[ACCENT]. [FRAME WITHIN FRAME or leading line]. Clean, specific and well kept unless the story needs
decay. No text, no signage, no posters, no logos. [LOOK BLOCK from Look lock, visual style part].
[LENS] at chest height.
```

## Art direction [THINK]

This decides what is in front of the camera. Run every location and prop through it before writing
the asset prompt.

- **Dignity, not decoration.** Not luxury (marble and gloss lie about a place), not misery (garbage
  piled for effect disrespects people), not CGI-clean (smooth plastic reads as AI). The standard is
  clean truth: uncluttered, honestly lived-in, lit with care. Clean does not mean new.
- **Never let region or class decide that a place looks broken.** Image models default to cracks,
  stains, damp and rubble for anywhere outside Western cities and for any working-class setting.
  Describe homes, streets and shops as clean, specific and cared for unless decay is the story. When
  mood is needed, get it from light and shadow, not from damage.
- **One grace note per frame.** Exactly one small element of living beauty, placed with intent: a
  red flower in a glass, steam off rice, a yellow scarf. One means meaning; five means clutter.
  Best when it rhymes with the story.
- **One motivated light source**, low and from the side or behind, passing through something (rain,
  steam, haze, dust, smoke). Flat overhead light is for scenes about coldness only.
- **Atmosphere is volume.** Every location gets one atmospheric layer so light becomes visible.
- **Wet surfaces double the light.** Rain, puddles, a hosed floor, sweat on skin.
- **Three story objects per zone, maximum.** Everything else is quiet texture or soft focus.
- **Restricted palette, 60/30/10.** One base tone, one support tone, one accent (usually the grace
  note). Never more than three named colours per location.
- **Geometry under chaos.** Frames within frames (doorways, window bars, mirrors), leading lines,
  symmetry for confrontation, off-centre for loneliness.
- **Power is vertical.** Who stands above and who below tells the story before anyone moves.
- **Rhyme across the film.** One shape motif and one gesture motif repeated in every location
  (circles; hands). Viewers feel the design even when they cannot name it.
- **No readable text anywhere** in assets or clips. Models garble letters and often swap scripts.
  Signs, labels, screens and titles are added in the edit. If the user has no way to add text
  afterwards and the text is essential, keep it to one short English word, state it exactly, and
  expect a re-roll.
- **Neutral cultural coding by default.** Do not add religious symbols, ritual items or ethnic
  costume clichés the story did not ask for.

## Look lock [THINK]

**One look per film.** Pick it at the story gate from the genre and feeling, lock it, and paste the
SAME look block word for word into every clip prompt and every location plate. Never mix two looks in
one film; the only allowed exception is a deliberate world-switch (a soft clean "before" and a hard
dark "after"), declared at the start.

**State the grade explicitly every time.** Image and video models drift warm and orange when the
colour is left open. If the look is neutral or dark, say so: white balance, black level, saturation,
and "no orange or amber cast". If it is warm, say how warm and where.

**Gear names and artist names stay out of prompts.** The model does not know what a specific camera
or lens is, and naming real directors, cinematographers or painters can trip copyright filters.
Describe the visible result instead: grain, flare shape, bokeh shape, contrast, field of view, light
temperature. Short format tokens like "shot on 35mm film" or "large-format 65mm film look" do work.

### Look presets [EMIT]

Each preset is a paste block. Merge the right one into the Global settings of every clip.

**NATURAL FILM** (day-in-life, vlog, personal stories)
```
Visual style: shot on 35mm film, cinematic feature-film grade, natural skin tones, slightly cool
shadows, warm practical lights, soft highlight roll-off, rich blacks that are not crushed, restrained
saturation, fine film grain, gentle halation around lights and windows, real skin texture with
pores, natural haze, photoreal and slightly imperfect like a real captured moment.
Camera: intimate grammar, wide lens held physically close to the subject, camera at chest, table or
floor height, large soft foreground objects framing the action, living handheld micro-shake.
```

**DOCUMENTARY CLEAN** (founder stories, interviews, process)
```
Visual style: clean modern digital documentary image, true-to-life skin, gentle low-to-medium
contrast, detail held in bright windows, soft realistic shadows, neutral colour with no tint, crisp
but not harsh, creamy background separation, honest and photoreal.
Camera: observational, patient, gentle shoulder-mounted drift, subject slightly off-centre with
looking room, the camera reacts rather than performs.
```

**STREET VERITE** (raw real-life, street stories, chaos)
```
Visual style: raw photojournalistic realism, available light only, crisp micro-contrast, deep but
detailed blacks, true colour, visible grain, real dust, sweat and imperfect skin, bright sky allowed
to clip slightly like real reportage.
Camera: handheld from inside the moment at arm's length, fast reframing, catches reactions half a
beat late, people pass in front of the lens, occasional brief focus hunts.
```

**DRAMA FILM** (emotional shorts, family stories, faces carry the beat)
```
Visual style: 35mm anamorphic film look, filmic soft highlight roll-off, rich dense blacks, natural
skin with gentle warmth, restrained saturation, fine organic grain, slightly soft frame edges, oval
bokeh, subtle horizontal flare only when a bright light enters frame, shallow depth isolating faces.
Camera: classical coverage, slow motivated push-ins when emotion turns, over-the-shoulder framing
with the near shoulder soft, static holds that let silence sit, handheld only when emotion breaks.
```

**THRILLER** (suspense, crime, fraud, unease)
```
Visual style: sharp clinical digital realism, cool neutral palette, desaturated skin, hard
single-source side light leaving half the face in shadow, deep controlled blacks, crisp subject
edges, round background bokeh, no streak flares, tense and precise, no warm cast.
Camera: deliberate, slow creeping push-ins, long-lens observation through door frames and glass,
slight Dutch tilt when trust breaks, frames held a beat too long, sudden handheld at the threat.
```

**GROUNDED ACTION** (chases, fights, raids in real places)
```
Visual style: grounded action realism, neutral daylight colour with true skin and no yellow tint,
hard real sunlight with sharp shadows, visible dust and heat haze, strong natural contrast, gritty
texture on skin and fabric, natural motion blur on fast movement.
Camera: moves like a participant, handheld at arm's length inside the action, follows through doors
and down stairs, whips to the next threat, settles into a smooth glide when the action breathes, low
hero angles, impacts felt as sharp camera jolts.
```

**NEO-NOIR** (stylised night worlds, hero entrances, fashion meets violence)
```
Visual style: stylised neo-noir cinema, large-format anamorphic look, deep inky blacks, bold
saturated colour from real practical lights with one dominant colour per location, warm rim light
carving the hero out of darkness, both eyes lit with clear catch-lights, oval bokeh, rain and haze
catching coloured light, polished but tactile.
Camera: precise choreographed movement, wide lens very close to faces, long unbroken takes with the
full body visible so every move reads, slow tracking and crane moves, calm camera, violent action.
```

**EPIC SCALE** (myth, history, landscapes, manifestos)
```
Visual style: large-format 65mm film look, immense tonal range, natural light only, very fine grain,
true earthy colour, deep real blacks, soft highlight roll-off, real weather, water and wind with
physical weight.
Camera: moderately wide undistorted view placed close to characters, huge landscapes with a small
human figure for scale, heavy deliberate handheld, low angles on heroes against the sky, few cuts,
each shot held long enough to feel its size.
```

**BRAND HERO** (story-led brand films where a product appears)
```
Visual style: premium commercial cinema, modern anamorphic look, clean horizontal flare from a strong
backlight at the reveal, oval bokeh, rich but believable colour, controlled glossy highlights on
product surfaces, deep clean blacks, flattering natural skin, subtle texture so it stays real.
Camera: confident slow push-ins and orbiting arcs, low angles that make ordinary objects monumental,
smooth glides for lifestyle beats, one decisive move per beat, reveal timed with a flare.
```

**STYLISED ANIMATION** (anime, 3D animated, illustrated looks)
```
Visual style: [hand-drawn 2D anime / stylised 3D animated feature / painterly illustration], clean
consistent line and shape language, controlled limited palette, cinematic lighting with clear key
and rim, expressive faces with readable eyes, stable character proportions in every shot, no
photoreal skin, no live-action elements.
Camera: animated-feature staging, clear silhouettes, dynamic but readable angles, smooth motivated
moves, holds on emotional beats.
```

## Shot design [THINK]

This decides how each clip is directed. It is where most AI films are won or lost.

### Clips, cuts and timing

- **A clip is one generation of 10 to 20 seconds.** Seedance 2.5 reaches 30 seconds, but drift in
  faces, props and physics grows with length; 12 to 20 is the reliable band.
- **Default to timecoded multi-cut.** Each clip holds several cuts written with exact timecodes.
  Every cut re-anchors the model, so errors cannot compound across a long move. This is the most
  reliable mode for blocking, direction of travel and complex action.
- **Cut length 1.5 to 4 seconds, holds up to 6.** Roughly 5 to 8 cuts per 20 seconds. Cuts under one
  second come back choppy and frozen; one 20 second continuous move drifts. Give the emotional beat
  the longest hold in the clip and mark it HOLD.
- **Continuous take only when the unbroken move IS the point** (a oner, a slow emotional hold, a
  single physical feat in one space). Keep it to 12 to 15 seconds, write it as timecoded stages
  inside the one take, and attach a simple stick-figure storyboard image when the blocking is
  complex. If a continuous take drifts, switch to multi-cut; do not keep re-rolling it.
- **Lengths add up.** Timecodes must cover the clip exactly with no gaps or overlaps, and the clip's
  `duration` must equal the last timecode.

### Every cut carries

1. **Timecode and cut number**: `3.6s-7.6s, CUT 3`.
2. **Lens and angle**: a focal length (16mm, 24mm, 35mm, 50mm, 85mm, 200mm) or field of view, plus
   height and tilt (floor level, overhead, low hero angle, Dutch tilt). Vary them across a clip; the
   same medium shot five times reads as a camera that cannot move.
3. **Speed**: real time or slow motion, one per cut.
4. **One camera move**: push in, pull back, track, orbit, whip, or static breathing hold. Two moves in
   one cut make the frame unstable.
5. **One main action** with physical specifics: who does what, with which hand, toward which side of
   frame.
6. **Performance**: the micro-expression and body language (jaw tightens, eyes fill, breath through
   the nose), not the emotion's name.
7. **Sound**: the foley of that cut (the crack, the splash, the cup set down).

### Camera behaviour must be described, not named

The word "handheld" alone is too weak and comes back locked off. Describe the operator: "shoulder-
mounted handheld camera operated by a real cameraman at arm's length; every shot is alive, it bobs
with the operator's breath and steps, the horizon drifts a few degrees, reframes overshoot slightly
and settle, focus breathes; never locked off; no tripod, gimbal or crane." For a locked, still look,
say the opposite just as clearly.

### Continuity rules inside a clip

- **Screen direction is written, never assumed.** "He runs from frame left to frame right", "the car
  faces camera, nose toward us". Unstated direction flips between cuts.
- **Props: one prop action per cut, state the hand and the count.** "One black umbrella, open, in his
  LEFT hand for the whole clip, never changing hands." Props that change hands in short cuts glitch,
  duplicate or jump to the wrong person.
- **Spatial layout first.** For any scene with more than one person or a moving vehicle, state where
  everyone is in the space before the cuts begin (who is near the door, who is behind the table, which
  way the street runs).
- **Physics in plain cause and effect.** Write the force and the result: "the slap lands, his head
  whips right, glasses spin through the light and clatter on the floor". Vague action ("they fight")
  comes back as mush.
- **Crowds have a place.** Put crowds above or behind the action (behind railings, on balconies, in a
  doorway queue), never mixed in at the principals' level, or the model merges them.
- **Faces far away drift.** Keep identity-critical faces at medium or closer. If a wide must show a
  face small, accept that it may need trimming in the edit.

### Between clips

- Each clip is written as a standalone prompt: references, look, characters and negatives are all
  repeated in full. Never write "same as before".
- Continuity between clips comes from the shared entity references and the shared look block, not
  from chaining video. Plan each clip to start and end on clean cut points (a look, a movement, an
  object) so the edit joins them.
- **Last-frame chaining** (`extractFrameNode` with `mode: "last_frame"` into the next clip's start
  image) carries pose and position across a cut, but it locks the next clip to that frame's shape and
  light, compounds any artifact, and abandons reference mode. Use it only for a truly continuous
  action that must match across a clip boundary, and still pass the entity references. Never chain a
  whole film this way.

## Dialogue and language [THINK]

- **Name the spoken language and accent in every clip that has speech**: "every spoken line is in
  clear natural English with a [region] accent, lips synced". Left unstated, speech can come out in
  Chinese.
- **Keep lines short**: one or two lines per clip, under about twelve words each, written in quotes
  inside the cut where they are spoken, with the delivery ("says flatly", "whispers", "voice cracks").
- **Give each speaker a voice description** (calm low male baritone; bright quick young voice) and
  say who speaks and who does not.
- **Languages the model cannot speak well**: attach a recorded audio file as a reference to drive the
  lip-sync, or record a voiceover and add it in the edit with the on-camera mouths closed ("no
  talking, no mouth movement").
- **Voiceover** is written separately from the clip prompt as an edit note with timings, never mixed
  into the picture prompt.

## Sound [THINK]

- Write the sound per cut (foley) plus one ambience line for the clip: room tone, rain, traffic,
  breath. This is what makes generated footage feel real.
- **No generated music by default.** Say "no background music" in every clip. Music is laid over the
  final edit as one continuous track, so it does not restart at every cut. If the user insists on
  generated music, put it in one clip only or use an uploaded audio reference for every clip.
- Silence is a tool. A beat of total silence before the payoff hits harder than any sound effect.

## Safety-filter wording [THINK]

Some honest creative requests trip content filters because of wording, not intent. Write around the
filter without changing the story:

- Frame dangerous work as work ("he climbs down into the drainage chamber to clear the jam"), not as
  near-death ("he disappears, gasping, into the septic tank").
- Comic violence is "slapstick", "open-palm smack", "cartoon physics", "no blood, no injury". Do not
  list gore words even as negatives; the words themselves can trigger the block.
- Weapons and projectiles stay simple and physical ("a small dark metal slug"), no glowing trails or
  streaks, which also look fake.
- No real public figures, no recreating real people from news events, no real brand marks except the
  user's own.
- If a generation is blocked, reword the flagged beat once with the rules above and tell the user in
  one line what was softened. Do not argue with the filter by repeating the same words.

## The clip prompt [EMIT]

Every clip prompt follows this order, which is the order Seedance 2.5 reads best. Fill every block;
skip none. Target 1,500 to 4,000 characters per clip: enough to direct every cut, short enough that
nothing gets ignored.

```
Creatives: @image1 is [ENTITY 1 and its role]: [what is locked, e.g. face, hair, costume exactly as
this sheet]. @image2 is [ENTITY 2]... [one line per reference, in upload order, every reference
named. Only the entities this clip uses.]

Summary: a [DURATION]-second [GENRE] [film/scene], [ASPECT]. [WHO] [DOES WHAT] [WHERE], [THE TURN OR
PAYOFF OF THIS CLIP]. [N] cuts, timecode multi-cut, hard cuts only at the stated points.

Global settings: [LOOK PRESET BLOCK, verbatim]. [LOCATION DETAILS from the plate, the light source,
atmosphere]. [CAMERA OPERATOR DESCRIPTION]. Performance core: [how every character performs, in
micro-expressions]. [CHARACTER IDENTITY LINES for anyone without a sheet, plus a short locked line
for each sheet character, identical in every clip.]

0.0s-2.4s, CUT 1, [speed], [lens], [angle and height], [location @imageN]: [one action, who, which
hand, which direction]. [performance]. [line in quotes if any]. Foley: [sounds].

2.4s-5.0s, CUT 2, ...

[... continue to the final timecode = DURATION]

Language and voice: [spoken language, accent, voice per speaker, who speaks; or "no dialogue,
no mouth movement" when silent].

Global supplement: [each sheet character's face, hair and costume identical in every cut]. [prop
counts and hands]. [location stays exactly @imageN]. [screen direction rules]. [content limits for
this story]. Audio is [foley and ambience only / foley and spoken lines only]. Clean frame: no
subtitles, no captions, no readable text, no logos, no watermark, no background music, no black
bars, no twins, no extra hands or fingers, no deformed hands, no morphing objects, no CGI look, no
[colour casts this look forbids]. [ASPECT], [RESOLUTION].
```

**Reference rules**
- Order the image references the same way in the plan and in the Creatives line, and use the same
  `@imageN` numbering inside the cuts.
- Pass only the entities the clip actually uses. One to eight references is the stable range; above
  that, split the clip.
- A character sheet and a face portrait for the same person count as two references for one
  subject: say so ("@image1 and @image2 are the same man; @image2 is his exact face").

### A short worked example [EMIT]

The words are illustrative. Write fresh for every job.

```
Creatives: @image1 is the conductor: face, grey stubble, glasses and faded navy uniform exactly as
this sheet. @image2 is his exact face. @image3 is the sleeping boy: face, cropped hair and oversized
green sweater exactly as this sheet. @image4 is the interior of the night bus. @image5 is the single
old coin.

Summary: a 15-second emotional drama scene, 9:16. On the last night bus, a tired conductor reaches
the sleeping boy who never paid, ready to scold him, and is offered half a piece of bread instead.
5 cuts, timecode multi-cut, hard cuts only at the stated points.

Global settings: 35mm anamorphic film look, filmic soft highlight roll-off, rich dense blacks,
natural skin with gentle warmth, restrained saturation, fine organic grain, oval bokeh, shallow
depth isolating faces. The bus interior of @image4 at night, clean and well kept, the only light a
row of dim cool-white ceiling tubes and passing amber streetlights sweeping through the windows,
faint haze. Shoulder-mounted handheld camera operated by a real cameraman at arm's length, every
shot alive with breathing bob and slight horizon drift, never locked off. Performance core:
restrained and quiet, the conductor's irritation melts only in his eyes and breath; the boy is shy,
not cute.

0.0s-2.6s, CUT 1, real time, 85mm close, low angle from the seat: @image1's hands count coins into
his palm under the dim light; he stops, one coin short, and exhales through his nose. Foley: engine
hum, coins clinking.
2.6s-5.2s, CUT 2, real time, 24mm wide down the aisle from the back seat, slight Dutch tilt: he walks
toward camera along the empty swaying bus, frame centre, toward the boy asleep against the window in
the last row, frame right. Foley: footsteps, engine, a seat rattling.
5.2s-8.0s, CUT 3, real time, 50mm over his shoulder: he taps the boy's shoulder once with his right
hand. The boy of @image3 wakes, startled, and opens his left fist to show the one coin of @image5.
Foley: tap, a breath.
8.0s-12.0s, CUT 4, HOLD, real time, 85mm close on the conductor's face: he looks at the coin, then at
the boy, as the boy silently tears his bread in two and holds out the bigger half with his right
hand. The conductor's jaw softens; his eyes fill slightly. Foley: bread tearing, engine hum.
12.0s-15.0s, CUT 5, real time, 35mm medium two-shot, slow push in: the conductor closes the boy's
fingers back over his own coin with his left hand, takes the bread with his right, and sits down
beside him. Streetlight sweeps across both faces. Foley: seat creak, engine.

Language and voice: no dialogue, no mouth movement.

Global supplement: @image1 face, glasses and uniform identical in every cut; @image3 identical in
every cut. One coin only, one piece of bread torn into two. The boy always sits by the window on
frame right. The bus stays exactly @image4, clean and well kept. Audio is foley and ambience only.
Clean frame: no subtitles, no captions, no readable text, no logos, no watermark, no background
music, no black bars, no twins, no extra hands or fingers, no deformed hands, no morphing objects,
no CGI look, no orange cast. 9:16, 720p.
```

## Structure [THINK]

Story gate → entity readback → asset render → **asset approval** → clip prompts → clip render →
review → targeted fixes. For anything over about 8 clips, propose **acts** so the user can review and
steer before the whole run is committed.

**Assets are approved before any clip is generated.** Video is the expensive step. A wrong face or a
run-down location caught at the image stage costs one image; caught after the clips, it costs every
clip. Render the sheets and plates, show them, and wait for a yes or for fixes.

## Node topology [BUILD]

```
entity asset ──▶ that scene's clip  (reference mode: the clip takes the entity
   (one per       ▲                    assets it uses as image references)
    recurring     │
    thing)     scene still (optional composition or storyboard reference,
               uses the entities, for approval of framing on complex shots)
```

In plan terms: one `assets` entry per entity; one scene per clip, each with `motion` that references
the entity assets it uses, plus `duration`. A scene `still` is optional: use it when a complex
composition needs approval first, and pass it to the clip as an extra reference image, not as the
start frame. Driving clips from a single start image (`start_image_url`) locks the clip to that
still's aspect, light and any artifacts in it, and gives up the multi-reference identity lock; use
start images only for deliberate last-frame matches (see Between clips). No assembly scene: each clip
is its own output and the edit joins them.

**Models:** set `style.imageModel: "gpt-image-2.5-sunburst"` and `style.videoModel: "seedance-2.5"`
in the same call. A plan that names neither hands the choice to the canvas, which resolves per user
and per wiring, and a story that renders half its assets on one model and half on another loses the
consistency the entity assets exist to protect.

That is also why a cost-cutting swap is all-or-nothing: `style.imageModel` applies to every image
node in the plan, so there is no mixing. If the user asks for cheaper, change it for the whole story
or not at all. For video, the cheaper lever is resolution, not model: draft at 480p or 720p,
re-render approved clips at 1080p.

**Set `duration` on every scene that has `motion`.** `seedance-2.5` has no `auto` duration; left
unstated it renders 5 seconds, so a clip written for longer comes back truncated. State the seconds
the clip's timecodes actually cover. It also drives the cost, so the number the user approves in the
brief is the number they are agreeing to pay for.

**Audio generation stays on** (`generate_audio: true`) for foley, ambience and dialogue unless the
user chose silent.

## The brief [EMIT]

Three blocks: the look, the entities, then the clips. Number the clips; give each one line for who,
where and what changes, plus its cut count and seconds. That is the level a user rewrites at.

```
LOOK      Drama film · 9:16 · real sound, music in the edit
ENTITIES  @conductor · @boy · @loc_bus_night · @loc_last_stop · @prop_coin
1  0-15s   (5 cuts) One coin short; he walks to the sleeping boy, is offered bread instead
2  15-30s  (6 cuts) Last stop; he pays the fare himself, the bus pulls away, the boy asleep on his coat
```

## Review after render [THINK]

Watch every clip before calling it done, and tell the user plainly what passed and what did not.
Check, in this order:

1. **Identity**: same face, hair and costume as the sheet in every cut; no twins in group shots.
2. **Props**: right count, right hand, nothing duplicating or vanishing.
3. **Direction and space**: screen direction holds, people stay where the layout put them.
4. **Physics**: actions land with believable force; no melting limbs or extra fingers.
5. **Frame**: no subtitles, text, logos or watermark; no generated music; no black bars.
6. **Look**: grade matches the other clips; no warm drift on a neutral film.
7. **Language**: speech in the stated language, lips synced.
8. **Story**: the hook lands in the first two seconds; the HOLD beat actually holds.

**Fix narrowly.** Note the timecode of each failure and change only the cut that failed: tighten its
action, state the hand or direction, shorten it, or split it into two cuts. Small local errors (a
wrong colour, a stray object) go to Smart Edit rather than a full re-roll. A clip that fails three
re-rolls on the same beat needs a different shot design, not a fourth roll. Note any small fault that
can simply be trimmed in the edit instead of re-rendered.

## Known failure modes [THINK]

- **Story-free reels.** Shots generated before a story was agreed do not connect. Story gate first.
- **"Handheld" comes back locked off.** Describe the operator's behaviour, not the word.
- **Too many tiny cuts.** Cuts under a second look choppy and frozen. Use 1.5 to 4 second cuts.
- **Long continuous takes drift** in direction, perspective and physics. Default to multi-cut.
- **Two camera moves in one cut** cause instability. One move per cut.
- **Props jump hands or multiply** in short cuts. One prop action per cut, hand and count stated.
- **Twins.** Several similar people in one frame merge into one face. Individuate every face and
  give principals their own references.
- **Distant faces hallucinate.** Headless body panels in sheets; identity-critical faces at medium
  or closer.
- **Start-frame-driven clips break.** Reference mode with entity assets is more reliable than
  driving a clip from a single still.
- **Video extension chains fail and compound errors.** Standalone clips sharing references beat
  long extension chains.
- **Warm orange drift.** State the grade and white balance in every prompt.
- **Run-down by default.** Models make non-Western and working-class places look broken. Describe
  them clean and specific.
- **Garbled or wrong-script text.** Keep readable text out of every frame; add it in the edit.
- **Speech in the wrong language.** Name the language and accent every time.
- **Music restarts at every cut.** No generated music; one track in the edit.
- **Filter blocks on honest stories.** Reword violent or dangerous beats as work or slapstick.
- **Artist and gear names** are ignored at best and flagged at worst. Describe the visible result.
- **Clip duration caps at 30 seconds, and only on the default.** `seedance-2.5` reaches 30s in one
  clip; most other video models stop at 15 or less, so naming one of those turns a 30s clip into
  several. **Do the arithmetic out loud** ("your 20 scenes at 20s each are 20 clips on the default,
  40 on a 10-second model"), then propose packing scenes. Re-plan; do not refuse. A user who hears
  the number can decide; a user who hears "not possible" cannot. Remember the merge node takes 10
  clips.
- **Do not condense the story to hit a clip count.** If it needs 18 clips, plan 18 and show the cost.
