// Fails the build when the source breaks a design rule a machine can check.
// The rules are DESIGN.md's "Do's and Don'ts":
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
// - Stacked two-line display headers stay balanced (The Balanced-Stack Rule):
//   the shorter line is at least 75% as wide as the longer line in
//   Isophase Sans Bold, and display-sized stacks stay at or under 6.5em per line.
//
// It reads src/ rather than dist/, so a failure names the file and line it
// came from. Comments are skipped, so a rule quoted in one isn't flagged.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const DISPLAY_FONT = fileURLToPath(
  new URL('../upstream/assets/fonts/Isophase_Sans/static/IsophaseSans-Bold.ttf', import.meta.url),
);
const TOKENS = 'styles/tokens.css';
const SOURCES = /\.(astro|css|ts|mjs|js)$/;
const STACK_MIN_RATIO = 0.75;
const STACK_MAX_DISPLAY_EM = 6.5;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Comments blanked to spaces, newlines kept, so line numbers still count. */
const blank = (s) => s.replace(/[^\n]/g, ' ');
const uncomment = (text) =>
  text
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, blank)
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/^([ \t]*)\/\/.*$/gm, (_, indent) => indent);

/** Glyph advance width loader for Isophase Sans Bold (cmap format 4 + hmtx). */
let displayAdvance;
function loadDisplayFont() {
  if (displayAdvance) return displayAdvance;
  if (!existsSync(DISPLAY_FONT)) {
    displayAdvance = () => 0.56;
    return displayAdvance;
  }
  const buf = readFileSync(DISPLAY_FONT);
  const numTables = buf.readUInt16BE(4);
  const tables = {};
  for (let i = 0; i < numTables; i++) {
    const o = 12 + i * 16;
    tables[buf.toString('ascii', o, o + 4)] = buf.readUInt32BE(o + 8);
  }
  const upm = buf.readUInt16BE(tables.head + 18);
  const numHMetrics = buf.readUInt16BE(tables.hhea + 34);
  const cmap = tables.cmap;
  const nSub = buf.readUInt16BE(cmap + 2);
  let sub = 0;
  for (let i = 0; i < nSub; i++) {
    const rec = cmap + 4 + i * 8;
    const pid = buf.readUInt16BE(rec);
    const eid = buf.readUInt16BE(rec + 2);
    if ((pid === 3 && eid === 1) || pid === 0) {
      sub = cmap + buf.readUInt32BE(rec + 4);
      if (pid === 3) break;
    }
  }
  if (!sub || buf.readUInt16BE(sub) !== 4) {
    displayAdvance = () => 0.56;
    return displayAdvance;
  }
  const segCount = buf.readUInt16BE(sub + 6) / 2;
  const endOff = sub + 14;
  const startOff = endOff + segCount * 2 + 2;
  const deltaOff = startOff + segCount * 2;
  const rangeOff = deltaOff + segCount * 2;
  const cache = new Map();
  displayAdvance = (ch) => {
    const cp = ch.codePointAt(0);
    if (cache.has(cp)) return cache.get(cp);
    let gid = 0;
    for (let i = 0; i < segCount; i++) {
      if (cp > buf.readUInt16BE(endOff + i * 2)) continue;
      const start = buf.readUInt16BE(startOff + i * 2);
      if (cp < start) break;
      const delta = buf.readInt16BE(deltaOff + i * 2);
      const ro = buf.readUInt16BE(rangeOff + i * 2);
      if (ro === 0) gid = (cp + delta) & 0xffff;
      else {
        const g = buf.readUInt16BE(rangeOff + i * 2 + ro + (cp - start) * 2);
        gid = g ? (g + delta) & 0xffff : 0;
      }
      break;
    }
    const adv = buf.readUInt16BE(tables.hmtx + Math.min(gid, numHMetrics - 1) * 4) / upm;
    cache.set(cp, adv);
    return adv;
  };
  return displayAdvance;
}

function measureDisplayEm(line, tracking = -0.035) {
  const adv = loadDisplayFont();
  let width = 0;
  for (let i = 0; i < line.length; i++) {
    width += adv(line[i]) + (i < line.length - 1 ? tracking : 0);
  }
  return width;
}

const cleanInlineText = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

