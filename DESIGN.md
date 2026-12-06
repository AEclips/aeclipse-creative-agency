---
name: AEclipse Creative Agency
description: Dhaka Press-Proof & Cinema Broadsheet — executive Neo-Brutalist portfolio system for a 48-hour AI cinema studio.
colors:
  cobalt-registration: "#1438ff"
  vermilion-stamp: "#d92e14"
  tungsten-amber: "#b87a00"
  archival-paper: "#f2efe9"
  archival-paper-deep: "#e8e3d9"
  carbon-ink: "#0a0a0b"
  carbon-muted: "#3d3c39"
  cinema-obsidian: "#0f1214"
typography:
  display:
    fontFamily: "League Gothic, Impact, sans-serif"
    fontSize: "4.8rem"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "0.04em"
  headline:
    fontFamily: "League Gothic, Impact, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.04em"
  subheadline:
    fontFamily: "League Gothic, Impact, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.04em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.11em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  meta:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.04em"
  label:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
  caption:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.05em"
  micro:
    fontFamily: "Roboto Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  dot: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-cobalt:
    backgroundColor: "{colors.cobalt-registration}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-cobalt-hover:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.archival-paper}"
  button-vermilion:
    backgroundColor: "{colors.vermilion-stamp}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  button-ink:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.archival-paper}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  input-field:
    backgroundColor: "#f7f4ee"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
---

# Design System: AEclipse Creative Agency

## Overview

**Creative North Star: "The Dhaka Press-Proof & Cinema Broadsheet"**

AEclipse Creative Agency's visual language merges the tactile rigor of an architectural film-festival press proof with a working broadcast cinema studio. Instead of soft SaaS shadows, frosted-glass cards, or dark-mode neon clichés, every surface is laid out on warm uncoated archival paper (`#F2EFE9`) scored by exposed `2px` carbon ink rules (`#0A0A0B`) and zero-radius sharp geometry.

Playable 9:16 commercial cinema monitors, raw 4-Gate production contact sheets, and verifiable live tracker receipts carry full visual authority from pixel one. Cobalt registration ink (`#1438FF`) marks primary commercial actions and alignment crosshairs, while vermilion press stamps (`#D92E14`) reserve signal urgency exclusively for live playback controls and real-time verification badges.

**Key Characteristics:**
- Uncoated archival paper ground (`#F2EFE9`) subtly textured with fixed non-interactive fractal grain (`0.032` opacity).
- Exposed `2px` solid carbon ink grid architecture with strict `0px` corners across all containers, video frames, buttons, and inputs.
- High-contrast display compression (`League Gothic` with generous word spacing) paired with crisp tabular monospace telemetry (`Roboto Mono`) and self-hosted Bengali typography (`Hind Siliguri`).
- Native dark cinema surfaces (`#0F1214` / `#0A0A0B`) reserved for playable video monitors, real 4-Gate production contact sheets, and the Startup Challenge venture dossier.

## Colors

A disciplined editorial print-proof palette anchored in warm archival paper and dense carbon ink, punctuated by two high-contrast signal inks.

### Primary
- **Cobalt Registration** (`#1438ff`): Primary commercial CTAs (`BOOK BDT 8K PILOT`, `LAUNCH PAID PILOT`), scroll-progress registration bar, print alignment crosshairs (`+`), Instagram platform telemetry bars, and keyboard focus rings (`7.3:1` contrast with white text).

### Secondary
- **Vermilion Stamp** (`#d92e14`): Live playback controls (`PLAY 00:20`, `PAUSE`), pulsing live-sync indicator dots, Facebook channel share bars, and high-urgency wound/margin callouts (`5.15:1` contrast with white text).

### Tertiary
- **Tungsten Amber** (`#b87a00`): YouTube platform telemetry bars and warm broadcast data accents inside the Live Content Tracker Ledger.

### Neutral
- **Archival Paper** (`#f2efe9`): Primary page background and resting architectural canvas.
- **Archival Paper Deep** (`#e8e3d9`): Secondary ledger strips, active chart inspector bars, and enterprise pricing bays.
- **Carbon Ink** (`#0a0a0b`): Primary typography, exposed `2px` grid rules, dark contact-sheet ground, and high-authority footer (`18.3:1` contrast on archival paper).
- **Carbon Muted** (`#3d3c39`): Supporting technical captions, timestamps, and secondary prose (`9.6:1` contrast on archival paper).
- **Cinema Obsidian** (`#0f1214`): Interior matte bezel for 9:16 vertical commercial playback monitors and modal cinema theatre.

