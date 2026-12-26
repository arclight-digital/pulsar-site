---
name: Pulsar
description: Ink ground, live wallpaper shader, 24 interactive desktop themes, and ruled build ledgers set in Isophase Sans and Isophase Mono on ARC UI.
colors:
  ink: "#0b0e1a"
  deep: "#241f3d"
  cyan: "#3ecbff"
  peri: "#8fa8ff"
  violet: "#4b3fd4"
  star: "#e9edf7"
  surface-dark: "#0f1222"
  card-dark: "#141830"
  elevated-dark: "#1a1e38"
  surface-light: "#f1f3fa"
  card-light: "#ffffff"
  text-secondary-dark: "rgba(233, 237, 247, 0.76)"
  text-muted-dark: "rgba(233, 237, 247, 0.66)"
  text-ghost-dark: "rgba(233, 237, 247, 0.6)"
  text-secondary-light: "rgba(36, 31, 61, 0.8)"
  text-muted-light: "rgba(36, 31, 61, 0.7)"
  text-ghost-light: "rgba(36, 31, 61, 0.68)"
  border-subtle-dark: "rgba(143, 168, 255, 0.12)"
  border-default-dark: "rgba(143, 168, 255, 0.18)"
  border-bright-dark: "rgba(143, 168, 255, 0.3)"
  border-subtle-light: "rgba(75, 63, 212, 0.12)"
  border-default-light: "rgba(75, 63, 212, 0.2)"
  border-bright-light: "rgba(75, 63, 212, 0.34)"
  chip: "rgba(11, 14, 26, 0.78)"
  on-chip: "rgba(233, 237, 247, 0.7)"
  chip-line: "rgba(143, 168, 255, 0.14)"
typography:
  display:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6.5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "clamp(28px, 3vw, 36px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 20px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  hint:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "2px"
  label-inline:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "2px"
  wordmark:
    fontFamily: "Isophase Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.3em"
  mono:
    fontFamily: "Isophase Mono, ui-monospace, monospace"
    fontSize: "16px"
    fontWeight: 400
  mono-caption:
    fontFamily: "Isophase Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  xs: "3px"
  sm: "5px"
  md: "12px"
  lg: "18px"
  xl: "25px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  4xl: "128px"
components:
  theme-fab:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.star}"
    typography: "{typography.mono-caption}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  fold-summary:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.hint}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  diff-row:
    typography: "{typography.mono}"
    padding: "8px 0"
  download-row:
    typography: "{typography.mono}"
    padding: "16px 0"
---

# Design System: Pulsar

## Overview

