#!/usr/bin/env node
// Checks site-authored prose, brand specs, docs, and multi-agent rule wiring
// against .claude/rules/prose.md.
//
// Scope:
// - Checked: src/pages/**, src/components/**, src/layouts/**, src/content/blog/**,
//   src/data/{authors,blog,digest,docs,looks,search,site}.ts, src/og/cards.ts,
//   src/scripts/{beacon,themes,zoom}.ts, README.md, PRODUCT.md, DESIGN.md,
//   .impeccable/design.json, .impeccable/surfaces/*.md, AGENTS.md.
// - Skipped: upstream/, dist/, node_modules/, generated data JSON
//   (changelog.json, manifest.json, themes.json), docs/voice.md (verbatim
//   owner samples), .claude/rules/prose.md (names anti-patterns), prose-audit.md.
//
// Usage:
//   node scripts/prose-lint.mjs            # check whole repo
//   node scripts/prose-lint.mjs <paths...> # check specific files
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

const DEFAULT_GLOBS = [
  'AGENTS.md',
  'README.md',
  'PRODUCT.md',
  'DESIGN.md',
  '.impeccable/design.json',
  '.impeccable/surfaces',
  'src/pages',
  'src/components',
  'src/layouts',
  'src/content/blog',
  'src/data/authors.ts',
  'src/data/blog.ts',
  'src/data/digest.ts',
  'src/data/docs.ts',
  'src/data/looks.ts',
  'src/data/search.ts',
  'src/data/site.ts',
  'src/og/cards.ts',
  'src/scripts/beacon.ts',
  'src/scripts/themes.ts',
  'src/scripts/zoom.ts',
];

const TEXT_EXTS = /\.(astro|md|ts|json)$/;

function walk(path) {
  if (!existsSync(path)) return [];
  const st = statSync(path);
  if (st.isFile()) return TEXT_EXTS.test(path) ? [path] : [];
  return readdirSync(path).flatMap((name) => walk(join(path, name)));
}

/** Blank text to spaces while keeping newlines so line numbers stay accurate. */
const blank = (s) => s.replace(/[^\n]/g, ' ');

/**
 * Strip non-prose regions (style/script blocks in .astro, JS/CSS comments,
 * fenced code blocks in Markdown, and quoted regex literals) so checks target
 * reader-facing prose and docs rather than code comments or CSS tokens.
 */
