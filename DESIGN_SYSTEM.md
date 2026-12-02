# Design System — Luminora

## Brand direction

Pastel, calm, playful, modern, accessible, developer-focused. Abstract gradients, soft surfaces, rounded cards, and strong display typography.

## Color tokens (oklch)

Defined in `src/styles.css`:

- `--lum-blue` — soft blue (#9ECAD6 target)
- `--lum-indigo` — muted indigo (#748DAE target)
- `--lum-blush` — blush pink (#F5CBCB target)
- `--lum-rose` — light rose (#FFEAEA target)

Semantic tokens (`--background`, `--foreground`, `--primary`, etc.) are mapped for light/dark modes and Tailwind utilities via `@theme inline`.

## Typography

- Display: `TAN Mon Cheri`, fallback `Fraunces`, Georgia, serif
- Body/UI: `Outfit`, system sans-serif
- Fonts loaded via `<link>` in `src/routes/__root.tsx` (Google Fonts for Fraunces/Outfit). TAN Mon Cheri is referenced as primary display; provide/localize font file if available.

## Components/patterns

- Fixed glass nav, fat footer
- Rounded cards (`rounded-[1.75rem]` / `2rem`)
- Gradient/ambient backgrounds (`.lum-gradient`, `.lum-gradient-soft`)
- Scroll reveal (`.reveal` + IntersectionObserver)
- Masonry grid (`.masonry`)
- Accessible controls: focus-visible rings, labels, aria attributes, reduced-motion support

## Accessibility

- Semantic HTML landmarks
- Keyboard-accessible nav, dialog/lightbox, accordion
- Visible focus styles
- `prefers-reduced-motion` fallback
- No fake success states for unconfigured forms