Pulsar's site pairs the OS's own wallpaper shader, real desktop captures, and nightly build diffs with ARC UI (Arclight's Lit component library, v5.0.3). Pulsar passes its palette into ARC through ARC's two-color contract and its two typefaces through ARC's font roles. The glow vocabulary, spacing scale, and type contexts come from ARC and are not restated here. What is Pulsar's own is the ink ground, the live wallpaper shader, the theme switcher that re-dyes the entire site in any of the 24 OS themes, and the diff typography that makes version transitions readable at a glance.

The mood is dry and inspectable. The hero opens with the animated mark, the PULSAR wordmark, the locked tagline and subline, one primary Download Pulsar button, an interactive swatch strip of all 24 themes, and the active theme's desktop screenshot peeking up from the bottom edge. Proof across the site is shown as code blocks rendering real commands and outputs, real desktop and app captures, and ruled monospace lists. Emphasis uses light and hue rather than heavy weight: the moving part of a version number glows in the accent, the answer row in the gamescale table lifts to primary and then to accent, and shared or secondary text dims toward ghost.

Hard constraints carried from ARC and `PRODUCT.md`:
- Only one primary button in the hero (no two-button CTA pair).
- No stock photography, illustrations, or borrowed imagery. The only images are the wallpaper shader and its pre-rendered stills, the theme harness's desktop captures, the Agents app screenshot (`agents-app.webp`), author portraits, authored brand SVGs (mark and gamescale icon), and `dither.png` grain.
- No colored left borders or side bars for state.
- No literal font families outside `styles/tokens.css`, and no `--shadow-*` drop-shadow tokens.
- No motion without a state change to explain it.
- Stacked two-line display headers stay punchy and visually even (shorter line at least 75% of the longer line in Isophase Sans Bold, max 6.5em per line so neither line wraps onto a third).

**Key Characteristics:**
- Ink-blue-black ground with cyan and periwinkle accents on dark. Violet is the single accent on light, chosen for contrast.
- One display face at two weights (Isophase Sans 400/700) and one mono face (Isophase Mono 400). Labels are Isophase Sans Bold tracked, overriding ARC's default Tomorrow.
- The wallpaper shader and its pre-rendered stills supply the hero and footer sky. The other rasters are OS outputs: theme renders, desktop screenshots, and the Agents app capture.
- Code blocks (`arc-code-block`, `arc-code-group`) and the footer are pinned dark in both themes (`theme-fixed-dark`). The top bar follows the page's light or dark theme everywhere.
- Hover and emphasis rely on `--glow-xs`, `--glow-sm`, and `--glow-hover` on the accent color rather than thicker borders.
- Hairline-ruled lists (`1px solid var(--border-subtle)`) are the default container. Filled surfaces appear sparingly for screenshots, nightly summary cards, and pill controls.

## Colors

Six named brand colors map per theme onto ARC's accent, surface, text, and border slots. ARC derives glows, focus rings, tints, and status colors from the two accents. Choosing any of the 24 OS themes in the theme picker overrides these tokens dynamically via `src/data/sitetheme.ts` after checking contrast.

### Primary
- **Cyan** (`--cyan`, `{colors.cyan}`): `--accent-primary` on the dark theme (~8:1 on ink). Used for the moving part of a version (`.v-to`), major-bump package names, active controls, links, selection, caret, and focus outlines.
- **Violet** (`--violet`, `{colors.violet}`): both `--accent-primary` and `--accent-secondary` on the light theme, where cyan would fall to ~2.4:1. Every accent role follows it automatically through the contract.

### Secondary
- **Periwinkle** (`--peri`, `{colors.peri}`): `--accent-secondary` on dark. It also tints dark-theme borders (`rgba(143,168,255, .12/.18/.30)`) and chip hairlines so rules on ink read as faintly lit instead of flat gray. It appears solid in the footer spectrum line (`cyan -> peri -> violet`).

### Neutral
- **Ink** (`--ink`, `{colors.ink}`): `--bg-deep` on dark, the page body, the hero ground beneath the shader still, and the footer. Also `theme-color` for dark mode.
- **Surface / Card / Elevated (dark)** (`{colors.surface-dark}` / `{colors.card-dark}` / `{colors.elevated-dark}`): ink lifting toward deep. Card fills fold summaries and summary cards. Surface and elevated are used by ARC components (top bar, code block chrome).
- **Star** (`--star`, `{colors.star}`): `--text-primary` on dark, `--bg-deep` on light, and hero text in dark mode. Also `theme-color` for light mode.
- **Deep** (`--deep`, `{colors.deep}`): `--text-primary` on light and hero text over the light nebula still.
- **Text ramp**: primary, then star (or deep) at 0.76 / 0.66 / 0.60 alpha on dark and 0.80 / 0.70 / 0.68 on light for `--text-secondary`, `--text-muted`, and `--text-ghost`. Every step clears 4.5:1 on its ground.
- **Chip family** (`--chip`, `--on-chip`, `--chip-line`): translucent ink chip, muted star text, and periwinkle hairline for overlays positioned over the shader.
- **Status**: `--color-warning` marks the `downgraded` tag in the ledger. `--color-success` and `--color-error` color the check and X icons in the `Agents can` / `Agents can't` columns.

### Named Rules
**The Two-Color Rule.** Brand colors enter ARC through `--accent-primary` / `--accent-secondary` and their `-rgb` twins, declared per theme in `src/styles/tokens.css`, which loads after ARC's `base.css` and wins on cascade order. Nothing spells a channel triplet outside `tokens.css` and `sitetheme.ts`.

**The Lift-Then-Hue Rule.** Hierarchy is built by lifting to `--text-primary` and then to the accent, never by stepping down the gray ramp. The gamescale answer row moves muted -> primary -> accent with `--glow-xs`. Version transitions move ghost (shared parts) -> secondary (from) -> accent (to).

**The Contrast-Not-Taste Rule.** The accent changes per theme (cyan on ink, violet on star) for contrast alone. Any new accent role must clear 4.5:1 on both grounds or use the contract's slot instead of a hand-picked color.

## Typography

**Display Font:** Isophase Sans 700 (fallback `system-ui, sans-serif`)
**Body Font:** Isophase Sans 400 (same fallback)
**Label / Mono Font:** Isophase Mono 400 (fallback `ui-monospace, monospace`). Labels use Isophase Sans 700, uppercase, tracked.

**Character:** One sans at two weights handles prose and headings. Everything a machine produced (package names, versions, digests, filenames, commands, timeline stage names) uses monospace. Display headlines sit tight with negative tracking. Labels are small, bold, and widely tracked. The wordmark stretches that label treatment to `0.3em`.

### Hierarchy
- **Display** (700, `clamp(2.4rem, 6.5vw, 4.25rem)`, 0.98, -0.03em): hero wordmark, stacked home statements (`.statement` with a block `.lift` accent line at `clamp(2.4rem, 5.2vw, 4.25rem)`), and display stats on the home page and changelog. Balanced wrap with `overflow-wrap: anywhere` for long package names.
- **Headline** (700, `--text-2xl`, `--heading-lh` 1.2, -0.01em): chapter `h2` headings and page headings.
- **Title** (700, `--text-lg`, 1.2): `h3` band headings in the ledger and docs subsections.
- **Lede** (400, `--text-lg`, `--text-secondary`, max 62ch): the opening paragraph under a chapter heading.
- **Body** (400, `--text-md` 17px, 1.7): prose, with `text-wrap: pretty` on `p`, `li`, and `figcaption`.
- **Hint** (400, `--text-sm`, `--text-muted`, max 62ch): muted notes under a code block, list, or section.
- **Label** (700, `--label-size` 12px, `--label-spacing` 2px, uppercase): footer column titles and eyebrow labels.
- **Label-inline** (700, `--label-inline-size` 10px, 2px, uppercase): `+N packages` and `downgraded` tags in diff rows, the vanilla/nvidia column of a download row, and table column heads.
- **Wordmark** (700, `--text-sm` in the bar / `--text-lg` in the footer, `--glyph-lh` 1, 0.3em): `PULSAR`, uppercase, with negative right margin to absorb the trailing letter spacing.
- **Mono** (400, `--text-sm`, tabular numerals): diff rows, filenames, commands, and timeline stage names.
- **Mono caption** (400, `--text-xs`, 0.02em, `--text-muted`): captions above or below code blocks (such as `"Verify the checksum manifest and ISO:"`).

### Named Rules
**The Machine-Wrote-It Rule.** Anything a build, shell, or package manager produced is set in `--font-mono`: package names, versions, digests, filenames, commands, and timeline stage names. Prose about it uses Isophase Sans.

**The Type-Context Rule.** Text uses an ARC context (`--label-*`, `--label-inline-*`, `--heading-lh`, `--glyph-lh`, `--body-*`) or a `--text-*` step. Do not write typeface names outside `src/styles/tokens.css` (enforced by `integrations/design-rules.mjs`).

**The Whole-Version Rule.** A version transition prints both versions in full. Shared head and tail parts dim to ghost, and the moving part of the target lifts to accent. Never factor out shared parts.

**The Balanced-Stack Rule.** A stacked two-line display headline (such as `.statement` with a block `.lift` accent line) stays punchy and visually even: the shorter line is at least 75% as wide as the longer line in Isophase Sans Bold, and neither line exceeds 6.5em so it never wraps onto a third line in a split column (enforced by `integrations/design-rules.mjs`).

## Layout

Pages use a single centered column (`<arc-container size="lg">`) under a `.page` wrapper padded `--space-4xl` at the top to clear the fixed top bar. The top bar is `<arc-top-bar fixed contained="lg">`, transparent on the home page until scrolled and solid on inner pages.

Home chapters use `.chapter` (`padding-block: --space-3xl --space-2xl`) separated by `1px solid var(--border-subtle)` hairlines. Two-column grids inside chapters carry prose beside visuals or code blocks (`minmax(0, 5fr) minmax(0, 7fr)`, `7fr 5fr`, or `1fr 1fr`) with a `--space-2xl` gutter, collapsing to one column at `max-width: 56rem`.

Vertical rhythm follows ARC's scale: 4 / 8 / 16 / 24 / 40 / 64 / 96 / 128. Row lists use `--space-sm` (diff rows) or `--space-md` (download rows) block padding. Prose measures cap at 62ch for ledes and hints.

## Elevation & Depth

Depth comes from ARC's glow tokens on the accent color and tonal surface steps (ink -> surface -> card -> elevated), never from `--shadow-*` elevation tokens (enforced by `integrations/design-rules.mjs`). Rest states stay flat. Soft grounding shadows (`rgb(0 0 0 / ...)`) are reserved for real screenshots (`Hero.astro` desktop peek, `Agents.astro` app capture) and floating controls (`ThemePicker.astro` FAB) so they separate cleanly from the shader sky.

### Glow Vocabulary
- **Text lift** (`text-shadow: var(--glow-xs)`, `0 0 6px rgba(accent, .42)`): target versions, major-bump package names, gamescale answer rows, and footer or file links on hover.
- **Active dot / pill** (`box-shadow: var(--glow-sm)`, `0 0 8px rgba(accent, .42)`): active indicators and pressed pills.
- **Fold hover** (`box-shadow: var(--glow-hover)`, `0 0 12px rgba(accent, .22)` with `border-color: var(--border-bright)`): `<details>` fold summaries on hover.
- **Focus** (`outline: 2px solid var(--accent-primary); outline-offset: 2px; box-shadow: var(--focus-glow)`): every `:focus-visible`.

### Named Rules
**The Glow-Over-Outline Rule.** Emphasis and hover use `--glow-*` on the accent color, never a thicker or darker border. A border may shift color on hover (`subtle -> bright`) only alongside a glow.

**The Dark-Frame Rule.** Code blocks (`arc-code-block`, `arc-code-group`) and the footer stay `theme-fixed-dark` in both themes. Commands and transcripts use `<arc-code-block class="theme-fixed-dark">` in its `default` variant (`label` for prose titles, `filename` for literal files or invoked commands) and `<arc-code-group class="theme-fixed-dark" sync-key="image">` for paired Intel/AMD and NVIDIA commands, with no window chrome and no status bar. `arc-terminal` and `variant="window"` are not used, and stylesheets must not target `arc-code-block::part(...)` or `arc-code-group::part(...)` (enforced by `integrations/design-rules.mjs`).

## Shapes

Content lists are rectilinear and ruled: `1px solid var(--border-subtle)` hairlines on each row top and list bottom, with no side borders and no fill. Floating controls and tags are pills (`--radius-full`): the theme picker FAB, fold summaries, badges, and swatch buttons. Corners are ARC's squircles (`data-corners="squircle"` on `<html>`, `superellipse(1.55)`), with pill controls kept round (`data-controls="round"`). The site's own pills and circles set `corner-shape: round`. ARC's `--radius-md` (12px) is inherited by code blocks. Firefox has no `corner-shape`: ARC's components clip to the squircle there, and of the site's own boxes only the ones nothing focuses do, since the clip would cut off a focus outline. The rest stay circular in Firefox. The footer opens on a 2px spectrum line (`linear-gradient(90deg, cyan, peri, violet)`).

## Components

39 ARC UI custom elements are registered in `src/layouts/Base.astro`, pre-rendered to declarative shadow DOM by `integrations/arc-dsd.mjs`, and hydrated by Lit. Their styling comes from ARC under Pulsar's tokens. The patterns below are the site's own light-DOM components.

### Buttons
- **Shape:** ARC's round pill (`data-controls="round"`).
- **Primary:** `<arc-button variant="primary">` for `Download Pulsar` in the hero and `Install` in the top bar.
- **Secondary:** `<arc-button variant="secondary">` for `Read the docs` at the bottom of `#install`. The hero has no secondary button.
- **Tertiary:** plain `<a>` links and `.more` links under chapters (accent color, underline on hover).
- **Icon:** `<arc-icon-button variant="ghost" size="md">` for the GitHub link beside `<arc-theme-toggle icon-only>`.

### Controls & Containers
- **Theme picker (`ThemePicker.astro`):** floating pill button (bottom-right) that opens an `<arc-sheet>` listing all 24 themes and all 8 wallpaper shader looks.
- **Ruled list:** no fill, hairline rows. Used by diff rows (`.drow`), download rows (`.row`), and comparison tables.
- **Disclosures (`<arc-collapsible>`):** FAQ items (`GetPulsar.astro`), changelog rebuild folds (`Ledger.astro`), and the mobile docs menu (`Docs.astro`).
- **Cards (`<arc-card>`):** nightly build record (`Home.astro`), onboarding and docs callouts (`GetPulsar.astro`), featured blog card (`blog/index.astro`), and prev/next post navigation (`blog/[slug].astro`).
- **Code blocks & groups:** `<arc-code-block class="theme-fixed-dark">` for copyable commands and transcripts, and `<arc-code-group class="theme-fixed-dark" sync-key="image">` for paired Intel/AMD and NVIDIA commands.
- **Timelines:** `<arc-timeline heading-level="3">` for the nightly update loop (`Home.astro`), phone pairing steps (`agents.astro`), and supply chain pipeline (`Pipeline.astro`).
- **Interactive previews (`agents.astro`):** `<arc-tabs>` / `<arc-tab>` for the MCP tool directory and wiring paths, `<arc-diff>` for the Changes revert preview, and `<arc-qr-code contrast>` for the SSH phone pairing card.
- **Description lists:** `<arc-description-list>` for pairing metadata (`agents.astro`) and verifiable endpoints (`docs/provenance.astro`).

### Navigation
- **Top bar (`SiteTopBar.astro`):** `<arc-top-bar fixed contained="lg" mobile-menu="nav" mobile-center="hidden">`, 28px animated mark + `PULSAR` wordmark on the left, `<arc-navigation-menu>` (`variant="muted"` pills) in the center powering both desktop links and the mobile slide-down panel, and search pill (`<arc-command-palette>` + `<arc-kbd>`), theme toggle, GitHub icon button, and `Install` primary button on the right. Transparent on `/` until scrolled, and follows the active light or dark theme everywhere.
- **Docs sidebar (`Docs.astro`):** `<arc-sidebar>` + `<arc-sidebar-section>` + `<arc-sidebar-link>` (anchor-adoption form) on desktop, paired with `<arc-scroll-spy>` on the right and `<arc-collapsible>` on phones.
- **Footer (`SiteFooter.astro`):** `<arc-footer contained="lg" no-border>` inside a `theme-fixed-dark` wrapper under the 2px spectrum line, with three label-titled link columns, the Arclight badge, license line, and the pulsing mark over the nebula sky.
- **Skip link** and **scroll-to-top** (threshold 900) come from ARC.

### Diff Row
One version transition per row: monospace name (accent with `--glow-xs` on a major bump), an optional `+N packages` label-inline tag with a `caret-down` icon rotating 180deg in 0.25s, an optional warning-colored `downgraded` tag, and the right-aligned `Version` component. Groups use `<details>` with indented secondary monospace members. Visual transitions carry `aria-hidden="true"`, paired with a spoken sentence in `.sr-only`.

### Sky
Two absolutely-positioned canvases behind the hero: `#sky` runs `upstream/assets/shaders/pulsar.frag` (or `theme.frag` for non-default themes) in WebGL1 (DPR capped at 2, one full-screen triangle), and `#skyfade` snapshots the outgoing look for crossfades. The CSS ground is the pre-rendered nebula still (dark or light). Eight looks (`nebula`, `leak`, `satin`, `holo`, `relief`, `tide`, `orbit`, `beacon`; files in `upstream/assets/shaders/looks/`) support both dark and light modes. Reduced motion renders still frames that redraw only on user selection.

### Motion
Every authored transition uses `--ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`). Durations are 0.2s (color, border, shadow), 0.25s (caret), 0.3s (picker), and 2.4s (pulse). All animations stop under `prefers-reduced-motion`, and `scroll-behavior: smooth` reverts to `auto`. The mark's flywheel spin (`spin.ts`) is an unadvertised easter egg with no cursor, focus ring, or accessibility exposure, and does not run under reduced motion.

