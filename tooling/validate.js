const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const fam = require('./lib/families');
const { paint, needsPaint } = require('./lib/paint');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src/icons');
const cfg = fam.loadConfig(root);
const registryDir = path.join(root, 'registry');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.toLowerCase().endsWith('.svg') ? [p] : [];
  }).sort();
}
function clean(s) {
  return String(s).replace(/<!--[\s\S]*?-->/g, '').replace(/\sdata-delluna-id=["'][^"']*["']/gi, '').replace(/\r?\n/g, ' ').replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();
}
function hash(s) { return crypto.createHash('sha256').update(clean(paint(s))).digest('hex'); }
function assert(ok, message) { if (!ok) throw new Error(message); }
function readJSON(file) { return JSON.parse(fs.readFileSync(file, 'utf8')); }

const files = walk(src);
const manifestPath = path.join(registryDir, 'manifest.json');
const indexPath = path.join(registryDir, 'index.json');
const tagsPath = path.join(registryDir, 'tags.json');
assert(fs.existsSync(manifestPath), 'Generated registry is missing: registry/manifest.json. Run npm run build.');
assert(fs.existsSync(indexPath), 'Generated registry is missing: registry/index.json. Run npm run build.');
assert(fs.existsSync(tagsPath), 'Generated registry is missing: registry/tags.json. Run npm run build.');

const manifest = readJSON(manifestPath);
const index = readJSON(indexPath);
const tags = readJSON(tagsPath);
assert(manifest.version === 10, 'Delluna registry version must be 10');
assert(JSON.stringify(manifest.variants) === JSON.stringify(['og','hud','orbit','circuit','plasma']), 'Variant contract mismatch');
assert(JSON.stringify(manifest.motions) === JSON.stringify(['none','pulse','spin','bounce','shake','wiggle','float','draw']), 'Motion contract mismatch');
assert(manifest.shardAlgorithm === 'name-prefix-v2', 'Registry shard algorithm mismatch');
assert(index.iconCount === files.length, 'Registry index count does not match source');

const indexByName = new Map(index.icons.map(x => [x.name, x]));
const seenNames = new Set();
const seenIds = new Set();
for (const file of files) {
  const rel = path.relative(src, file).replaceAll(path.sep, '/');
  const name = path.basename(rel, '.svg');
  assert(!seenNames.has(name), `Duplicate public icon name: ${name}`);
  seenNames.add(name);
  const item = indexByName.get(name);
  assert(item, `Missing generated registry entry: ${name}`);
  assert(!seenIds.has(item.id), `Duplicate Delluna ID: ${item.id}`);
  seenIds.add(item.id);
  assert(item.path === rel, `Registry path mismatch for ${name}`);
  const raw = fs.readFileSync(file, 'utf8');
  assert(/^\s*<svg\b/i.test(raw) && /<\/svg>\s*$/i.test(raw), `Invalid SVG: ${rel}`);
  assert(item.hash === hash(raw), `Registry hash mismatch for ${name}`);

  // Organised layout: <container>/<family>/<name>.svg with a shared <family>.json beside it.
  const parsed = fam.parseName(name, cfg);
  assert(item.family === parsed.family && item.style === parsed.style, `Registry family/style mismatch for ${name}`);
  assert(path.posix.basename(path.posix.dirname(rel)) === parsed.family, `Icon ${rel} is not inside its family folder "${parsed.family}/". Run npm run organise.`);
  const metaPath = path.join(path.dirname(file), `${parsed.family}.json`);
  assert(fs.existsSync(metaPath), `Missing family metadata ${path.posix.dirname(rel)}/${parsed.family}.json. Run npm run organise.`);
  const meta = readJSON(metaPath);
  assert(meta && typeof meta === 'object' && !Array.isArray(meta), `Invalid metadata: ${parsed.family}`);
  if (meta.styles && meta.styles[parsed.style] && meta.styles[parsed.style].id) assert(meta.styles[parsed.style].id === item.id, `Metadata ID mismatch for ${name}`);
  if (meta.tags) assert(JSON.stringify([...new Set(meta.tags.map(String))]) === JSON.stringify(item.tags), `Metadata tags mismatch for ${name}`);

  const distIcon = path.join(root, 'dist/icons', ...rel.split('/'));
  assert(fs.existsSync(distIcon), `Missing dist icon: ${rel}`);
  // Colour gate: a shipped icon must already follow currentColor (no black, no unpainted root), so it renders
  // correctly with or without delluna.css.
  assert(!needsPaint(fs.readFileSync(distIcon, 'utf8')), `Unpainted icon in dist (hard-coded black or no fill): ${rel}. Run npm run build.`);
  const esm = path.join(root, 'dist/esm', `${name}.mjs`);
  assert(fs.existsSync(esm), `Missing ESM entry: ${name}`);
  const esmText = fs.readFileSync(esm, 'utf8');
  assert(esmText.includes(`export default icon;`), `ESM default export missing: ${name}`);
  assert(esmText.includes(item.hash), `ESM hash missing: ${name}`);
}