function checkStackedHeadings(text, at) {
  const blockClasses = new Set();
  const displayClasses = new Map(); // class -> letter-spacing em

  for (const styleMatch of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
    for (const rule of styleMatch[1].matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const [, selector, body] = rule;
      const classes = [...selector.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]);
      if (!classes.length) continue;
      if (/(?:^|[;\s])display\s*:\s*block\b/.test(body)) {
        for (const c of classes) blockClasses.add(c);
      }
      const fsMatch = body.match(/(?:^|[;\s])font-size\s*:\s*([^;]*)/);
      if (fsMatch) {
        const sizes = [...fsMatch[1].matchAll(/(\d*\.?\d+)(px|rem|em)\b/g)].map(
          (m) => parseFloat(m[1]) * (m[2] === 'px' ? 1 : 16),
        );
        if (sizes.some((s) => s >= 38)) {
          const lsMatch = body.match(/(?:^|[;\s])letter-spacing\s*:\s*(-?\d*\.?\d+)em\b/);
          const ls = lsMatch ? parseFloat(lsMatch[1]) : -0.035;
          for (const c of classes) displayClasses.set(c, ls);
        }
      }
    }
  }

  // Blank frontmatter, <style>, and <script> so only template markup is scanned.
  const template = text
    .replace(/^---[\s\S]*?---/, blank)
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, blank)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, blank);

  for (const m of template.matchAll(/<(h[1-3])\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const [, , attrs, rawInner] = m;
    if (/[{}]/.test(rawInner)) continue;
    const inner = rawInner.replace(/<span\b[^>]*aria-hidden=["']true["'][^>]*>[\s\S]*?<\/span>/g, '');

    let lines = null;
    if (/<br\s*\/?>/i.test(inner)) {
      lines = inner.split(/<br\s*\/?>/i).map(cleanInlineText).filter(Boolean);
    } else if (blockClasses.size) {
      const spanRe = /<span\b([^>]*)>([\s\S]*?)<\/span>/g;
      const parts = [];
      let last = 0;
      let hitBlock = false;
      for (const sm of inner.matchAll(spanRe)) {
        const cls = sm[1].match(/\bclass=["']([^"']*)["']/)?.[1]?.split(/\s+/) ?? [];
        if (!cls.some((c) => blockClasses.has(c))) continue;
        hitBlock = true;
        parts.push(inner.slice(last, sm.index), sm[2]);
        last = sm.index + sm[0].length;
      }
      if (hitBlock) {
        parts.push(inner.slice(last));
        lines = parts.map(cleanInlineText).filter(Boolean);
      }
    }

    if (!lines || lines.length < 2) continue;

    const headingClasses = attrs.match(/\bclass=["']([^"']*)["']/)?.[1]?.split(/\s+/) ?? [];
    const displayCls = headingClasses.find((c) => displayClasses.has(c));
    const tracking = displayCls ? displayClasses.get(displayCls) : -0.01;
    const widths = lines.map((line) => measureDisplayEm(line, tracking));
    const minW = Math.min(...widths);
    const maxW = Math.max(...widths);
    const ratio = minW / maxW;
    const summary = lines.map((line, i) => `"${line}" ${widths[i].toFixed(2)}em`).join(' / ');

    if (ratio < STACK_MIN_RATIO) {
      at(
        m.index,
        `unbalanced stacked heading (${summary}, ratio ${ratio.toFixed(2)} < ${STACK_MIN_RATIO}): keep stacked lines within 75% of each other's rendered width (The Balanced-Stack Rule)`,
      );
    }
    if (displayCls && maxW > STACK_MAX_DISPLAY_EM) {
      at(
        m.index,
        `stacked display heading line too wide (${summary}, max ${maxW.toFixed(2)}em > ${STACK_MAX_DISPLAY_EM}em): keep each line at or under ${STACK_MAX_DISPLAY_EM}em so it doesn't wrap onto a third line (The Balanced-Stack Rule)`,
      );
    }
  }
}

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

    for (const m of text.matchAll(/<arc-(terminal|code-block|code-group)\b((?:=>|[^>])*)>/g))
      if (!/\btheme-fixed-dark\b/.test(m[2])) at(m.index, `arc-${m[1]} without class="theme-fixed-dark": it would follow the light theme`);

    for (const m of text.matchAll(/arc-(?:terminal|code-block|code-group)[^{};]*::part\(/g)) at(m.index, `restyles the window chrome of ${m[0].split(/\s|:/)[0]}`);

    if (path.endsWith('.astro')) checkStackedHeadings(text, at);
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
