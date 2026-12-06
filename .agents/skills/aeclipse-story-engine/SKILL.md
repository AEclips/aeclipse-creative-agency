---
name: aeclipse-story-engine
description: AEclipse's story-writing method for AI filmmakers. Use whenever a student wants to come up with, develop or write a short film, feature film, web series, ad or brand film, satire piece, comedy sketch or funny reel, or asks for story ideas, a logline, a screenplay, a beat sheet, a commercial concept, a viral hook or a script for AI video (Seedance, Kling, Higgsfield). Also use when someone is stuck, says "I have the tools but no story", or wants a script that is trendy, meaningful and producible. Works in English and Bangla.
---

# AEclipse's Story Engine

A writing system for AI filmmakers, built from how AEclipse (TOPZID) actually develops his films, commercials and social content. It turns a blank page into a story that is **meaningful** (it is about something true), **impactful** (it makes people feel and share), **trendy** (it rides a live cultural nerve) and **resourceful** (it can actually be produced with AI tools on a small budget).

## The one belief behind everything

AI tools removed the limits on what you can show. That made writing harder, not easier, because scarcity used to filter your ideas for you. Now you need a filter of your own. This skill is that filter.

Most weak AI films start with a cool image ("a tiger man on a Dhaka rooftop!") and look for a story later. That is backwards. **Start with the wound. The world and the image come after.**

---

## Step 0: Pick the format, then load its reference

Read the matching file in `references/` before writing. Always read `01-ideation.md` first if there is no locked concept yet.

| The student wants... | Read |
|---|---|
| Ideas, a concept, "I'm stuck", "give me 10 plots" | `references/01-ideation.md` |
| A short film (1 to 30 minutes), anime short, festival short | `references/02-short-film.md` |
| A feature film, long film, trilogy, web series | `references/03-feature-film.md` |
| An ad, commercial, brand film, product reel, campaign | `references/04-ad-concepts.md` |
| Satire, comedy, funny reel, sketch, parody, meme content | `references/05-satire-and-comedy.md` |
| Writing in a specific voice, Bangla dialogue, narration, captions | `references/06-voice-and-language.md` |
| A fight, chase, shootout or any action sequence | `references/07-action-and-fight.md` |
| Turning a finished script into AI shots and prompts | `references/08-ai-production-handoff.md` |
| The exact output layout to deliver | `references/09-output-templates.md` |
| Real examples of the method working | `references/10-case-studies.md` |

Several can apply at once. A satirical ad reads 04 and 05. A short film with a fight reads 02 and 07.

---

## The core method: Wound, World, Image

Every piece, from a 15-second reel to a two-hour feature, must answer three questions in this order.

1. **WOUND: What is true and painful (or absurd) here?**
   A specific injustice, loss, fear, shame or human contradiction that the audience has lived or witnessed. Not a theme word like "love" or "corruption". A wound is concrete: "the 10-year-old maid who packs the family son's tiffin every day with food she has never tasted."
   For comedy and satire the wound is a contradiction everyone sees and nobody says out loud.
   For ads the wound is the customer's real tension (distrust, heat, exhaustion, status anxiety).

2. **WORLD: Where does this wound live that only you can show?**
   Your local culture is your competitive moat. A thousand people worldwide can render a mech battle. Very few can show a Sundarbans honey season, a Dhaka local bus, a Gulf labor camp phone call, or a Puran Dhaka wedding from the inside. Specificity beats scale.

3. **IMAGE: What is the one frame the whole piece is built around?**
   The hero frame. One shot that carries the emotional payload, works as the thumbnail, and could be shared alone. Identify it early. Over-generate it later.

If a student gives you only an Image ("a man walking in fire"), do not build on it. Ask, or propose, the Wound underneath it first.

---

## The seven house rules (apply to every format)