### Named Rules
**The Two-Ink Signal Rule.** Cobalt Registration owns commercial actions and architectural alignment; Vermilion Stamp owns live playback and real-time receipts. Neither accent is used as a soft background tint across large containers.

**The Paper-Before-Dark Rule.** Warm archival paper leads the portfolio broadsheet; dark obsidian enters deliberately when framing playable cinema footage, studio contact sheets, or high-contrast anchor sections.

## Typography

**Display Font:** League Gothic (fallback: Impact, sans-serif)
**Body & Wordmark Font:** Archivo (fallback: ui-sans-serif, system-ui, sans-serif)
**Technical & Tabular Font:** Roboto Mono (fallback: ui-monospace, SFMono-Regular, monospace)
**Bangla Script Font:** Hind Siliguri Local (`600` / `700`, self-hosted from `/fonts/`)

**Character:** Monumental architectural poster compression paired with crisp utilitarian production telemetry—built to read cleanly both from 15 feet away on a competition projector and up close on a founder's phone.

### Hierarchy
- **Display** (`400`, `clamp(2.8rem, 5.2vw, 6.2rem)`, line-height `0.88`, uppercase): Masthead (`AECLIPSE / 48H AI CINEMA / STUDIO`), major broadsheet section headings, and KPI figures.
- **Headline** (`400`, `1.9rem`–`3.1rem`, line-height `0.94`, uppercase): Case-study titles, 4-Gate step headings, pricing tier titles, and modal headers.
- **Title** (`800`, `1.19rem`–`1.375rem`, tracking `0.11em`, uppercase): Header brand wordmark (`AECLIPSE`).
- **Body** (`400`, `0.9375rem`–`1rem`, line-height `1.6`, max measure `70ch`): Case-study summaries, Wound/World/Image narratives, and enterprise descriptions.
- **Label / Telemetry** (`700`, `0.6875rem`–`0.8125rem`, tracking `0.04em`–`0.08em`, `tabular-nums`, uppercase): Navigation links, video specs (`5600K · CS-09 · -14 LUFS`), receipt rows, and chart axes.

### Named Rules
**The Breathing Display Rule.** Compressed `League Gothic` headlines always carry explicit positive tracking (`≥ 0.03em`) and word spacing (`0.12em`–`0.16em`) so multi-word stacks like `48H AI CINEMA` never visually collide.

**The Tabular Telemetry Rule.** Every metric, view count, share percentage, timecode, and BDT figure uses `font-variant-numeric: tabular-nums` so numbers align strictly across ledger rows and live clock updates.

## Layout

Edge-to-edge architectural grid bounded by exposed `2px solid #0a0a0b` dividers—no floating outer page gutters or centered container islands.

- **Sticky Header:** Fixed `74px` height spanning `100%` viewport width with brand monogram left, slash-delimited monospace navigation center, and primary Cobalt CTA right.
- **First Viewport (Tri-Reel Broadsheet):** 12-column desktop split (`lg:grid-cols-12`) pairing a 3-column architectural press spine (display stack + verification receipt + Pilot CTA framed by six cobalt `+` registration marks) with a 9-column tri-specimen video stage divided into three equal native 9:16 vertical playback bays. Collapses cleanly to stacked full-width columns below `1024px`.
- **Below-the-Fold Rhythm:** Full-bleed horizontal sections separated by continuous `2px` carbon borders, alternating high-density tabular data ledgers (Live Content Tracker, Comparison Matrix) with visual cinema spreads (Commercial Vault, Dark Contact Sheet) and clean 2–4 column architectural grids. Off-screen sections use `content-visibility: auto` with `contain-intrinsic-size: auto 720px`.

## Elevation & Depth

Surfaces are **flat by default**. Structural hierarchy is established through exposed `2px` carbon rules, stark surface contrast (Archival Paper vs. Carbon Ink), and typography scale rather than drop shadows.

