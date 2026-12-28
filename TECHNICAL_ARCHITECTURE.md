# Technical Architecture

## Runtime

- **Framework**: TanStack Start on React 19
- **Build/dev**: Vite 8 via `@lovable.dev/vite-tanstack-config`
- **Server**: Nitro (Cloudflare module preset in build output)
- **Routing**: TanStack Router file-based routes in `src/routes`
- **Styling**: Tailwind v4 CSS-first config in `src/styles.css`, CSS custom-property design tokens
- **Icons**: Lucide React
- **Testing**: Vitest + jsdom + Testing Library

## Key files

- `src/routes/__root.tsx` — document shell, global meta, layout
- `src/routes/*.tsx` — page routes with per-route `head()`
- `src/components/site/*` — shared layout, nav, footer, reveal, section headings, back-to-top
- `src/config/siteConfig.ts` — central product/link/endpoint configuration
- `src/server.ts` — SSR error handling wrapper
- `src/start.ts` — TanStack Start middleware (CSRF/error middleware)

## Data/content

Content is static and component-local where appropriate. External integrations (contact/newsletter) are config-driven and require real endpoints.
