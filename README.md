# HanziCut landing page

Minimal static landing page for HanziCut, built with Astro and React.

## Local development

```sh
pnpm install
pnpm dev
```

## Production build

```sh
pnpm build
```

The static site is generated in `dist/`.

## Cloudflare Pages

- Build command: `pnpm build`
- Build output directory: `dist`
- Node.js version: `24.19.0` (latest LTS)

Cloudflare Pages reads the pinned version from `.node-version` or `.nvmrc`.
