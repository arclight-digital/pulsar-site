# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People choosing a Linux desktop, ranked by Nick on 2026-11-20 for the front page:

1. Desktop users who want a GNOME desktop that looks set up from first login and recovers when an update breaks.
2. Developers who run coding agents (Claude Code, Codex CLI, Antigravity CLI, opencode) and want an OS that gives those agents a guide, a sandbox, sessions they can undo, an app with an Inbox, and phone pairing.
3. Gamers, many coming from Windows, who want Steam, Faugus, Heroic, Bottles, and an NVIDIA driver image ready without manual tinkering.

People already on Fedora Silverblue or Kinoite are a smaller audience. The download section serves them with a `bootc switch` rebase path.

## Product Purpose

getpulsar.dev is the website for Pulsar, an image-based Linux OS from Arclight (arclight-digital/pulsar). The site explains what Pulsar is, lets visitors try its themes live on the page, and gets them to a download (ISO or rebase). Its docs and blog explain how Pulsar works.

## Positioning

Tagline: "Your lighthouse in the sky." Subline: "Linux that's beautiful out of the box and rolls back when something breaks." Both live in `src/data/site.ts` and stay as they are (confirmed 2026-11-20).

What distinguishes Pulsar:
- One theme engine recolors GNOME Shell, GTK 4 and GTK 3 apps, GTK Flatpaks, the terminal, Text Editor, btop, glass, and the wallpaper together. There are 24 themes (16 light-and-dark, 7 dark-only, 1 light-only), and the wallpaper is a live nebula shader.
- The whole OS is one signed image, rebuilt on nights when its base image, repo, or added packages change. Every update stages a new deployment, and greenboot rolls back automatically after three failed boots in a row.
- Coding agents are built into the workflow: `pulsar agent add`, the guide at `/usr/share/pulsar/AGENTS.md`, the `pulsar mcp` server, the sandbox, session undo, the Agents app and its Inbox, handing work to other Pulsar machines (`pulsar machine`), and pairing a phone with a QR code (`pulsar machine pair`).

Guardrails:
- Fedora Silverblue is the base, never the lead. State Fedora Silverblue plainly only where it is a technical fact (such as install or provenance).
- Never pitch Pulsar as "Silverblue+" or "what Pulsar adds on top of Silverblue", and never name, link, or compare other opinionated distros.
- Never use adjective lists in brand chrome; ban the retired triad "stylish, atomic, modern" / "stylish, atomic, agentic".

## Operating Context

- Pulsar is built nightly (when upstream or repo inputs change) on Fedora Silverblue 45 (bootc / rpm-ostree), with a vanilla image (`ghcr.io/arclight-digital/pulsar`) and an NVIDIA image (`ghcr.io/arclight-digital/pulsar-nvidia`). There is a weekly ISO. Releases are named `YY.M.N`, such as `26.12.1`.
- The site is Astro with ARC UI web components, rendered to static HTML and served by Cloudflare. Marks, fonts, shaders, docs, the changelog, and the manifest come from the OS repo through `upstream/` and the nightly publish. Pushing to `main` deploys.
- A visitor usually judges the OS from the desktop screenshots and the hero sky before they read any copy.

## Capabilities and Constraints

- Gaming: Steam, Faugus, Heroic, and Bottles install on the first boot with a network. GameMode, gamescope, MangoHud, and gamescale (v3.0.0 Rust binary with `gamescale-broker.socket`) ship in the image, alongside an NVIDIA image with Secure Boot module signing (MOK enrollment required once when Secure Boot is on).
- Signed nightly images and weekly ISOs (cosign + Rekor), Secure Boot support, and an SPDX SBOM. Honest limit: `pulsar verify` checks manually, and installed hosts do not enforce signatures on update.
- Pulsar's own programs are written in Rust: `pulsar` CLI (including `pulsar open`), Pulsar Settings, Pulsar Commands (`Super+Space`), Themes (`Super+T`), Welcome to Pulsar, What's New, the installer, the theme engine, and the Agents app (plus the upcoming Flutter companion app for iOS and Android paired via `pulsar machine pair`).
- Never edit `upstream/`, `src/data/changelog.json`, `src/data/manifest.json`, or `src/data/themes.json` by hand.
- Copy follows `AGENTS.md`, `.claude/rules/prose.md`, and `docs/voice.md`. Nick's own wording beats rewording, and AI-written prose fails his Pangram check, so new blog posts and major copy drafts go to him as an outline plus facts.

## Brand Commitments

- Name: Pulsar, by Arclight.
- The Pulsar mark and its animated cuts, Isophase Sans and JetBrains Mono, and the nebula wallpaper shader (`pulsar.frag`, `theme.frag`, and the 8 looks) are core brand assets (confirmed 2026-11-20).
- Voice: dry, technical, confident, honest about limits, and aligned with Nick's writing in `docs/voice.md`.

## Evidence on Hand

- Desktop screenshots for every theme in both supported modes: `assets-static/themes/<theme>/desktop-{dark,light}.webp`, plus `@2x`.
- The Agents app screenshot: `assets-static/agents-app.webp` (1800×1133).
- Pre-rendered nebula stills (`assets-static/nebula-still-{dark,light}.jpg`) and the live shader.
- The nightly changelog and manifest data (`src/data/`), and the public build status at beacon.getpulsar.dev.
- Docs under `/docs` and the blog under `/blog`.
- There are no user counts, testimonials, press quotes, or third-party benchmarks. Don't invent any.

## Product Principles

- Show the thing. The desktop, the themes, and the apps carry the argument, and the words stay short and specific.
- Every claim is backed by the repo, a command, or a screenshot.
- Say what Pulsar doesn't do, and what a default leaves open (the guard and the sandbox are off by default, and installed hosts do not enforce image signatures automatically).
- Fedora is the foundation, not the headline.
