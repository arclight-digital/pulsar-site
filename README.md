<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/arclight-digital/pulsar/main/assets/brand/svg/pulsar-lockup-horizontal-light.svg">
    <img src="https://raw.githubusercontent.com/arclight-digital/pulsar/main/assets/brand/svg/pulsar-lockup-horizontal.svg" width="320" alt="Pulsar">
  </picture>
</h1>

<p align="center">
  Your lighthouse in the sky.<br>
  <sub>Linux that's beautiful out of the box and rolls back when something breaks.</sub>
</p>

<p align="center">
  <a href="https://getpulsar.dev">getpulsar.dev</a> ·
  <a href="https://github.com/arclight-digital/pulsar">the OS</a>
</p>

This repo is the website for [Pulsar](https://github.com/arclight-digital/pulsar).
It is an Astro project built on [ARC UI](https://arcui.dev), rendered to
static HTML and served by Cloudflare.

```bash
npm ci
npm run dev             # stages the brand assets, then serves on localhost:4321
npm run build           # the same, into dist/
npm run build:checked   # build, then run SEO and prose checks
```

Read `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `.claude/rules/prose.md`, and
`docs/voice.md` before changing copy or styling.

## What comes from the OS repo

The marks, fonts, wallpaper shaders, and docs the site uses are copies of
the OS repo's files, kept in `upstream/`. The OS repo's `scripts/publish.sh`
replaces them after each nightly it publishes, and the same commit writes
that night's `src/data/changelog.json` and `src/data/manifest.json`.
`src/data/themes.json` is generated from the OS repo's `theme.toml` files
through the theme engine, and `public/assets/` is staged by `stage-assets.mjs`.

`upstream.list` names every file the site takes, and you edit it here. Don't
edit `upstream/`, `changelog.json`, `manifest.json`, `themes.json`, or
`public/assets/` by hand. Fix the file in the OS repo and let the next
published image or theme sync bring it over.

The docs under `/docs` are the OS repo's `docs/*.md` plus the pages in
`src/pages/docs/`. A repo doc renders at `/docs/<slug>` once a nightly ships
it, and appears in the sidebar once listed in `src/data/docs.ts`.

## How a page is built

Pages use ARC UI's web components. After the build,
`integrations/arc-dsd.mjs` renders each one into declarative shadow DOM, so a
page reads correctly before any JavaScript runs. `npm run dev` skips that
step, which is why dev pages flash as they load.

`npm run build` deletes and re-stages `public/assets` first. A running
`astro dev` loses track of those files and every `/assets/` URL 404s until
it's restarted, so stop the dev server before you build.

The tagline and the subline are in `src/data/site.ts`. The hero, the footer,
the share cards, and the home page's title and description all read them from
there.

### Blog

Posts are Markdown in `src/content/blog/`. The file name is the address
(`upgrade-to-fedora-45.md` is `/blog/upgrade-to-fedora-45`), and
`src/content.config.ts` describes the frontmatter. Two fields hold a post
back:

- `base: 45` keeps it unpublished until the nightly's manifest says the image
  is on Fedora 45.
- `release: 26.11.1` waits for an image that carries that release or a later
  one.

A `banner` line goes above the home page's mark for 30 days
(`BANNER_DAYS` in `src/data/blog.ts`). The index, `/blog/rss.xml`, the share
cards, search, and the Blog links only ever list live posts.

`author` is a key in `src/data/authors.ts`, which has the name, bio, and
portrait for the byline and the about page (`/blog/authors/nick`). Portraits
are committed in color in `assets-static/authors/`. CSS tints them to the
current theme.

Renaming a live post's slug needs a 301 in `public/_redirects`, plus the old
path in `redirects` and `MOVED` in `astro.config.mjs`. Without them, links
people have shared to the old address 404.

### The rest

- `src/og/` draws a 1200×630 share card for every page at build time with
  satori, from the site's own lockup, fonts, and screenshots. None of the
  cards are committed.
- The search index is built with the site (`src/data/search.ts`) and ships
  as JSON on each page. The search palette builds its items from it when the
  page goes idle, or when search is first opened (`SiteTopBar.astro`).
- The theme picker recolors the site with the OS's palettes
  (`src/data/themes.json`), adjusted for contrast in `src/data/sitetheme.ts`.

## Checks

- `integrations/security-headers.mjs` writes `dist/_headers`, with a
  Content-Security-Policy that lists the hash of every inline script.
- `integrations/design-rules.mjs` fails the build if the source breaks a
  design rule a machine can check: a bar on an edge marking a state, a
  typeface named outside `styles/tokens.css`, a `--shadow-*` drop shadow, an
  `arc-terminal` or `arc-code-block` without `theme-fixed-dark`, or `::part()`
  re-styling of `arc-terminal` or `arc-code-block` chrome. The rules come from
  `DESIGN.md`.
- `integrations/no-notes.mjs` fails the build if an HTML comment longer than
  a few words or an unresolved `TODO(copy)` marker would reach visitors. Put
  notes in `{/* */}` or `//` comments, which Astro drops.
- The share-card renderer fails the build if a card's text is too small to
  read or overflows.
- `npm run seo` (`scripts/seo-check.mjs`) checks each page's title and
  description length, its `h1`, internal links, image `alt` attributes,
  structured data, `robots.txt`, and sitemap (skipping meta-refresh redirect
  stubs).
- `npm run prose` (`scripts/prose-lint.mjs`) checks site prose, brand specs,
  and docs for banned dashes, UK spellings, curly apostrophes, retired brand
  phrases, unresolved `TODO(copy)` markers, and `AGENTS.md` wiring.

## Deploying

Every push to `main` deploys. Cloudflare's git integration builds `main` and
serves `dist/` as static assets (`wrangler.jsonc`). Pages are cached with
revalidation, so a deploy goes live as soon as it finishes.