## Do's and Don'ts

### Do
- **Do** use `var(--*)` tokens from ARC or `src/styles/tokens.css` for colors, sizes, radii, and typefaces so every theme can override them.
- **Do** set machine output in `--font-mono` with `font-variant-numeric: tabular-nums` where figures align.
- **Do** build emphasis by lifting muted -> primary -> accent with `text-shadow: var(--glow-xs)`, and hover by glow (`--glow-xs` / `--glow-hover`) with at most a border color shift.
- **Do** contain lists with `1px solid var(--border-subtle)` hairlines (row top, list bottom) and no fill. Reserve `--radius-full` pills for floating controls and tags.
- **Do** add `class="theme-fixed-dark"` to every `arc-code-block` and `arc-code-group`.
- **Do** open chapters with `h2` -> `.lede` (62ch) -> content -> `.hint` or `.more` inside `<section class="chapter">`.
- **Do** declare light-theme overrides twice, under `[data-theme='light']` and `@media (prefers-color-scheme: light) [data-theme='auto']`, mirroring ARC's structure.
- **Do** guard motion with `prefers-reduced-motion` and use `--ease-out` for every transition.
- **Do** keep marketing display headers punchy and balance stacked two-line display headers so both lines sit within 75% of each other's rendered width in Isophase Sans Bold (max 6.5em per line).

