// The share cards, one per page, as data.
//
// Base.astro looks a page's card up here by its route and emits the og:image
// tags from it; src/pages/og/[card].jpg.ts renders every entry at build time.
// Both read this one list, so a page cannot name a card that is never drawn,
// and a card cannot be drawn with copy that disagrees with its tags.
//
// Adding a page means adding a card: Base.astro throws on a route with no
// entry here, which fails the build rather than shipping a page that shares
// with the wrong picture.
//
// Copy rules for a card: the headline names the page plainly, the way the
// site's navigation would, and the sub says in one factual line what is there.
// No slogans, no set-up and pay-off. The visual is something the page actually
// shows (a real command, a real screenshot, the real build), never an
// illustration of a claim.
import { createHash } from 'node:crypto';
import { changelog, version } from '../data/build';
// The renderer's own source, so a change to how cards are drawn changes
// every card's version (see cardUrl).
import RENDER_SRC from './render.ts?raw';
import { AUTHORS, AUTHOR_KEYS, authorHref } from '../data/authors';
import { postHref, posts } from '../data/blog';
import { IMAGES, SUBLINE, TAGLINE } from '../data/site';
import { THEMES } from '../data/themes';

/** A card's command: after a prompt, with an optional comment beside it. */
export type Line = { cmd: string; note?: string };

export type Visual =
  /** One real desktop screenshot, from site/assets-static/themes. */
  | { kind: 'desktops'; themes: { slug: string; variant: 'dark' | 'light' }[] }
  /** One real app screenshot, from site/assets-static/. */
  | { kind: 'shot'; file: string; width: number; height: number }
  /** One real command, as the poster's small print along the bottom. */
  | { kind: 'terminal'; line: Line; icon?: string }
  /** The latest build, from the build data the changelog page renders. */
  | { kind: 'build' }
  /** An author's portrait, tinted cyan, and the links their page lists. */
  | { kind: 'portrait'; photo: string; links: string[] };

export interface Card {
  /** file name under /og/, and the route it belongs to */
  slug: string;
  path: string;
  headline: string;
  /** a short second line under the headline; optional */
  sub?: string;
  /** og:image:alt, describing the picture rather than repeating the page */
  alt: string;
  visual: Visual;
}

// "2026-09-26T03:00:09Z" -> "September 26, 2026". UTC and spelled out, so the
// card reads the same wherever the build runs and whoever reads it.
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
function longDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) throw new Error(`og cards: unreadable build date ${iso}`);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export const buildDate = longDate(changelog.generated);
export { version };

