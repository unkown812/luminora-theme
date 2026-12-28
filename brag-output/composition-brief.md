# Hyperframes Composition Brief: Luminora

## Objective

Create a 24-second vertical launch-style brag video for Luminora, a free Light + Dark VS Code theme pair with one shared syntax color language and published WCAG contrast ratios.

## Output

- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: vertical — 1080x1920, 30 fps
- Duration: 24s

## Source Material

- Project root: `C:\Dev\luminora-theme`
- Primary files read: `README.md`, `package.json`, `DESIGN_SYSTEM.md`, `PROJECT_DESCRIPTION.md`, `src/routes/*`, `src/config/siteConfig.ts`, `src/styles.css`, `assets/logo/project-logo.png`, live site capture at `brag-output/site-capture/` (`extracted/tokens.json`, `extracted/visible-text.txt`, `extracted/design-styles.json`, `screenshots/scroll-000.png`, `screenshots/scroll-029.png`, `screenshots/full-page.png`)
- Product name: Luminora
- Tagline / strongest claim: "Calibrated for long coding sessions." / "Light = Dark, without re-learning."
- Key UI or visual moment: live site's `DAYLIGHT PLATE · L* 96` / `NIGHT PLATE · L* 13` equivalence diagram, Colorimetry Index cards, and Light/Dark/Split Syntax Comparator (`ThemeSpec` TypeScript specimen)
- Copy that must appear verbatim (from live site):
  - `Light = Dark, without re-learning.`
  - `ONE COLOR LANGUAGE`
  - `Calibrated for long coding sessions.`
  - `VS CODE THEME PAIR · LIGHT + DARK`
  - `02 THEME MODES` / `01 SHARED SYNTAX LANGUAGE` / `$0 FREE TO INSTALL`
  - `COLORIMETRY INDEX · SYNTAX SPECIMEN` / `Contrast & color roles (WCAG AA / AAA)`
  - `SYNTAX COMPARATOR` / `Luminora Light` / `#F6F4F0` / `Luminora Dark` / `#1D202B` / `Light` / `Dark` / `Split`
  - `// Light = Dark parity verified`
  - `Install Luminora in Visual Studio Code`
  - `Install in VS Code`
- Authentic image assets prepared in `brag-output/assets/`:
  - `plates-diagram.png` — real capture of the Daylight/Night plate equivalence diagram
  - `swatches-full.png` — real capture of the five Colorimetry Index cards
  - `comp-split.png` — real capture of the site's Split syntax comparator
  - `colorimetry-head.png` — real capture of the section label
  - Official mark: `C:\Dev\luminora-theme\assets\logo\project-logo.png`

## Creative Direction

- Tone preset: `polished`
- Creative direction: quiet premium product film for a calibrated coding palette
- Interpretation: editorial restraint, measured holds, clean wipes and color floods, real UI and numbers as the hero; no bouncy or flashy motion.
- Angle: "Calibrated, not decorated" — prove one shared syntax language with the live site's own plates, contrast ratios, and comparator.
- Hook: Daylight `L* 96` and Night `L* 13` plates with identical indigo/terracotta/sage dots and `=`, plus "Light = Dark, without re-learning."
- Outro / punchline: official multicolor mark, "Luminora", "Calibrated for long coding sessions.", coral "Install in VS Code" pill.
- Avoid:
  - Generic SaaS language
  - Abstract filler visuals or unrelated redesign
  - Fabricated VS Code editor screenshots, fake testimonials, or invented download counts
  - Any claim that the local pastel checkout is the deployed design

## Visual Identity

