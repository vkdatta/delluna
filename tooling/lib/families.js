'use strict';
// Shared helpers for icon families (alien, alien-bold, alien-fill ...) and pointers.
// Used by organise.js, build.js and validate.js. The browser runtime carries its own
// copy of resolveName() (runtime/delluna.js); tooling/test.js keeps both in sync.

const fs = require('fs');
const path = require('path');

const DEFAULT_STYLES = ['bold', 'duotone', 'fill', 'light', 'thin'];

// Style fallback order. First entry is the requested style; the first style that exists
// in the family wins. Styles missing from this table use: requested, normal, fill, rest.
const FALLBACK = {
  normal: ['normal', 'light', 'bold', 'thin', 'fill', 'duotone'],
  bold: ['bold', 'normal', 'fill', 'light', 'thin', 'duotone'],
  light: ['light', 'normal', 'thin', 'bold', 'fill', 'duotone'],
  thin: ['thin', 'light', 'normal', 'bold', 'fill', 'duotone'],
  fill: ['fill', 'duotone', 'bold', 'normal', 'light', 'thin'],
  duotone: ['duotone', 'fill', 'normal', 'bold', 'light', 'thin']
};

function loadConfig(root) {
  const file = path.join(root, 'general_suffix.txt');
  const cfg = { styles: [], exceptions: new Set(), file };
  if (!fs.existsSync(file)) {
    cfg.styles = DEFAULT_STYLES.slice();
    return cfg;
  }
  let section = 'styles';
  for (const rawLine of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const head = line.match(/^\[(\w+)\]$/);
    if (head) {
      section = head[1].toLowerCase();
      if (!['styles', 'exceptions'].includes(section)) throw new Error(`general_suffix.txt: unknown section [${head[1]}]`);
      continue;
    }
    if (section === 'styles') {
      const s = line.toLowerCase().replace(/^-+/, '');
      if (!/^[a-z0-9]+$/.test(s)) throw new Error(`general_suffix.txt: invalid style suffix "${line}"`);
      if (s === 'normal') throw new Error('general_suffix.txt: "normal" is implicit and must not be listed');
      if (!cfg.styles.includes(s)) cfg.styles.push(s);
    } else {
      cfg.exceptions.add(line);
    }
  }
  if (!cfg.styles.length) throw new Error('general_suffix.txt: [styles] is empty');
  return cfg;
}

// name -> { family, style }. Exact names listed under [exceptions] are never split.
function parseName(name, cfg) {
  const n = String(name);
  if (cfg.exceptions.has(n)) return { family: n, style: 'normal' };
  const lower = n.toLowerCase();
  for (const s of cfg.styles) {
    if (lower.endsWith('-' + s) && n.length > s.length + 1) return { family: n.slice(0, -(s.length + 1)), style: s };
  }
  return { family: n, style: 'normal' };
}

function fileName(family, style) {
  return style === 'normal' || !style ? family : `${family}-${style}`;
}

function styleOrder(style, cfg) {
  if (FALLBACK[style]) return [...new Set([...FALLBACK[style], ...cfg.styles.filter(s => !FALLBACK[style].includes(s))])];
  return [...new Set([style, 'normal', 'fill', ...cfg.styles])];
}

// ---------------------------------------------------------------- pointers

// pointers.jsonl: one line per target, {"target":"animals","sources":["dog","cat"]}.
// A source can only have ONE target. Returns Map(source -> target).
function parsePointers(text, label = 'pointers.jsonl') {
  const map = new Map();
  const lines = String(text || '').split(/\r?\n/);
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    let value;
    try { value = JSON.parse(line); } catch (e) { throw new Error(`${label}:${i + 1}: invalid JSON (${e.message})`); }
    if (!value || typeof value.target !== 'string' || !value.target || !Array.isArray(value.sources)) {
      throw new Error(`${label}:${i + 1}: each line must be {"target":"name","sources":["a","b"]}`);
    }
    for (const s of value.sources) {
      if (typeof s !== 'string' || !s) throw new Error(`${label}:${i + 1}: invalid source ${JSON.stringify(s)}`);
      if (map.has(s) && map.get(s) !== value.target) {
        throw new Error(`${label}:${i + 1}: "${s}" already points to "${map.get(s)}" and cannot also point to "${value.target}"`);
      }
      map.set(s, value.target);
    }
  });
  return map;
}

function serializePointers(map) {
  const byTarget = new Map();
  for (const [s, t] of map) {
    if (!byTarget.has(t)) byTarget.set(t, []);
    byTarget.get(t).push(s);
  }
  return [...byTarget.keys()].sort().map(t => JSON.stringify({ target: t, sources: byTarget.get(t).sort() })).join('\n') + (byTarget.size ? '\n' : '');
}

// Accumulating pointers: sources that are real icons are dropped, self pointers are dropped,
// chains collapse (a->b, b->c becomes a->c, b->c). Throws on cycles.
function normalizePointers(map, isRealFile) {
  const next = new Map();
  const notes = [];
  for (const [s, t] of map) {
    if (isRealFile(s)) { notes.push(`pointer source "${s}" is now a real icon; pointer removed`); continue; }
    if (s === t) { notes.push(`pointer "${s}" pointed to itself; removed`); continue; }
    next.set(s, t);
  }
  for (const s of [...next.keys()]) {
    const seen = new Set([s]);
    let t = next.get(s);
    while (next.has(t)) {
      if (seen.has(t)) throw new Error(`pointers form a cycle through "${t}"`);
      seen.add(t);
      t = next.get(t);
    }
    if (t === s) { next.delete(s); continue; }
    if (t !== next.get(s)) notes.push(`pointer "${s}" collapsed to final target "${t}"`);
    next.set(s, t);
  }
  return { map: next, notes };
}

// A pointer target must exist: a real file, or a family that has at least one real file.
function targetExists(target, ctx) {
  if (ctx.hasFile(target)) return true;
  const p = parseName(target, ctx.cfg);
  return ctx.hasFamily(p.family);
}

// Mirrors runtime resolveItem(). ctx: { cfg, hasFile(name), pointers: Map }.
// Returns the real file name or null.
function resolveName(name, ctx, depth = 0) {
  if (depth > 8) return null;
  if (ctx.hasFile(name)) return name;
  const target = ctx.pointers.get(name);
  const p = parseName(name, ctx.cfg);
  if (target) {
    const r = resolveTarget(target, p.style, ctx, depth + 1);
    if (r) return r;
  }
  for (const s of styleOrder(p.style, ctx.cfg)) {
    const candidate = fileName(p.family, s);
    if (ctx.hasFile(candidate)) return candidate;
  }
  const familyTarget = ctx.pointers.get(p.family);
  if (familyTarget && p.family !== name) {
    const r = resolveTarget(familyTarget, p.style, ctx, depth + 1);
    if (r) return r;
  }
  return null;
}

function resolveTarget(target, requestedStyle, ctx, depth) {
  const t = parseName(target, ctx.cfg);
  const explicit = t.style !== 'normal';
  return resolveName(explicit ? target : fileName(t.family, requestedStyle), ctx, depth);
}

module.exports = { DEFAULT_STYLES, FALLBACK, loadConfig, parseName, fileName, styleOrder, parsePointers, serializePointers, normalizePointers, targetExists, resolveName };
