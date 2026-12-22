---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/Home.astro","src/components/Hero.astro"]
---

## Scope

The getpulsar.dev home page (`src/pages/index.astro` -> `src/components/Home.astro`, Hero, ThemeShowcase, Agents, GetPulsar). Visitors ranked: desktop users, then agent developers, then gamers.

## Constraints from Nick (2026-11-20)

- Professional and playful, in ARC UI's register. No metaphor worlds, no hardware/spec-sheet framing, and no HTML/CSS copies of Pulsar's UI chrome. Pulsar appears only through pipeline assets (theme desktop captures, the live sky shader, real app screenshots).
- Keep the gamescale figure as it is.
- Keep the locked tagline and subline unchanged.
- Drop the CSS-drawn crash notification unless a real screenshot exists (done: removed from `src/components/Agents.astro`).

## Direction contract (2026-11-20 pre-build brief)

THESIS: You try Pulsar on the page before you install it. Instead of a static logo hero over equal-weight feature blocks, the page puts the theme engine in the visitor's hand in the first viewport and lets real captures carry every section.

OWN-WORLD: The live nebula sky and the Pulsar mark sit on ARC UI's tokens. All color comes from the active theme's two-color contract, so the page re-dyes with each pick. Real desktop and app captures appear large, with a 1px subtle border and a soft grounding shadow. Isophase Sans is used for display and prose, and JetBrains Mono is used for commands and build IDs.

STORY: The visitor sees the desktop, tries themes while the whole page follows, sees what comes set up and how rollback works, sees the Agents app and what agents can and cannot access, sees gamescale's arithmetic, and ends at Download Pulsar.

FIRST VIEWPORT: Desktop 1440×900 fills the frame with the sky shader. The hero shows the mark, `PULSAR` wordmark (`<h1>`), locked tagline and subline, one primary `Download Pulsar` button, theme swatches labeled with the active theme's name and `pulsar theme set` command, and the active theme's desktop capture rising from the bottom edge. On mobile, controls stack with swatches in a horizontal scroll row and the capture peeking below.

FORM: Code-led execution in ARC UI (seed key `1663d65b`). The signature interaction is picking a hero swatch to re-dye the page, sky, and desktop capture together.

FINISH: Every shipping raster carries its provenance, and `DESIGN.md` stays synced with the shipped components.