for (const key of manifest.shards) {
  const file = path.join(registryDir, 'shards', `${key}.json`);
  assert(fs.existsSync(file), `Missing registry shard: ${key}`);
  const shard = readJSON(file);
  for (const [name, item] of Object.entries(shard.icons || {})) {
    assert(indexByName.has(name), `Shard contains unknown icon: ${name}`);
    assert(indexByName.get(name).id === item.id, `Shard/index ID mismatch: ${name}`);
    assert(indexByName.get(name).path === item.path, `Shard/index path mismatch: ${name}`);
    assert(indexByName.get(name).hash === item.hash, `Shard/index hash mismatch: ${name}`);
  }
}

for (const [tag, names] of Object.entries(tags.tags || {})) {
  assert(Array.isArray(names), `Tag index entry is not an array: ${tag}`);
  for (const name of names) assert(indexByName.has(name), `Tag ${tag} references unknown icon ${name}`);
}

assert(!fs.existsSync(path.join(root, 'src/metadata')), 'src/metadata must not exist: metadata lives in <family>/<family>.json. Run npm run organise.');
const familiesFile = path.join(registryDir, 'families.json');
assert(fs.existsSync(familiesFile), 'Generated registry is missing: registry/families.json');
const familiesData = readJSON(familiesFile).families;
for (const [family, entry] of Object.entries(familiesData)) {
  for (const [style, fileName] of Object.entries(entry.styles)) {
    assert(indexByName.has(fileName), `Family ${family} lists unknown icon ${fileName}`);
    assert(fileName === fam.fileName(family, style), `Family ${family} lists ${fileName} for style ${style}`);
  }
}
assert(JSON.stringify(manifest.styleSuffixes) === JSON.stringify(cfg.styles), 'Manifest style suffixes do not match general_suffix.txt');

// pointers: one target per source, real icons are never sources, every target exists.
const pointersPath = path.join(root, 'pointers.jsonl');
const pointerMap = fam.parsePointers(fs.existsSync(pointersPath) ? fs.readFileSync(pointersPath, 'utf8') : '');
const ctx = { cfg, hasFile: n => indexByName.has(n), hasFamily: n => Object.prototype.hasOwnProperty.call(familiesData, n), pointers: pointerMap };
for (const [source, target] of pointerMap) {
  assert(!indexByName.has(source), `pointers.jsonl: "${source}" is a real icon and cannot also be a pointer source`);
  assert(fam.targetExists(target, ctx), `pointers.jsonl: "${source}" points to missing icon "${target}"`);
  assert(fam.resolveName(source, ctx), `pointers.jsonl: "${source}" does not resolve to an icon`);
  assert(!pointerMap.has(target), `pointers.jsonl: "${source}" points to "${target}" which is itself a pointer (chains must be collapsed)`);
}
assert(manifest.pointerCount === pointerMap.size, 'Manifest pointer count does not match pointers.jsonl');

assert(!fs.existsSync(path.join(root, 'registry.json')), 'Legacy root registry.json must not exist');
assert(!fs.existsSync(path.join(registryDir, 'icons.json')), 'Legacy registry/icons.json must not exist');
assert(!fs.existsSync(path.join(root, 'dist/registry.json')), 'Legacy dist/registry.json must not exist');
assert(!fs.existsSync(path.join(root, 'dist/styles')), 'Generated style distributions must not exist');

const fullPath = path.join(root, 'dist/delluna-full.js');
assert(fs.existsSync(fullPath), 'Missing dist/delluna-full.js');
const full = fs.readFileSync(fullPath, 'utf8');
const marker = 'var ICONS_RAW = ';
const start = full.indexOf(marker);
const end = full.indexOf(';\n  var ALIASES = {};', start);
assert(start >= 0 && end >= 0, 'Full bundle marker is malformed (ICONS_RAW / ALIASES)');
assert(/var POINTERS = \{/.test(full) && /var STYLE_SUFFIXES = \[/.test(full), 'Full bundle is missing POINTERS / STYLE_SUFFIXES');
const embedded = JSON.parse(full.slice(start + marker.length, end));
assert(Object.keys(embedded).length === files.length, `Full bundle count ${Object.keys(embedded).length} != source count ${files.length}`);

// Shipped runtimes must not carry the never-revalidating cache policy.
const distRuntime = path.join(root, 'dist/delluna.js');
assert(fs.existsSync(distRuntime), 'Missing dist/delluna.js');
const distRuntimeText = fs.readFileSync(distRuntime, 'utf8');
assert(!distRuntimeText.includes('force-cache'), 'dist/delluna.js must not contain force-cache');
assert(/cache\s*:\s*['"]default['"]/.test(distRuntimeText), 'dist/delluna.js must declare cache default');
assert(!full.includes('force-cache'), 'dist/delluna-full.js must not contain force-cache');

// Shipped runtimes must carry the parseSvg viewBox-origin fix so Material
// Symbols (viewBox="0 -960 960 960") are not pushed off-screen.
assert(/Number\.isFinite\(parts\[0\]\)|isFinite\(parts\[0\]\)/.test(distRuntimeText),
  'dist/delluna.js is missing the parseSvg viewBox-origin fix');
assert(distRuntimeText.includes('translate('),
  'dist/delluna.js is missing the translate wrapper');
assert(/isFinite\(parts\[0\]\)/.test(full),
  'dist/delluna-full.js is missing the parseSvg viewBox-origin fix');

console.log(`Delluna validation passed: ${files.length} SVGs, ${seenIds.size} unique IDs, generated registry/dist are internally consistent, runtimes normalized (cache policy + parseSvg viewBox origin).`);