- Background: `#FEFDFC` (canvas); secondary `#FFF6F0`, day plate `#FAF8F5`
- Text: `#25221E` (ink); muted `#6F6C69`
- Accent: `#E34432` (coral CTA/labels); syntax indigo `#5B6EE1`, terracotta `#D97757`, sage `#6E8578`
- Dark plate: `#1D202B` with code foreground `#ECE9E2` and muted `#9AA3B8`
- Display font: `Inter` 600/700, tight letter-spacing (bundled; closest match to live site's Inter Tight)
- Body font: `Inter` 400; labels/code: `IBM Plex Mono` 500/600, uppercase tracked
- Visual references from the project: live site's colorimetry cards, Daylight/Night swatch equivalence diagram, split code comparator, official multicolor flower mark

## LOOK line

1080×1920, warm off-white paper `#FEFDFC`, deep ink `#25221E`, coral `#E34432` accents, 8px radius hairline cards (`#E4E4E4`), Inter 600 tight display plus IBM Plex Mono uppercase metadata, editorial swatch-book precision; BANNED: neon gradients, glassmorphism, bouncing UI, decorative particles, fake editor chrome.

## Storyboard

Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

Scene summary:

1. Hook: Light = Dark — 3.6s — real Daylight/Night plate diagram + verbatim headline
2. Reveal: Calibrated — 4.0s — official logo mark + hero headline + honest 02/01/$0 stat row
3. Proof: Colorimetry index — 4.4s — real five-card WCAG swatch plate + scan accent
4. Demo: Syntax Comparator — 5.6s — exact `ThemeSpec` specimen toggling Light → Dark → Split, ending on real split screenshot
5. Install — 3.6s — verbatim install headline + 4 real install steps
6. Outro — 2.8s — official mark, wordmark, coral install pill

## Audio

- Audio role: warm bed + sparse professional accents
- Audio arc: steady 110 BPM bed with gentle fade-in; 5–6 low-HF-risk accents at plate lock, stat arrival, comparison reveal, toggle clicks, and logo payoff; music fades under the final end card.
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (copy from `<skill-dir>/assets/music/`)
- Music treatment: volume 0.28–0.32, fade-in 0.3s at 0.0, fade-out over 22.8–24.0s
- Music cue guidance: bundled preset `C:\Users\Jay\.agents\skills\brag\assets\music\cues\happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (109.96 BPM, `strongCues`). Lock 3 major moments: colorimetry reveal at `8.74s`, Light→Dark flip at `13.11s`, logo payoff at `22.37s` (±0.15s). Sequential stat/step entrances follow beat-grid points with ≥0.66s spacing to respect reading time.
- Audio-reactive treatment: subtle; use music RMS to gently breathe the coral hairline glow behind the active code plate. No waveform/equalizer visuals.
- Audio-coupled moments:
  - 1.6s — plate lock — `impact/impactSoft_medium_001.ogg`
  - 4.39s — first stat arrival — `interface/bong_001.ogg`
  - 8.74s — colorimetry scan lock — `impact/impactSoft_medium_001.ogg` (beat-locked: 8.74s)
  - 12.0s, 13.11s, 15.29s — Light / Dark / Split toggle clicks — `interface/click_003.ogg`, plus `interface/switch_007.ogg` at 13.11s (beat-locked: 13.11s)
  - 22.37s — logo payoff — `impact/impactBell_heavy_000.ogg` at low volume (beat-locked: 22.37s)
- SFX selection guidance: `C:\Users\Jay\.agents\skills\brag\assets\sfx\sfx-analysis.md` — prefer low/medium high-frequency-risk files for this polished tone.
- Exact SFX choice: Hyperframes should choose exact filenames, timestamps, density, and volume based on the implemented animation.
- Audio files: copy the chosen music and any Hyperframes-selected SFX into `brag-output/composition/assets/`.

## Hyperframes Instructions

Load the composition-building Hyperframes skills — `hyperframes` (composition contract + `data-*` timing, `references/format.md`; motion, eases and seek-safe keyframes in `references/motion.md`; look in `references/look.md`), `hyperframes-registry` (ready-made effects, transitions, titles), `media-use` (music, SFX, audio-reactive data), and `hyperframes-cli` (lint/check/render). /brag is its own workflow: skip the `hyperframes` storyline step: don't read `references/types/*` or `references/story.md`, don't propose storylines, and don't write a `SPEC.md`. The brag plan and composition brief replace them, including the LOOK line above. Also skip its `usage`, `history`, `feedback` and REVIEW.md steps; `check` is brag's gate. Do not route into its generic launch-video workflow. Prefer native Hyperframes conventions over anything in `/brag`.

Requirements:

- Show real UI, copy, and visual elements from the source project (real screenshot crops + exact recreation of the live site's code specimen).
- Keep all text readable in the final render (WCAG contrast pass must have real text coverage, not 0/0).
- Keep total duration at 24 seconds, 1080×1920.
- Include the planned music/SFX layer.
- Treat `/brag` audio notes as guidance, not a fixed cue sheet.
- Run `npx hyperframes check --json` before render — it is brag's single gate, fix every error.
- Keep creation and rendering local.
