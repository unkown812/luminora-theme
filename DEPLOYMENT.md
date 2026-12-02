# Deployment

## Build

```sh
npm i
npm run build
```

The build uses TanStack Start + Nitro and outputs to `.output/`. `npm run build:dev` is useful for a faster development-mode build.

## Preview

```sh
npm run preview
```

## Pre-deploy checklist

- Set real URLs/endpoints in `src/config/siteConfig.ts` and/or env vars.
- Replace sitemap/robots placeholder domain (`https://example.com`) with deployed domain.
- Configure contact form and newsletter endpoints before relying on submissions.
- Verify `/__l5e` asset URLs resolve in the target environment, or replace with deployed static assets.
- Run `npm run lint`, `npm run test`, `npx tsc --noEmit`, and `npm run build`.

## Lovable

This project is Lovable-connected. Pushes to the connected branch sync to Lovable. Do not rewrite published git history.
