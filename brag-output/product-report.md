# Luminora — Product Discovery & Promotional Strategy Report

## 1. Product overview

**Verified.** Luminora is a free Visual Studio Code theme pair — **Luminora Light** and **Luminora Dark** — built around readable syntax highlighting, accessible contrast, and one shared semantic color language across both modes. It is presented through a routed TanStack Start / React 19 / Tailwind v4 marketing site with an interactive syntax comparator and colorimetry index.

**Source of truth note (verified discrepancy):** The local checkout (`src/routes/`, `src/styles.css`) is an earlier pastel iteration (`#9ECAD6`, `#748DAE`, `#F5CBCB`, Fraunces/Outfit). The live deployed site at `https://luminora-theme.netlify.app` (captured 2026-12-22) is a newer, shipped design ("Calibrated Light & Dark VS Code Themes", `#FEFDFC` canvas, `#25221E` ink, `#E34432` coral, `#1D202B` night plate, `#FAF8F5` day plate, Inter Tight / Inter / IBM Plex Mono). The reel uses the **live rendered product** as the visual and copy authority, plus the official multicolor logo from `assets/logo/project-logo.png`.

## 2. Problem statement

**Verified (from live site copy):** Many theme pairs treat Light mode as an afterthought. When syntax colors change meaning between Light and Dark, developers have to re-learn their editor when lighting or time of day changes.

## 3. Target audience

**Verified:** Developers who spend long hours in VS Code, switch between bright and dim environments, and want calm readability with consistent syntax roles rather than high-saturation neon accents.

## 4. Main features (verified on the live site)

- Two theme modes: Luminora Light and Luminora Dark.
- One shared syntax color language: keywords/control `#5B6EE1`, strings/literals `#D97757`, comments/meta `#6E8578` — identical semantic hue angles across both plates.
- Colorimetry index with explicit WCAG contrast values: Background/UI `#1D202B` 7.2:1 AAA, Keywords 8.4:1 AAA, Strings 6.1:1 AA, Comments 11.8:1 AAA, Light theme base `#F6F4F0` 14.1:1 AAA.
- Interactive Syntax Comparator with `Light`, `Dark`, and `Split` views showing a real TypeScript specimen (`ThemeSpec`, `luminoraLight`, `// Light = Dark parity verified`).
- Daylight plate `L* 96` / Night plate `L* 13` color-equivalence diagram.
- Free to install (`$0`) from the VS Code Marketplace: `ukown812.luminora-theme`.
- Honest content: no fabricated testimonials, download counts, ratings, or unverified eye-strain claims.

## 5. Most marketable features

1. The **Light/Dark/Split syntax comparator** — shows the core promise instantly, with real code and real token colors.
2. The **WCAG AA/AAA colorimetry index** — specific numbers, not vague "accessible" claims.
3. The **02 / 01 / $0** honesty row (2 theme modes, 1 shared syntax language, $0 free to install).

## 6. Unique selling proposition

**Verified:** "Light = Dark, without re-learning." Luminora calibrates hue angles and perceptual luminance together so keywords, strings, and comments keep the same semantic weight in both themes — with published contrast ratios to back it up.

## 7. Competitive differentiation (evidence-limited)

**Verified from the site's own `/comparisons` route and live copy:** Luminora positions its _shared syntax mapping across Light and Dark_ as a core focus, with a soft pastel blue/indigo/blush palette, versus flavor-based (Catppuccin), variant-based (Nord, GitHub Theme, Night Owl), or dark-focused approaches. The site explicitly states comparisons are informational and preference is subjective. No independent benchmark claims are made in the reel.

## 8. Recommended marketing angle

**Concept: "Calibrated, not decorated."** A quiet, evidence-led product film that lets the real syntax comparator and contrast numbers do the convincing. Open on the Daylight/Night plate equivalence, prove it with the live colorimetry cards and Light→Dark→Split toggle, then close on the free install. Premium editorial precision, zero hype.

## 9. Primary call to action

**Verified:** "Install in VS Code" → VS Code Marketplace listing `ukown812.luminora-theme`.

## 10. Missing information or assets (and how handled)

- **No VS Code editor screen recording or screenshot exists in the repo.** Handled honestly: the reel uses real screenshots of the live product website's own Syntax Comparator and Colorimetry Index (captured directly from `luminora-theme.netlify.app`), plus a faithful HTML recreation of the site's code specimen using exact token hex values from `extracted/tokens.json`. No fabricated VS Code interface is shown.
- **No voiceover requested via `--voice`.** Narration is off in the rendered file; timed typography and sound design carry the story. An optional voiceover script is supplied in §12 for a future narrated cut.
- **Local repo differs from live site.** Documented above; live site wins for on-screen facts.
- **Inter Tight webfont file was not in the capture.** Handled by using HyperFrames' bundled `Inter` with tight tracking, plus bundled `IBM Plex Mono`, matching the live typography closely.

## 11. Deliverable specifications

- Platform: Instagram Reels, YouTube Shorts, Facebook Reels
- Aspect ratio: 9:16, 1080 × 1920, 30 FPS, MP4
- Duration: 24 seconds (within the requested 20–30s window)
- Audio: warm steady music bed (`happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`, 109.96 BPM) + restrained motion-matched SFX; no narration in render

## 12. Optional voiceover script (not rendered)

_Supplied per Phase 6/9 as an optional script for a future narrated version. The delivered reel uses on-screen text and sound design instead._

> Switch from daylight to midnight — and your code should still read the same.
> Luminora is a free Light and Dark VS Code theme pair.
> Keywords, strings, and comments keep their color meaning in both modes, with WCAG contrast ratios published for every role.
> See the same TypeScript specimen in Light, Dark, and Split.
> Luminora. Calibrated for long coding sessions. Free to install in VS Code.

## 13. Instagram caption

> Your theme shouldn't change what a keyword means just because the sun went down. Luminora keeps one syntax color language across Light and Dark — with WCAG AA/AAA contrast ratios to prove it. Free on the VS Code Marketplace.

**Hashtags:** `#VSCode` `#VSCodeThemes` `#DeveloperTools` `#Accessibility` `#ColorTheory` `#CleanCode` `#WebDev` `#DevSetup`

**Suggested posting title:** "Light = Dark, without re-learning."

## 14. Recommended alternative hooks for future reels

1. "Same code. Two lighting conditions. Zero re-learning." — open on the Split comparator, no headline for the first second.
2. "8.4:1 AAA. 11.8:1 AAA. Our syntax colors come with receipts." — open on the colorimetry numbers as large kinetic type.
3. "Most theme pairs treat Light mode as an afterthought." — quote the site's own critique verbatim, then flip to the Daylight/Night equivalence diagram.
