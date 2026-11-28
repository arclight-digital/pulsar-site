// Fails the build when the source breaks a design rule a machine can check.
// The rules are DESIGN.md's "Do's and Don'ts" (it sits in the OS repo,
// arclight-digital/pulsar):
//
// - No bar on an edge marks a state: no side border or inset side shadow 2px
//   or wider, and no ::before/::after bar (2-8px wide, a side's full height).
//   A 1px line is a divider, whatever its color: the news strip's "New" rule,
//   the install page's column rule, the home loop's rail.
// - No typeface name outside styles/tokens.css: a font-family is a role,
//   var(--*), and the font shorthand names no family.
// - No drop shadow token: depth is glow and tonal steps, never var(--shadow-*).
// - Every arc-terminal and arc-code-block is theme-fixed-dark, and no
//   stylesheet reaches into their chrome with ::part().
//
// It reads src/ rather than dist/, so a failure names the file and line it
// came from. Comments are skipped, so a rule quoted in one isn't flagged.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const TOKENS = 'styles/tokens.css';
const SOURCES = /\.(astro|css|ts|mjs|js)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Comments blanked to spaces, newlines kept, so line numbers still count. */
const blank = (s) => s.replace(/[^\n]/g, ' ');
const uncomment = (text) =>
  text.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/^([ \t]*)\/\/.*$/gm, (_, indent) => indent);

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/** A length in px (rem and em at 16px); null for none. */
function px(value) {
  const m = value.match(/(-?\d*\.?\d+)(px|rem|em)\b/);
  if (!m) return null;
  return Math.abs(parseFloat(m[1])) * (m[2] === 'px' ? 1 : 16);
}

/** A value's top-level comma-separated parts (commas inside rgb() stay put). */
function layers(value) {
  const out = [''];
  let depth = 0;
  for (const ch of value) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) out.push('');
    else out[out.length - 1] += ch;
  }
  return out;
}

const STYLE = /\b(solid|dashed|dotted|double|groove|ridge|inset|outset)\b/;

function sideBorder(value) {
  const width = px(value);
  if (width !== null) return width >= 2;
  if (/\bthick\b|\bmedium\b/.test(value)) return true;
  return STYLE.test(value); // a style with no width is medium: 3px
}

function insetSideShadow(value) {
  return layers(value).some((layer) => {
    if (!/\binset\b/.test(layer)) return false;
    const [x, y] = [...layer.replace(/\binset\b/, '').matchAll(/(-?\d*\.?\d+)(px|rem|em)?/g)].map(
      (m) => Math.abs(parseFloat(m[1])) * (m[2] === 'rem' || m[2] === 'em' ? 16 : 1),
    );
    return x >= 2 && y === 0;
  });
}

/** Every violation in the tree under root, as "path:line: what". */
export function check(root = SRC) {
  const found = [];
  for (const file of walk(root).filter((f) => SOURCES.test(f))) {
    const path = relative(root, file);
    const text = uncomment(readFileSync(file, 'utf8'));
    const at = (index, what) => found.push(`src/${path}:${lineOf(text, index)}: ${what}`);

    for (const m of text.matchAll(/border-(?:left|right|inline-start|inline-end)(?:-width)?\s*:\s*([^;}"'`\n]*)/g))
      if (sideBorder(m[1])) at(m.index, `a bar on an edge (${m[0].trim()}): show state with a fill, a text color or a ring`);

    for (const m of text.matchAll(/box-shadow\s*:\s*([^;}"'`]*)/g))
      if (insetSideShadow(m[1])) at(m.index, `an inset side shadow is a bar on an edge (${m[0].trim()})`);

    for (const m of text.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      const [, selector, body] = m;
      if (!/::?(before|after)\b/.test(selector)) continue;
      const width = body.match(/(?:^|[;\s])width\s*:\s*([^;]*)/);
      const w = width && px(width[1]);
      const tall = /(?:^|[;\s])height\s*:\s*100%/.test(body) ||
        (/(?:^|[;\s])top\s*:/.test(body) && /(?:^|[;\s])bottom\s*:/.test(body)) ||
        /(?:^|[;\s])inset(-block)?\s*:/.test(body);
      const painted = /(?:^|[;\s])background(-color|-image)?\s*:/.test(body);
      if (w !== null && w >= 2 && w <= 8 && tall && painted)
        at(m.index + m[0].indexOf('{'), `a ${w}px ${selector.trim().split(/\s+/).pop()} bar on an edge`);
    }

    if (path !== TOKENS) {
      for (const m of text.matchAll(/font-family\s*:\s*([^;}\n]*)/g))
        if (!/^\s*(var\(--|inherit\b|initial\b|unset\b)/.test(m[1])) at(m.index, `a typeface named outside tokens.css (${m[0].trim()}): use a font role`);
      for (const m of text.matchAll(/(?:^|[\s;{"'`])font\s*:\s*([^;}\n]*)/g))
        if (/["']/.test(m[1])) at(m.index, `the font shorthand names a typeface (${m[0].trim()}): use a font role`);
      for (const m of text.matchAll(/var\(\s*--shadow-[\w-]*/g)) at(m.index, `${m[0]}) is a drop shadow: depth is glow and tonal steps`);
    }

    for (const m of text.matchAll(/<arc-(terminal|code-block)\b((?:=>|[^>])*)>/g))
      if (!/\btheme-fixed-dark\b/.test(m[2])) at(m.index, `arc-${m[1]} without class="theme-fixed-dark": it would follow the light theme`);

    for (const m of text.matchAll(/arc-(?:terminal|code-block)[^{};]*::part\(/g)) at(m.index, `restyles the window chrome of ${m[0].split(/\s|:/)[0]}`);
  }
  return found;
}

export default function designRules() {
  return {
    name: 'design-rules',
    hooks: {
      'astro:build:start': () => {
        const found = check();
        if (found.length) throw new Error(`Design rules broken (DESIGN.md, Do's and Don'ts):\n${found.join('\n')}`);
      },
    },
  };
}
