'use strict';
// Organises src/icons into one folder per icon family and merges metadata.
//
//   src/icons/alien/alien.svg, alien-bold.svg, ..., alien.json
//   src/icons/animals/cat/cat.svg, cat-fill.svg, cat.json      (manual folders are kept)
//
// - Which suffixes count as styles comes from general_suffix.txt.
// - Legacy src/metadata/<name>.json files are merged into one <family>.json per family
//   (normal style wins, then the first available style) and src/metadata is removed.
// - pointers.jsonl is normalised (real icons removed from sources, chains collapsed).
// - Idempotent. `--check` changes nothing and exits 1 when something would change.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const fam = require('./lib/families');

const root = path.resolve(process.env.DELLUNA_ROOT || path.join(__dirname, '..'));
const iconsDir = path.join(root, 'src/icons');
const legacyDir = path.join(root, 'src/metadata');
const pointersFile = path.join(root, 'pointers.jsonl');
const checkOnly = process.argv.includes('--check');
const quiet = process.argv.includes('--quiet');

const cfg = fam.loadConfig(root);
const posix = p => p.split(path.sep).join('/');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
function clean(svg) {
  return String(svg).replace(/<!--[\s\S]*?-->/g, '').replace(/\sdata-delluna-id=["'][^"']*["']/gi, '').replace(/\r?\n/g, ' ').replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();
}
function fallbackId(name, raw) {
  return 'dl_' + crypto.createHash('sha256').update(name + String.fromCharCode(0) + clean(raw)).digest('hex').slice(0, 20);
}
function readJSON(file) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { throw new Error(`Invalid JSON ${posix(path.relative(root, file))}: ${e.message}`); } }
const uniq = a => [...new Set((a || []).map(x => String(x).trim()).filter(Boolean))];

function familyJSON(data) {
  const arr = a => '[' + a.map(x => JSON.stringify(x)).join(', ') + ']';
  const styles = Object.entries(data.styles).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
  return `{\n  "tags": ${arr(data.tags)},\n  "categories": ${arr(data.categories)},\n  "styles": {\n${styles}\n  }\n}\n`;
}

// ------------------------------------------------------------------ scan
const all = walk(iconsDir);
const svgs = all.filter(f => f.toLowerCase().endsWith('.svg'));
const jsons = all.filter(f => f.toLowerCase().endsWith('.json'));

const families = new Map(); // family -> { name, files: [{name, style, abs, container}] }
const seenNames = new Map();
const entries = [];
const dirFamilies = new Map(); // directory (relative) -> families that have an svg directly inside it
for (const abs of svgs) {
  const rel = posix(path.relative(iconsDir, abs));
  const name = path.basename(rel, path.extname(rel));
  if (seenNames.has(name)) throw new Error(`Duplicate icon name "${name}" in ${seenNames.get(name)} and ${rel}. Public icon names are filename-only.`);
  seenNames.set(name, rel);
  const { family, style } = fam.parseName(name, cfg);
  const dir = path.posix.dirname(rel) === '.' ? '' : path.posix.dirname(rel);
  if (!dirFamilies.has(dir)) dirFamilies.set(dir, new Set());
  dirFamilies.get(dir).add(family);
  entries.push({ abs, rel, name, family, style, dir });
}
const jsonDirs = new Set(jsons.map(j => posix(path.relative(iconsDir, path.dirname(j)))).filter((d, i) => path.basename(jsons[i], '.json') === path.posix.basename(d)).map(d => (d === '.' ? '' : d)));
const parentOf = dir => (path.posix.dirname(dir) === '.' ? '' : path.posix.dirname(dir));
// A folder is a "family folder" when it is named after a family it holds (or already has its <family>.json).
// Family folders are never containers: an icon of another family found inside one belongs beside it.
const isFamilyFolder = dir => !!dir && (jsonDirs.has(dir) || (dirFamilies.get(dir) || new Set()).has(path.posix.basename(dir)));
for (const e of entries) {
  const container = e.dir === '' ? '' : (path.posix.basename(e.dir) === e.family || isFamilyFolder(e.dir) ? parentOf(e.dir) : e.dir);
  if (!families.has(e.family)) families.set(e.family, { name: e.family, files: [] });
  families.get(e.family).files.push({ name: e.name, style: e.style, abs: e.abs, rel: e.rel, container });
}

const styleRank = s => (s === 'normal' ? -1 : cfg.styles.indexOf(s));
const log = [];
const note = m => log.push(m);

// existing family JSON files, keyed by family name (only <x>/<x>.json counts)
const existingJSON = new Map();
for (const j of jsons) {
  const base = path.basename(j, '.json');
  if (path.basename(path.dirname(j)) === base) existingJSON.set(base, j);
}

let moves = 0, written = 0, mergedLegacy = 0;
const plannedFiles = new Set();