export const CARDS: Card[] = [
  {
    slug: 'home',
    path: '/',
    // the lockup's tagline, and the hero's subline so a link preview says
    // what Pulsar is
    headline: TAGLINE,
    sub: SUBLINE,
    alt: `The Pulsar logo, "${TAGLINE}", "${SUBLINE}", and a screenshot of the Pulsar desktop in its own dark theme: GNOME with a code editor, btop, Adwaita Demo, the GTK widget factory, and Quick Settings open.`,
    visual: { kind: 'desktops', themes: [{ slug: 'pulsar', variant: 'dark' }] },
  },
  {
    slug: 'agents-app',
    path: '/agents',
    headline: 'Coding agents you can check on from your phone.',
    sub: 'See which session needs you, review its changes, and put a file back.',
    alt: 'The Pulsar logo, "Coding agents you can check on from your phone.", and a screenshot of the Pulsar Agents app showing project sessions, a Claude Code terminal, and the Changes diff pane.',
    visual: { kind: 'shot', file: 'agents-app.webp', width: 1800, height: 1133 },
  },
  {
    slug: 'privacy',
    path: '/privacy',
    headline: 'getpulsar.dev privacy policy',
    sub: 'No analytics, cookies, or third-party scripts. Theme choices stay in your browser.',
    alt: 'The Pulsar logo, the heading "getpulsar.dev privacy policy", and the command curl -I https://getpulsar.dev.',
    visual: { kind: 'terminal', line: { cmd: 'curl -I https://getpulsar.dev', note: 'Static site, zero analytics' } },
  },
  {
    slug: 'agents-privacy',
    path: '/agents/privacy',
    headline: 'Pulsar Agents privacy policy',
    sub: 'No accounts, telemetry, or servers. SSH keys and settings stay on your device.',
    alt: 'The Pulsar logo, the heading "Pulsar Agents privacy policy", and the command pulsar machine pair.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar machine pair', note: 'Direct SSH over LAN or Tailscale' } },
  },
  {
    slug: 'agents-terms',
    path: '/agents/terms',
    headline: 'Pulsar Agents terms of service',
    sub: 'Free, MIT-licensed, direct SSH to your own machines, provided as is.',
    alt: 'The Pulsar logo, the heading "Pulsar Agents terms of service", and the command pulsar machine pair.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar machine pair', note: 'MIT-licensed · Arclight Digital LLC' } },
  },
  {
    slug: 'install',
    path: '/docs/install',
    headline: 'Install Pulsar',
    sub: 'A free ISO, or one command from Silverblue or Kinoite.',
    alt: `The Pulsar logo, the heading "Install Pulsar", and the switch command: sudo bootc switch ${IMAGES.vanilla}:latest.`,
    visual: { kind: 'terminal', line: { cmd: `sudo bootc switch ${IMAGES.vanilla}:latest` } },
  },
  {
    slug: 'coming-from',
    path: '/docs/coming-from',
    headline: 'From Windows or macOS',
    sub: 'Moving your files over, and which Linux apps replace the ones you had.',
    alt: 'The Pulsar logo, the heading "From Windows or macOS", and the command that installs LibreOffice from Flathub.',
    visual: { kind: 'terminal', line: { cmd: 'flatpak install --user flathub org.libreoffice.LibreOffice' } },
  },
  {
    slug: 'cli',
    path: '/docs/cli',
    headline: 'The pulsar command',
    sub: 'Themes, updates, health checks, and agents from one CLI.',
    alt: 'The Pulsar logo, the heading "The pulsar command", and the command pulsar open settings.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar open settings' } },
  },
  {
    slug: 'gamescale',
    path: '/docs/gamescale',
    headline: 'gamescale',
    sub: 'Native resolution for games when fractional scaling is on.',
    alt: 'The Pulsar logo, the heading "gamescale", the gamescale icon, and the Steam launch option gamescale %command%.',
    visual: { kind: 'terminal', icon: 'gamescale', line: { cmd: 'gamescale %command%', note: 'Steam launch options' } },
  },
  {
    slug: 'provenance',
    path: '/docs/provenance',
    headline: 'Provenance',
    sub: 'How each image is built, and the SPDX SBOM attached to it.',
    alt: `The Pulsar logo, the heading "Provenance", and the command that lists the SBOM attached to the image: oras discover ${IMAGES.vanilla}:latest.`,
    visual: { kind: 'terminal', line: { cmd: `oras discover ${IMAGES.vanilla}:latest` } },
  },
  {
    slug: 'changelog',
    path: '/docs/changelog',
    headline: 'Nightly builds',
    alt: `The Pulsar logo, the heading "Nightly builds", and the latest build, ${version}, built ${buildDate}, with its package counts.`,
    visual: { kind: 'build' },
  },
  {
    slug: 'agents',
    path: '/docs/agents-safety',
    headline: 'Agents and safety',
    sub: "What a coding agent can and can't reach on Pulsar.",
    alt: 'The Pulsar logo, the heading "Agents and safety", and the command pulsar agent sandbox on.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar agent sandbox on' } },
  },
  {
    slug: 'themes',
    path: '/docs/themes',
    headline: 'Themes',
    sub: `${THEMES.length} themes for GNOME, GTK apps, the terminal, Text Editor, and the wallpaper.`,
    alt: 'The Pulsar logo, the heading "Themes", and the command pulsar theme set nord.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar theme set nord' } },
  },
  {
    slug: 'theming',
    path: '/docs/theming',
    headline: 'How theming works',
    sub: 'Every file a theme writes, and how revert restores it.',
    alt: 'The Pulsar logo, the heading "How theming works", and the command pulsar theme revert.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar theme revert' } },
  },
  {
    slug: 'coding-agents',
    path: '/docs/agents',
    headline: 'Coding agents',
    sub: 'Claude Code, Codex CLI, Antigravity CLI, or opencode in one shared toolbox.',
    alt: 'The Pulsar logo, the heading "Coding agents", and the command pulsar agent add claude.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar agent add claude' } },
  },
  {
    slug: 'updates',
    path: '/docs/updates',
    headline: 'Updates and rollback',
    sub: 'New nightly builds download in the background and apply at your next restart.',
    alt: 'The Pulsar logo, the heading "Updates and rollback", and the command sudo pulsar rollback.',
    visual: { kind: 'terminal', line: { cmd: 'sudo pulsar rollback' } },
  },
  {
    slug: 'troubleshooting',
    path: '/docs/troubleshooting',
    headline: 'Troubleshooting',
    sub: 'Health checks, a redacted system report, and crash reports.',
    alt: 'The Pulsar logo, the heading "Troubleshooting", and the command pulsar doctor.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar doctor' } },
  },
  {
    slug: 'where-things-go',
    path: '/docs/where-things-go',
    headline: 'Where things go',
    sub: 'Flatpaks, toolboxes, quadlets, and layering as a last resort.',
    alt: 'The Pulsar logo, the heading "Where things go", and the command toolbox create.',
    visual: { kind: 'terminal', line: { cmd: 'toolbox create' } },
  },
  {
    slug: 'gaming',
    path: '/docs/gaming',
    headline: 'Gaming',
    sub: 'Steam, Faugus, Heroic, Bottles, GameMode, ntsync, and the NVIDIA driver.',
    alt: 'The Pulsar logo, the heading "Gaming", and the command pulsar doctor gamemode flatpak-gl.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar doctor gamemode flatpak-gl' } },
  },
  {
    slug: 'gpu-containers',
    path: '/docs/gpu-containers',
    headline: 'GPU containers',
    sub: 'CUDA and local models in Podman on the NVIDIA image, with nothing layered.',
    alt: 'The Pulsar logo, the heading "GPU containers", and a podman run command that passes the NVIDIA GPU to a container.',
    visual: { kind: 'terminal', line: { cmd: 'podman run --device nvidia.com/gpu=all …' } },
  },
  {
    slug: 'blog',
    path: '/blog',
    headline: 'Pulsar blog',
    sub: 'Pulsar releases and Fedora and GNOME upgrades.',
    alt: `The Pulsar logo, the heading "Pulsar blog", and the latest build, ${version}, built ${buildDate}, with its package counts.`,
    visual: { kind: 'build' },
  },
  {
    slug: 'docs',
    path: '/docs',
    headline: 'Pulsar docs',
    sub: 'Install, themes, agents, updates, and how each image is built.',
    alt: 'The Pulsar logo, the heading "Pulsar docs", and the command pulsar doctor.',
    visual: { kind: 'terminal', line: { cmd: 'pulsar doctor' } },
  },
];

