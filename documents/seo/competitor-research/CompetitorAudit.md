# Competitor Audit

**Date:** 2026-12-28 · **Method:** Direct fetch/inspection of official competitor sites on this date, plus Marketplace listing review and SERP observation. Content structures noted for opportunity analysis only — no competitor copy, design, or assets were reused.

## Per-Competitor Findings

### Catppuccin — https://catppuccin.com/
- **Structure:** Homepage → Ports, Palette, Community, Blog. Palette is a first-class page (named flavors Latte/Frappé/Macchiato/Mocha with hex values).
- **Positioning:** “Soothing pastel theme” for coding/design; community-driven; ecosystem breadth (ports to many apps) is the moat.
- **Strengths for search:** Palette page captures color-value queries; ports page captures “Catppuccin for <app>” long-tails; Marketplace listing documents settings (`accentColor`, `colorOverrides`, workbench modes) — deep how-to content.
- **Weakness Luminora can address:** Four flavors but the light flavor (Latte) measured poorly for comment contrast in independent Dec 2026 testing (3.49:1; 59.9% of sampled code below WCAG AA — third-party measurement, see Sources). Luminora’s answer is a designed Light/Dark pair with documented palette roles, not an unverified contrast claim.

### Dracula — https://draculatheme.com/visual-studio-code
- **Structure:** Per-app landing pages (hundreds) generated from one template: screenshot, install via Command Palette, install via Git, activating, source/issues links, contributors.
- **Positioning:** “The most famous theme ever created, available everywhere.” Ecosystem scale and recognizability.
- **Strengths:** Massive long-tail surface (“Dracula theme for <app>”), contributor social proof, clear install path on every page.
- **Weakness:** Dark-focused in VS Code (no designed light counterpart in the official extension per 2026 roundups); saturated palette splits opinion over long sessions.

### Nord — https://www.nordtheme.com/
- **Structure:** Homepage with named palette sections (Polar Night, Snow Storm, Frost, Aurora with hexes), Ports, Docs (Installation & Usage, Colors & Palettes, Swatches), Blog, Community.
- **Positioning:** Arctic north-bluish palette for “optimal focus and readability”; modular numbered colors (nord0–nord15).
- **Strengths:** Documentation-led; swatch downloads; ports directory.
- **Weakness:** Dark-only palette in VS Code per 2026 comparison tables; muted contrast is debated (lower editor contrast in dark-theme tests).

### Rosé Pine — https://rosepinetheme.com/
- **Structure:** Themes, Palette, Create (make/submit a theme), Collections, community/social.
- **Positioning:** Muted, minimalist, “passionately subtle”; 240+ app ports.
- **Strengths:** Palette page; Dawn light variant gives it a light story; creator/community funnel.
- **Weakness:** VS Code presence is one port among many; no VS Code-specific readability documentation.

### Marketplace-only leaders (One Dark Pro, Tokyo Night, GitHub Theme, Night Owl, Ayu, Gruvbox, Winter is Coming, Monokai Pro)
- **Structure:** No dedicated marketing site or a thin one; the Marketplace listing *is* the landing page (screenshots, variants list, settings docs, changelog).
- **Positioning:** GitHub Theme = official familiarity + colorblind/high-contrast variants. Night Owl = night coding with accessibility/colorblindness considerations + Light Owl partner. Ayu = Light/Mirage/Dark trio. Gruvbox = warm retro with hard/medium/soft contrast steps. Winter is Coming = deep navy, high comment contrast in tests.
- **Strengths:** Install counts and ratings as trust signals (reported by roundups, not re-verified here); variant breadth.
- **Weakness:** Thin owned-web content — rankings for informational queries are captured by third-party roundups, not the products. Luminora’s owned guides/comparisons already out-structure most of these.

### Emerging “measured readability” niche (Clearsight, Mediterranea, Kvile, Dalton Dark, Gentle, Human)
- **Structure:** Product pages built around *evidence*: WCAG contrast tables, comment-contrast callouts, colorblind-simulation methodology (Machado et al.), CI-enforced contrast checks, variant matrices (Light/Dark × italics).
- **Positioning:** “If it is on screen, you can read it.” Proof, not adjectives.
- **Lesson for Luminora:** The 2026 SERP rewards measurable claims. Luminora cannot fabricate measurements, but it *can* publish its Marketplace-documented design principles (WCAG AA target, 4.5:1 minimum text contrast) and the one computation verifiable from published hexes (Cream↔Deep Purple ≈ 4.9:1). Implemented on /themes and /guides (Phase 18).

### Built-in VS Code themes (Dark 2026 / Light 2026)
- Microsoft shipped new defaults in 2026 that independent testing found pass WCAG AA on every syntax role. This is Luminora’s silent competitor: “good enough, zero install.”
- **Implication:** Luminora must sell *experience* (calm pastel pair, consistent mapping) and *guidance* (how to choose/check), never “more readable than default” without evidence.

## Cross-Competitor Patterns Worth Adopting (structurally, originally)
1. **Palette as content.** Catppuccin/Nord/Rosé all publish hex + role tables. → Luminora palette table added to /themes (Phase 18, from its own Marketplace listing).
2. **Per-variant clarity.** Variant matrices (light/dark/flavors) dominate comparison SERPs. → /comparisons rows + verdict cards.
3. **Install/activate/troubleshoot documentation.** Dracula’s per-app pages and VS Code docs win how-to intent. → /guides troubleshooting + auto-switch articles; /faq picker answers.
4. **Measured-readability framing.** Evidence pages rank for “best theme for eyes/readability.” → /guides “comments first” article with honest methodology.
5. **What to avoid copying:** ecosystem-scale claims, install-count bragging, and medical/eye-health promises — none are Luminora’s to make.
