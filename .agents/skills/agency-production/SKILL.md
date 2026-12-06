---
name: agency-production
description: >-
  Use this skill whenever the founder wants to edit, stitch, color-grade, mix audio,
  burn Bangla/English hooks or subtitles, generate thumbnails, or render final 9:16 videos
  for AEclipse Creative Agency or its clients.
---

# AEclipse Local Video Production & Rendering Studio

## Folder Map
- `production/inbox/` — Drop raw Google Flow Segment A/B clips, client footage, voiceovers, or BGM.
- `production/projects/<slug>/project.json` — Per-video timeline, hook, subtitle, audio, and grade config.
- `production/renders/` — Final exported `.mp4` videos, `_qa_sheet.png` contact sheets, and `_thumb.png` covers.
- `production/assets/fonts/` — Studio Bangla & English fonts (`HindSiliguri`, `NotoSansBengali`, `Montserrat`).
- `production/assets/music/`, `sfx/`, `brand/` — Reusable BGM, sound effects, and brand overlays.
- `production/presets/subtitle_hook_standard_v1.json` — Official AEclipse 9:16 safe zones, grades, and encoding presets.

## CLI Commands (Run from Workspace Root)
```powershell
py production/scripts/studio.py doctor
py production/scripts/studio.py inspect "production/inbox/clip.mp4"
py production/scripts/studio.py new-project my_reel --template drama_20s
py production/scripts/studio.py assemble "production/projects/my_reel/project.json"
py production/scripts/studio.py assemble "production/projects/my_reel/project.json" --preset draft_fast
py production/scripts/studio.py cut "production/inbox/clip.mp4" --start 1.5 --end 11.5
py production/scripts/studio.py audio-fix "production/inbox/clip.mp4" --denoise --lufs -14
py production/scripts/studio.py captions "production/inbox/clip.mp4" --subs subs.json --hook "এখানে *হুক* লিখুন"
py production/scripts/studio.py mograph-template my_reel
py production/scripts/studio.py mograph --spec "production/projects/my_reel/mograph.json" --video "production/inbox/clip.mp4"
py production/scripts/studio.py qa "production/renders/my_reel.mp4"

# Gemini API (requires GEMINI_API_KEY in .env.local)
py production/scripts/studio.py gemini-check
py production/scripts/studio.py gemini-script "অফিসে ক্রেডিট চুরি" --style drama_20s --project ep_01
py production/scripts/studio.py gemini-video "Pixar 3D shot..." --out "production/inbox/segment_a.mp4" --aspect 9:16
py production/scripts/studio.py gemini-transcribe "production/inbox/vo.mp4" --out "production/inbox/subs.json" --lang bn
```

## Subtitle & Hook Standard v1 Rules
1. **Hook Window**: Visible `0.0s–2.0s` ONLY in the top safe zone (`top: 240px`), never lingering into Segment B.
2. **Bangla Shaping**: All text overlays render through headless Chromium (`overlay_renderer.py`) with `Hind Siliguri` / `Noto Sans Bengali` so Bangla যুক্তবর্ণ never break. Wrap highlight words in `*asterisks*` for `#FFD43B` gold emphasis.
3. **Subtitles Safe Zone**: Bottom `390px` above the bottom edge (clear of Reels/Shorts/TikTok captions and right-side buttons).
4. **Audio Mastering**: Loudness normalized to `-14 LUFS`, 48 kHz AAC (`192k`). Clips without audio automatically get matching stereo silence before stitching.
5. **Mandatory Visual QA**: After every `assemble` run, inspect `production/renders/<slug>_qa_sheet.png` (and `_thumb.png` if enabled) with `read_file` to verify zero broken Bangla glyphs, accurate hook cutoff at 2.0s, and clean framing before delivering to the founder/client.