/** The fixed cards above, then one per live blog post (its title, its
    description, and the command the post names as its card), then one per
    author (the name, the role and the portrait). */
export async function allCards(): Promise<Card[]> {
  const blog: Card[] = (await posts()).map((p) => ({
    slug: `blog-${p.id}`,
    path: postHref(p),
    headline: p.data.title,
    sub: p.data.description,
    alt: `The Pulsar logo, the heading "${p.data.title}", and the command ${p.data.card}.`,
    visual: { kind: 'terminal', line: { cmd: p.data.card } },
  }));
  const authors: Card[] = AUTHOR_KEYS.map((key) => {
    const a = AUTHORS[key];
    return {
      slug: `author-${key}`,
      path: authorHref(key),
      headline: a.name,
      sub: a.role,
      alt: `The Pulsar logo, the heading "${a.name}", and a portrait photo of ${a.name}, tinted cyan.`,
      visual: { kind: 'portrait', photo: a.photo.large, links: a.links.slice(0, 2).map((l) => l.label) },
    };
  });
  return [...CARDS, ...blog, ...authors];
}

/** The card for a route. Throws, so a page without one fails the build. A
    page under /docs without a card of its own shares the docs card. */
export async function cardFor(path: string): Promise<Card> {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const cards = await allCards();
  const card =
    cards.find((c) => c.path === trimmed) ??
    (trimmed.startsWith('/docs/') ? cards.find((c) => c.path === '/docs') : undefined);
  if (!card) {
    throw new Error(
      `og: no share card for route "${path}". Add one to site/src/og/cards.ts.`,
    );
  }
  return card;
}

/** Where a card is served from, relative to the site root, with a version:
    /og/<slug>.jpg?v=<hash>. The file keeps its name, but Discord, Slack and
    the rest cache a card by its URL and never ask again, so a card that is
    redrawn has to arrive under a new one. The hash covers the card's data and
    the renderer's source; a portrait or wallpaper replaced in place changes
    the picture without changing it. */
export const cardUrl = (card: Card) => {
  const v = createHash('sha256').update(JSON.stringify(card)).update(RENDER_SRC).digest('hex').slice(0, 10);
  return `/og/${card.slug}.jpg?v=${v}`;
};
