# Deployment

## Build

```sh
npm i
npm run build
```

The build uses TanStack Start + Nitro. With the default (Cloudflare) preset it outputs to `.output/`; on Netlify, `netlify.toml` sets `NITRO_PRESET=netlify`, which emits static assets to `dist/` and the server function to `.netlify/functions-internal/`. `npm run build:dev` is useful for a faster development-mode build.

## Preview

```sh
npm run preview
```

## Pre-deploy checklist

- Set real URLs/endpoints via env vars (see `.env.example`); `src/config/siteConfig.ts` holds public fallbacks only.
- Keep `VITE_SITE_URL`, `public/sitemap.xml`, and `public/robots.txt` on the same deployed domain (currently `https://luminora-theme.netlify.app`).
- Configure contact form and newsletter endpoints (`VITE_CONTACT_FORM_ENDPOINT`, `VITE_NEWSLETTER_ENDPOINT`) before relying on submissions; until then the UI shows an honest "not available yet" message.
- Run `npm run lint`, `npm run test`, `npx tsc --noEmit`, and `npm run build`.

## Lovable

This project is Lovable-connected. Pushes to the connected branch sync to Lovable. Do not rewrite published git history.
