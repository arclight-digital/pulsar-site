// Fails the build when a page ships a note in an HTML comment. An Astro
// <!-- --> comment reaches the visitor as written, and the design notes that
// once sat in Base.astro went out to anyone who viewed the source. Notes go
// in {/* */} or // comments, which Astro drops.
//
// Lit's hydration markers and comments inside declarative shadow roots
// (<template shadowrootmode>) belong to ARC UI's own templates, not to this
// site's Astro markup, so shadow roots are stripped before scanning comments
// (TODO(copy) is still checked across the full HTML).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const COMMENT = /<!--([\s\S]*?)-->/g;
const LIT = /^\??(lit-part\b|\/lit-part\b|lit-node\b|$)/;
const isNote = (text) => !LIT.test(text) && (text.includes('\n') || text.trim().split(/\s+/).length > 3);

function lightDom(html) {
  let out = '';
  let depth = 0;
  const re = /<template\b[^>]*>|<\/template>/gi;
  let last = 0;
  let m;
  while ((m = re.exec(html))) {
    const open = m[0][1] !== '/';
    if (depth === 0) out += html.slice(last, m.index);
    if (open) {
      if (depth > 0 || /shadowrootmode/i.test(m[0])) depth++;
      else out += m[0];
    } else if (depth > 0) {
      depth--;
    } else {
      out += m[0];
    }
    last = re.lastIndex;
  }
  if (depth === 0) out += html.slice(last);
  return out;
}

async function* pages(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* pages(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

export default function noNotes() {
  return {
    name: 'no-notes',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const found = [];
        for await (const page of pages(root)) {
          const html = await readFile(page, 'utf8');
          for (const [, text] of lightDom(html).matchAll(COMMENT)) {
            if (isNote(text)) found.push(`${page.slice(root.length)}: ${text.trim().slice(0, 60)}`);
          }
          if (html.includes('TODO(copy)')) {
            found.push(`${page.slice(root.length)}: unresolved TODO(copy) marker in rendered HTML`);
          }
        }
        if (found.length) throw new Error(`Internal notes or TODO(copy) markers would ship to visitors:\n${found.join('\n')}`);
      },
    },
  };
}