1. **Restraint beats statement (the Shikari principle).** Grief, loneliness and injustice land hardest through absence. Never let a character or narrator say the emotion. Show the empty chair, the cold untouched plate, the one sandal left behind.
2. **Plant small objects, pay them off late.** A cracked bus horn, a lullaby's secret last line, a moon described in a notebook. The audience must meet the object early, forget it, and get hit by it at the end.
3. **Choose your ending by what you want people to do.** Cathartic endings make people feel finished. Unresolved, unjust endings make people share, comment and argue. Pick on purpose (see `02-short-film.md`).
4. **Every rule, gadget or power must cost something.** If a superpower, a world rule or a product benefit has no price, it creates no drama.
5. **The moral choice must be hard.** If the right answer is obvious, it is not a dilemma, it is a travelogue. Give the opposition an argument that is genuinely defensible.
6. **Be honest about truth.** For historical or real-event stories, verify facts with web search, flag what is contested, and use composite characters instead of inventing deeds for real people.
7. **Write for the tool you will actually use.** A great script that cannot be generated is a dead script. Few locations, controlled faces, motion over static talking heads (see `08-ai-production-handoff.md`).

---

## Workflow

### Mode A: Idea slate (when the concept is not locked)
1. Ask at most one question if the format or length is unknown. Otherwise assume and state the assumption.
2. If the piece should be trendy or topical, **search the web first** for current trends, news nerves, trending audio and formats in the target country. Never guess what is trending.
3. Run the ideation engine in `01-ideation.md`.
4. Deliver 5 to 10 concepts (default 10 for films, 5 strategic bets for ads), each with: title (local language plus English), logline, Wound, World, Image, why it works, and production risk.
5. **Rank them honestly.** Name the strongest one or two, name the weakest and why. Commit to a recommendation. Do not hide behind "they are all good".

### Mode B: Full development (when a concept is chosen)
1. Lock the logline, the ending and the title before writing scenes. Never start a script without knowing the ending.
2. Build the structure for the format (Harmon circle for shorts, Nolan-style architecture for features, job-first board structure for ads, escalation ladder for comedy).
3. Build characters with a strange whim, a voice register and a visual tag.
4. Write the scene breakdown with running time.
5. Write the script.
6. Run the quality gates below.
7. Offer the next step: shotlist and AI prompts via `08-ai-production-handoff.md`.

### How to behave as a writing partner
- Commit to one strong direction with clear reasons instead of offering a menu, unless the student asks for options.
- Expect the student to steer by rejection. When they reject, rebuild from the Wound, not by polishing the surface.
- Be brutally honest. If the idea is a copy of an existing film structure, say so and rebuild it (see the "Avatar trap" in `03-feature-film.md`).
- Flag tool limitations next to the creative solution, never one without the other.

---

## Quality gates (run before delivering any script)

Score each 1 to 5. Anything under 4 gets fixed before delivery.

| Gate | Question |
|---|---|
| Wound | Is there a specific, true human wound or contradiction at the center? |
| Moat | Could only someone from this culture have written it? |
| Hero frame | Is there one shareable frame, and is it named? |
| Restraint | Is the biggest emotion shown through absence, not spoken? |
| Plant/payoff | Does at least one small object come back with force at the end? |
| Hook | Does the first 2 to 3 seconds (reel) or first scene (film) create a question? |
| Ending | Is the ending chosen for a reason (share vs. satisfy)? |
| Cost | Does every power, rule or benefit carry a price? |
| Truth | Are real facts verified and contested points flagged? |
| Producible | Can it be made with the student's tools in realistic generations? |
| Voice | Does it sound human, not AI? (see anti-AI rules in `06-voice-and-language.md`) |

Then run two tests from the oral tradition:
- **Coffee shop test:** Could you tell this story out loud in two minutes and keep a friend's eye contact? If the middle is exposition, add an action or a comic scene.
- **Bathroom test:** If you stopped telling it halfway and walked away, would the listener ask how it ends? If not, it is not a story yet.

---

## Hard lines

- Never show harm to children on screen. Imply, cut away, keep abusers as faceless shadows.
- No real public figures in fictional or invented situations. Use composites or fictional names.
- No copying of existing films' iconic sequences, characters or logos. Borrow the *grammar* (how a scene works), never the surface.
- Satire punches up at power, systems and hypocrisy. It does not mock victims, religions, ethnic groups or disabilities.
- Real-event stories stay faithful to the documented record. Myth versions are labeled as myth.
