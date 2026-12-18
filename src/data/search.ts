// What the header's search finds, gathered at build time from what the site
// already knows: every docs page and its sections, the 24 themes, and each
// `pulsar` command. No index service and no runtime fetch: ARC's command
// palette ranks these on the page itself.
import { getCollection, render } from 'astro:content';
import { postHref, posts } from './blog';
import { USAGE } from './cli';
import { DOCS_NAV, hrefOf } from './docs';
import { THEMES, label, setCommand } from './themes';

export type SearchItem = { label: string; href: string; description?: string; keywords?: string; icon?: string };
export type SearchGroup = { heading: string; items: SearchItem[] };

// The sections of the site-written pages: each keeps its table of contents as
// a TOC array of { id, label }, read straight off the page's source.
const PAGE_SOURCES = import.meta.glob('../pages/docs/*.astro', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const TOC_ENTRY = /\{\s*id:\s*'([^']+)',\s*label:\s*'([^']+)'/g;

export async function searchIndex(): Promise<SearchGroup[]> {
  const docs = await getCollection('docs');
  const shipped = new Set(docs.map((d) => d.id));

  const pages: SearchItem[] = [
    {
      label: 'Pulsar Agents',
      href: '/agents',
      description: 'Built-in MCP, tmux session control, Inbox, Agents app, and phone pairing',
      keywords: 'agents mcp tmux inbox mobile ios android flutter phone ssh',
      icon: 'terminal',
    },
    {
      label: 'Pulsar Agents mobile app',
      href: '/agents#mobile',
      description: 'Upcoming Flutter companion app for iOS and Android over direct SSH',
      keywords: 'mobile app flutter ios android app store google play phone qr ssh coming soon',
      icon: 'device-mobile',
    },
    {
      label: 'Privacy policy (getpulsar.dev)',
      href: '/privacy',
      description: 'Static site on Cloudflare with no analytics, cookies, or third-party scripts.',
      keywords: 'privacy policy website getpulsar cloudflare cookies analytics localstorage',
      icon: 'shield-check',
    },
    {
      label: 'Pulsar Agents privacy policy',
      href: '/agents/privacy',
      description: 'No data collection, telemetry, or servers. SSH keys stay on your device.',
      keywords: 'privacy policy mobile app ios ipados android keychain keystore ssh permissions',
      icon: 'shield-check',
    },
    {
      label: 'Pulsar Agents terms of service',
      href: '/agents/terms',
      description: 'Free, MIT-licensed, direct SSH to your own machines, provided as is.',
      keywords: 'terms of service legal tos license mit mobile app ios ipados android',
      icon: 'file-text',
    },
  ];
  const sections: SearchItem[] = [];
  for (const group of DOCS_NAV) {
    for (const l of group.links) {
      if (l.slug && !shipped.has(l.slug)) continue;
      const href = hrefOf(l);
      pages.push({ label: l.label, href, description: group.heading, icon: l.icon });
      if (l.slug) {
        const doc = docs.find((d) => d.id === l.slug)!;
        const { headings } = await render(doc);
        for (const h of headings.filter((h) => h.depth === 2 || h.depth === 3))
          sections.push({ label: h.text, href: `${href}#${h.slug}`, description: l.label });
      } else {
        const name = href === '/docs' ? 'index' : href.replace('/docs/', '');
        const src = PAGE_SOURCES[`../pages/docs/${name}.astro`] ?? '';
        for (const [, id, text] of src.matchAll(TOC_ENTRY))
          sections.push({ label: text, href: `${href}#${id}`, description: l.label });
      }
    }
  }

  // theme:<slug> is not a page: choosing one recolors the site, as the theme
  // picker does (the bar's script hands it to scripts/themes.ts)
  const themes: SearchItem[] = THEMES.filter((t) => !t.placeholder).map((t) => ({
    label: label(t),
    href: `theme:${t.slug}`,
    description: `Try it on this page · ${setCommand(t)}`,
    keywords: `theme ${t.slug} ${Object.keys(t.variants).join(' ')}`,
    icon: 'palette',
  }));

  // "  pulsar doctor [check]    health checks; ..." -> join wrapped continuation
  // lines so the search palette shows complete descriptions instead of fragments.
  const commands: SearchItem[] = [];
  let current: SearchItem | null = null;
  for (const line of USAGE) {
    const start = line.match(/^ {2}(pulsar [^ ].*?)\s{2,}(.+)$/);
    if (start) {
      current = {
        label: start[1],
        href: '/docs/cli',
        description: start[2].replace(/\s+/g, ' ').trim(),
        keywords: 'command cli terminal',
        icon: 'terminal-window',
      };
      commands.push(current);
      continue;
    }
    const cont = current && line.match(/^ {20,}(.+)$/);
    if (cont && current) {
      current.description = `${current.description} ${cont[1].replace(/\s+/g, ' ').trim()}`;
    } else if (!line.trim() || !line.startsWith(' ')) {
      current = null;
    }
  }

  const blog: SearchItem[] = (await posts()).map((p) => ({
    label: p.data.title,
    href: postHref(p),
    description: 'Blog',
    keywords: 'blog news',
    icon: 'newspaper',
  }));

  return [
    { heading: 'Pages', items: pages },
    { heading: 'Blog', items: blog },
    { heading: 'Sections', items: sections },
    { heading: 'Themes', items: themes },
    { heading: 'Commands', items: commands },
  ].filter((g) => g.items.length);
}
