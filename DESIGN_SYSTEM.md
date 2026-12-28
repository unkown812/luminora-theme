# Design System — Luminora

## Brand direction

Pastel, calm, playful, modern, accessible, developer-focused. Abstract gradients, soft surfaces, rounded cards, and strong display typography. The site layout follows the Sketch-analysis tokens in `DESIGN.md` (Newsreader display serif + Inter on soft grey canvases).

## Color tokens

Defined in `src/styles.css` as Tailwind v4 `@theme inline` mappings over CSS custom properties:

- `--color-lum-blue` — soft blue (`#9ecad6`)
- `--color-lum-indigo` — muted indigo (`#748dae`)
- `--color-lum-blush` — blush pink (`#f5cbcb`)
- `--color-lum-rose` — light rose (`#ffeaea`)

Semantic tokens (`--background`, `--foreground`, `--primary`, etc.) plus Sketch-studio tokens (`--canvas`, `--surface`, `--ink`, `--hairline`, halo colors) are defined for the light editorial theme, with a `.dark` token set reserved for a future site dark mode (no site theme toggle exists today — Light/Dark refers to the VS Code themes being showcased).

## Typography

- Display: `Newsreader` (editorial serif), Georgia fallback
- Body/UI: `Inter`, system sans-serif
- Fonts loaded via `<link>` in `src/routes/__root.tsx` (Google Fonts for Newsreader/Inter)

## Components/patterns

- Fixed nav, fat footer
- Rounded cards (`rounded-[1.75rem]` / `2rem`)
- Gradient/ambient backgrounds (`.lum-gradient-soft`)
- Scroll reveal (`.reveal` + IntersectionObserver)
- Masonry grid (`.masonry`)
- Accessible controls: focus-visible rings, labels, aria attributes, reduced-motion support

## Accessibility

- Semantic HTML landmarks
- Keyboard-accessible nav, accordion
- Visible focus styles
- `prefers-reduced-motion` fallback
- No fake success states for unconfigured forms