### Shadow Vocabulary
- **Modal Press Offset** (`box-shadow: 10px 10px 0 #0a0a0b`): Applied exclusively to native `<dialog>` top-layer Cinema Screening Rooms and Proof Lightboxes to lift them crisply above the dimmed backdrop (`rgba(10, 10, 11, 0.84)`).

### Named Rules
**The Zero-Blur Depth Rule.** No diffused drop shadows, ambient glows, or frosted glass backdrops appear anywhere in the system. Depth comes strictly from `2px` rules, solid tonal shifts, and the single `10px 10px 0` modal press offset.

## Shapes

- **Strict Square Geometry (`0px` radius):** Every button, video viewport, table, input field, badge, and modal dialog maintains razor-sharp `90°` corners (`0px`).
- **Live Signal Exception (`9999px`):** Only the `10px` pulsing vermilion live-sync dot (`live-dot`) and the `40px` crescent-eclipse brand emblem use circular geometry.
- **Registration Crosshairs:** `20px` cobalt `+` vector marks anchor the corners of the hero press spine as subtle press-proof alignment markers.

## Components

Tactile, architectural, and unapologetically direct—controls invert cleanly on hover with crisp `140ms` color snaps and high-contrast `3px` cobalt `:focus-visible` outlines.

### Buttons
- **Shape:** Sharp square corners (`0px`).
- **Primary Cobalt (`btn-cobalt`):** `#1438ff` fill, `#ffffff` text, `2px solid #1438ff` border, `10px 20px` padding; hover flips to `#0a0a0b` carbon fill with `#f2efe9` text.
- **Signal Vermilion (`btn-vermilion`):** `#d92e14` fill, `#ffffff` text, `2px solid #d92e14` border, `6px 12px` padding; reserved for video playback triggers (`PLAY 00:20`, `PAUSE`) and featured tier CTA.
- **Solid Carbon (`btn-ink`) & Outline (`btn-outline`):** `#0a0a0b` fill with `#f2efe9` text (flips to Cobalt on hover) or transparent with `2px solid #0a0a0b` border.

### Verification Receipt & Specimen Video Bays
- **Corner Style:** Sharp `0px` with `2px solid #0a0a0b` outer and internal horizontal dividers.
- **Specimen Frame:** Native `9:15.2` / `9:16` dark obsidian video stage (`#0f1214`) displaying real video poster frames, inline playback controls, live elapsed timecode overlay, and bottom technical spec strip.

### Inputs & Forms
- **Style:** `2px solid #0a0a0b` border, `#f7f4ee` warm off-white surface, `0px` radius, `10px 12px` padding, explicit `<label>` above every input.
- **Focus & Validation:** `3px solid #1438ff` outline (`3px` offset) on `:focus-visible`; `:user-invalid` highlights border in `#d92e14` with `#fff5f3` background only after interaction.

### Navigation & Top-Layer Dialogs
- **Header Nav:** Sticky `74px` archival-paper bar with slash-separated `Roboto Mono` uppercase links and collapsible `2px`-divided mobile menu drawer below `1024px`.
- **Cinema Modal (`press-dialog`):** Native `<dialog>` opened via `showModal()`, styled with `overscroll-behavior: contain` on both `:modal` and `::backdrop`, light-dismiss via `closedby="any"` + pointer fallback, and `@starting-style` entrance respecting `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** frame all commercial videos in native 9:16 vertical bays with real video posters and instant inline playback plus modal expansion.
- **Do** expose exact production telemetry (`5600K`, `FOV 29°`, `-14 LUFS`, `86,645 ORGANIC VIEWS`) in `Roboto Mono` tabular numerals.
- **Do** use `Hind Siliguri Local` with `lang="bn"` whenever displaying authentic Bangla reel titles from the Content Tracker.
- **Do** label BFC and Klassy Missy showcases honestly as `SPEC COMMERCIAL` and cite verifiable live tracker figures.

### Don't:
- **Don't** introduce rounded corners (`border-radius > 0`), blurred drop shadows, gradient text, or glassmorphism.
- **Don't** add decorative eyebrows/kickers above headings—let the `League Gothic` display headline carry the opening weight directly.
- **Don't** compress `League Gothic` words tightly without positive `word-spacing` (`≥ 0.12em`).
- **Don't** place fake testimonials, invented paid client logos, or unverified revenue claims into any section.