function proseOnly(text, rel) {
  let out = text;

  if (rel.endsWith('.astro')) {
    // Drop <style> and inline <script> blocks (except keep template strings? no, scripts are checked separately if needed)
    out = out.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, blank);
    out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, blank);
    // Drop JSX {/* ... */} comments
    out = out.replace(/\{\/\*[\s\S]*?\*\/\}/g, blank);
    // Drop frontmatter // and /* */ comments while keeping frontmatter string literals
    const fm = out.match(/^---([\s\S]*?)---/);
    if (fm) {
      const cleanedFm = fm[1]
        .replace(/\/\*[\s\S]*?\*\//g, blank)
        .replace(/^([ \t]*)\/\/.*$/gm, (_, ind) => ind);
      out = `---${cleanedFm}---${out.slice(fm[0].length)}`;
    }
  } else if (rel.endsWith('.ts')) {
    // Strip JS comments and regex literals
    out = out
      .replace(/\/\*[\s\S]*?\*\//g, blank)
      .replace(/^([ \t]*)\/\/.*$/gm, (_, ind) => ind)
      .replace(/\/[^/\n]+\/[gimsuy]*/g, blank);
  } else if (rel.endsWith('.md')) {
    // Strip fenced code blocks (CLI examples / transcripts)
    out = out.replace(/^```[\s\S]*?^```/gm, blank);
  }

  return out;
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// Explicit allowlist for verbatim documentation references or legitimate exceptions.
const ALLOW = [
  // PRODUCT.md quotes banned phrases in its guardrails
  { file: 'PRODUCT.md', rule: 'retired-triad', lineContains: 'ban' },
  { file: 'PRODUCT.md', rule: 'silverblue-plus', lineContains: 'Never' },
  // README.md documents the TODO(copy) build/lint checks
  { file: 'README.md', rule: 'todo-copy', lineContains: '`TODO(copy)`' },
  // Base.astro fallback regex splits legacy titles on [|—]
  { file: 'src/layouts/Base.astro', rule: 'em-dash', lineContains: 'split(' },
];

function isAllowed(rel, rule, lineText) {
  return ALLOW.some(
    (a) =>
      a.file === rel &&
      a.rule === rule &&
      (!a.lineContains || lineText.includes(a.lineContains)),
  );
}

const RULES = [
  {
    id: 'em-dash',
    desc: 'Unicode em dash (use periods, commas, or parentheses)',
    regex: /—|&mdash;/g,
  },
  {
    id: 'prose-double-hyphen',
    desc: 'ASCII "--" used as a prose dash (-- is for CLI flags only)',
    // Space before -- and space after -- (excludes --flag, CSS --var, HTML <!-- -->)
    regex: /(?<![<!-])\s--\s(?!>)/g,
  },
  {
    id: 'curly-apostrophe',
    desc: "curly apostrophe '’' (use straight ASCII \"'\")",
    regex: /’|&#8217;|&rsquo;/g,
  },
  {
    id: 'uk-spelling',
    desc: 'UK spelling (use US English)',
    regex:
      /\b(colours?|recolours?|recoloured|recolouring|coloured|labelled|labelling|enrol|enrolment|enrolled|enrolling|cancelled|cancelling|artefacts?|greys?|centres?|centred|behaviours?|customise[ds]?|customising|organise[ds]?|organising|favours?|favoured|favouring|ellipsise[ds]?|afterwards|any more)\b/gi,
    // Exclude valid US "enrolled" / "enrolling" (double-l is US!)
    filter: (m) => !/^enroll(ed|ing)$/i.test(m[0]),
  },
  {
    id: 'retired-triad',
    desc: 'retired adjective triad ("stylish, atomic, modern/agentic")',
    regex: /\bstylish,\s*atomic\b|\batomic,\s*(?:modern|agentic)\b/gi,
  },
  {
    id: 'silverblue-plus',
    desc: 'Silverblue+ framing (banned by PRODUCT.md)',
    regex: /\bSilverblue\+|on top of Silverblue\b/gi,
  },
  {
    id: 'vague-cta',
    desc: 'vague CTA ("Get started" / "Let us know")',
    regex: /\b(Get started|Let us know\.?)\b/g,
  },
  {
    id: 'todo-copy',
    desc: 'unresolved TODO(copy) marker',
    regex: /TODO\(copy\)/g,
  },
  {
    id: 'gtk-spacing',
    desc: 'missing space in GTK version (use "GTK 4" / "GTK 3")',
    regex: /\bGTK[34]\b/g,
  },
  {
    id: 'old-session-ui',
    desc: 'retired session UI term (use Inbox / Restore / Working / Your turn / Stopped)',
    regex: /\b(Global Inbox|Unarchive|Waiting for you)\b/g,
  },
  {
    id: 'prose-cliche',
    desc: 'banned product-page cliché or booster word',
    regex:
      /\b(seamless(?:ly)?|robust|comprehensive|tactile|effortless(?:ly)?|delightful|vibrant|cutting-edge|first-class|under the hood|just works|in short|here's the thing)\b/gi,
  },
];

function checkFile(absPath) {
  const rel = relative(ROOT, absPath).replace(/\\/g, '/');
  const raw = readFileSync(absPath, 'utf8');
  const lines = raw.split('\n');
  const cleaned = proseOnly(raw, rel);
  const hits = [];

  for (const rule of RULES) {
    // Allow "enrol" / "enrolment" (single-l UK) without flagging US "enroll"/"enrolled"/"enrolling"/"enrollment"
    for (const m of cleaned.matchAll(rule.regex)) {
      if (rule.filter && !rule.filter(m)) continue;
      const lineNo = lineOf(cleaned, m.index);
      const lineText = lines[lineNo - 1] ?? '';
      if (isAllowed(rel, rule.id, lineText)) continue;
      // Skip CLI flags/separators inside inline `...` code or CLI command transcripts (e.g. `pulsar job run ... -- cmd`)
      if (
        rule.id === 'prose-double-hyphen' &&
        (/`[^`]*--[^`]*`/.test(lineText) || /['"]pulsar\s+(?:job|machine)\b[^'"]*\s--\s/.test(lineText))
      )
        continue;
      // Skip "enrolled" / "enrolling" caught only if single-l check wasn't enough; skip CSS variable names
      if (rule.id === 'uk-spelling' && /--[\w-]*grey/.test(lineText)) continue;
      hits.push(`${rel}:${lineNo}: [${rule.id}] ${rule.desc} -> ${JSON.stringify(m[0])}`);
    }
  }
  return hits;
}

function checkAgentWiring() {
  const hits = [];
  const agentsPath = join(ROOT, 'AGENTS.md');
  if (!existsSync(agentsPath)) {
    hits.push('AGENTS.md: missing root AGENTS.md for multi-agent rule discovery');
    return hits;
  }
  const text = readFileSync(agentsPath, 'utf8');
  const required = [
    '.claude/rules/prose.md',
    'PRODUCT.md',
    'DESIGN.md',
    'docs/voice.md',
  ];
  for (const req of required) {
    if (!existsSync(join(ROOT, req))) {
      hits.push(`AGENTS.md: referenced file missing: ${req}`);
    }
    if (!text.includes(`](${req})`)) {
      hits.push(`AGENTS.md: missing @[label](${req}) include`);
    }
  }
  return hits;
}

const args = process.argv.slice(2);
const targets =
  args.length > 0
    ? args.flatMap((a) => walk(resolve(ROOT, a)))
    : DEFAULT_GLOBS.flatMap((g) => walk(join(ROOT, g)));

const uniqueTargets = [...new Set(targets)].sort();
const errors = [];

if (args.length === 0) {
  errors.push(...checkAgentWiring());
}
for (const file of uniqueTargets) {
  errors.push(...checkFile(file));
}

if (errors.length) {
  console.error(`prose-lint: ${errors.length} issue(s) across ${uniqueTargets.length} file(s):\n`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

console.log(`prose-lint: ok (${uniqueTargets.length} files checked, 0 issues)`);
