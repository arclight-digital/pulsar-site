# Pulsar Site Agent Guide

This repository (`getpulsar.dev`) is the static Astro + ARC UI website for Pulsar, deployed to Cloudflare Workers on every push to `main`.

## Required Rules and Specs

Read and follow every document below before changing copy, structure, or styling:

- @[Prose rules](.claude/rules/prose.md)
- @[Product spec](PRODUCT.md)
- @[Design system](DESIGN.md)
- @[Owner voice samples](docs/voice.md)

## Repo Constraints

- **Never hand-edit generated or OS-synced files:** `upstream/`, `src/data/changelog.json`, `src/data/manifest.json`, `src/data/themes.json`, and `public/assets/`. Fix upstream files in `arclight-digital/pulsar` and let the nightly publish (or theme generator for `themes.json`) update them.
- **Never push to `main` unless explicitly asked:** pushing to `main` triggers a live Cloudflare deploy.
- **Keep locked brand lines intact:** `"Your lighthouse in the sky."` and `"Linux that's beautiful out of the box and rolls back when something breaks."` in `src/data/site.ts`.
- **Preserve Nick's own blog writing:** check `docs/voice.md` before editing posts in `src/content/blog/`.

## Commands and Checks

- `npm run dev`: stage assets and start the Astro dev server (stop it before running `npm run build`).
- `npm run check`: run `astro check` type checking.
- `npm run build`: stage assets and build `dist/` (runs `integrations/design-rules.mjs`, `integrations/arc-dsd.mjs`, `integrations/security-headers.mjs`, and `integrations/no-notes.mjs`).
- `npm run seo`: verify titles (30-65 chars), meta descriptions (110-165 chars), headings, links, alt attributes, JSON-LD, robots, and sitemap in `dist/`.
- `npm run prose`: run `scripts/prose-lint.mjs` against site copy, brand specs, docs, and rule wiring.
- `npm run build:checked`: run `build`, `seo`, and `prose` together.