for (const f of [...families.values()].sort((a, b) => a.name.localeCompare(b.name))) {
  f.files.sort((a, b) => styleRank(a.style) - styleRank(b.style));
  // container: where the best (normal first) file lives
  const container = f.files[0].container;
  if (new Set(f.files.map(x => x.container)).size > 1) note(`family "${f.name}" was spread over several folders; gathered in ${container || 'src/icons'}`);
  const famDir = path.join(iconsDir, ...(container ? container.split('/') : []), f.name);

  // metadata merge
  const legacy = {};
  for (const x of f.files) {
    const p = path.join(legacyDir, `${x.name}.json`);
    if (fs.existsSync(p)) legacy[x.name] = readJSON(p);
  }
  const current = existingJSON.has(f.name) ? readJSON(existingJSON.get(f.name)) : null;
  let tags = null, categories = null;
  if (current) { tags = uniq(current.tags); categories = uniq(current.categories); }
  if (!current) {
    for (const x of f.files) {
      const m = legacy[x.name];
      if (m && tags === null && Array.isArray(m.tags)) tags = uniq(m.tags);
      if (m && categories === null && Array.isArray(m.categories)) categories = uniq(m.categories);
    }
    if (Object.keys(legacy).length) mergedLegacy += Object.keys(legacy).length;
  }
  if (tags === null) tags = uniq(f.name.toLowerCase().split(/[_-]+/));
  if (categories === null) categories = [];
  const styles = {};
  for (const x of f.files) {
    const raw = fs.readFileSync(x.abs, 'utf8');
    const embedded = raw.match(/data-delluna-id=["']([^"']+)["']/i)?.[1];
    const id = current?.styles?.[x.style]?.id || legacy[x.name]?.id || embedded || fallbackId(x.name, raw);
    styles[x.style] = { id };
  }
  // keep ids of styles in an existing JSON even if their svg moved/was renamed? no: JSON only lists real files
  const jsonTarget = path.join(famDir, `${f.name}.json`);
  const body = familyJSON({ tags, categories, styles });

  for (const x of f.files) {
    const dest = path.join(famDir, `${x.name}.svg`);
    plannedFiles.add(dest);
    if (path.resolve(dest) !== path.resolve(x.abs)) {
      moves++;
      if (!checkOnly) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.renameSync(x.abs, dest); }
    }
  }
  plannedFiles.add(jsonTarget);
  const old = existingJSON.get(f.name);
  const sameFile = old && path.resolve(old) === path.resolve(jsonTarget);
  if (!sameFile || fs.readFileSync(old, 'utf8') !== body) {
    written++;
    if (!checkOnly) {
      fs.mkdirSync(famDir, { recursive: true });
      fs.writeFileSync(jsonTarget, body);
      if (old && !sameFile) fs.rmSync(old);
    }
  }
}

// stale family json (family no longer has any svg)
for (const [name, j] of existingJSON) {
  if (!families.has(name)) { note(`removed stale ${posix(path.relative(root, j))}`); if (!checkOnly) fs.rmSync(j); }
}

// remove emptied folders
function prune(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) prune(path.join(dir, e.name));
  if (dir !== iconsDir && !fs.readdirSync(dir).length) fs.rmdirSync(dir);
}
if (!checkOnly) prune(iconsDir);

// legacy metadata folder
let legacyLeft = 0;
if (fs.existsSync(legacyDir)) {
  const names = fs.readdirSync(legacyDir).filter(x => x.endsWith('.json')).map(x => x.slice(0, -5));
  const orphans = names.filter(n => !seenNames.has(n));
  orphans.forEach(n => note(`dropped metadata without an svg: src/metadata/${n}.json`));
  legacyLeft = names.length;
  if (!checkOnly) fs.rmSync(legacyDir, { recursive: true, force: true });
}

// ------------------------------------------------------------------ pointers
let pointerChange = false;
{
  const before = fs.existsSync(pointersFile) ? fs.readFileSync(pointersFile, 'utf8') : null;
  const parsed = fam.parsePointers(before || '');
  const { map, notes } = fam.normalizePointers(parsed, n => seenNames.has(n));
  notes.forEach(note);
  const ctx = { cfg, hasFile: n => seenNames.has(n), hasFamily: n => families.has(n) };
  for (const [s, t] of map) if (!fam.targetExists(t, ctx)) throw new Error(`pointers.jsonl: "${s}" points to "${t}" which does not exist`);
  const after = fam.serializePointers(map);
  if (before === null || before !== after) {
    pointerChange = true;
    if (!checkOnly) fs.writeFileSync(pointersFile, after);
  }
}

const changed = moves || written || legacyLeft || pointerChange || log.length;
if (!quiet) {
  console.log(`[organise] ${families.size} icon families, ${svgs.length} svgs: moved ${moves}, wrote ${written} family json, merged ${mergedLegacy} legacy metadata files${legacyLeft ? ', removed src/metadata' : ''}${pointerChange ? ', updated pointers.jsonl' : ''}.`);
  log.slice(0, 25).forEach(m => console.log('  - ' + m));
  if (log.length > 25) console.log(`  ... and ${log.length - 25} more`);
}
if (checkOnly && changed) { console.error('[organise] src is not organised. Run: npm run organise'); process.exit(1); }