### Don't
- **Don't** mark state with a colored left border, an active-edge bar, or a side stripe on an alert (`integrations/design-rules.mjs` fails the build).
- **Don't** add stock photos or third-party illustrations. Only OS outputs (shader and stills, theme renders and desktop screenshots, Agents app screenshot), author portraits, authored brand SVGs, and the dither grain tile belong on the site.
- **Don't** write typeface names outside `src/styles/tokens.css` (`integrations/design-rules.mjs` fails the build).
- **Don't** use `--shadow-*` drop-shadow tokens (`integrations/design-rules.mjs` fails the build).
- **Don't** let a code block follow the light theme, use `arc-terminal` or `variant="window"`, or restyle `arc-code-block` chrome with `::part()` (`integrations/design-rules.mjs` fails the build).
- **Don't** step hierarchy down the gray ramp (secondary, muted, and ghost sit close together). Lift toward primary and accent instead.
- **Don't** factor shared parts out of a version transition or truncate package names. Dim shared parts and let long names wrap.
- **Don't** hard-code an accent for contrast. Use the theme's accent slot or the chip family so both dark and light modes clear 4.5:1.
- **Don't** stack a lopsided display header where one line is much wider than its `.lift` twin, or flatten a marketing display header into a dry sidebar label (`integrations/design-rules.mjs` fails the build on unbalanced stacks).
