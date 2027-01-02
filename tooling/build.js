const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const fam = require('./lib/families');
const { paint } = require('./lib/paint');

const root = path.resolve(__dirname, '..');
const srcIcons = path.join(root, 'src/icons');
const pointersFile = path.join(root, 'pointers.jsonl');
const cfg = fam.loadConfig(root);
const dist = path.join(root, 'dist');
const registryDir = path.join(root, 'registry');

const VARIANTS = ['og', 'hud', 'orbit', 'circuit', 'plasma'];
const MOTIONS = ['none', 'pulse', 'spin', 'bounce', 'shake', 'wiggle', 'float', 'draw'];
const VERSION = 10;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .flatMap(entry => {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(file);
      return entry.name.toLowerCase().endsWith('.svg') ? [file] : [];
    })
    .sort((a, b) => a.localeCompare(b));
}

function clean(svg) {
  return String(svg)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\sdata-delluna-id=["'][^"']*["']/gi, '')
    .replace(/\r?\n/g, ' ')
    .replace(/>\s+</g, '><')
    .replace(/\s+/g, ' ')
    .trim();
}

function hash(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function isSafeSVG(value) {
  let text = String(value || '')
    .replace(/^\s*(?:<\?xml[^>]*\?>\s*)+/i, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  if (!/^\s*<svg\b/i.test(text) || !/<\/svg>\s*$/i.test(text)) return false;
  if (/<\s*(script|foreignObject|iframe|object|embed|audio|video|image|symbol)\b/i.test(text)) return false;
  if (/\son[a-z0-9:_-]*\s*=|javascript\s*:/i.test(text)) return false;

  const allowedTags = new Set([
    'svg','g','path','circle','rect','ellipse','line','polyline','polygon','text','tspan','title','desc',
    'metadata','defs','clippath','mask','lineargradient','radialgradient','stop','pattern','filter',
    'fegaussianblur','feoffset','fecolormatrix','use','style'
  ]);
  const allowedAttrs = new Set([
    'viewbox','data-delluna-id','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','cx','cy','r',
    'x','y','x1','y1','x2','y2','width','height','rx','ry','d','points','font-size','font-family','font-weight',
    'fill-rule','clip-rule','opacity','fill-opacity','stroke-opacity','stroke-miterlimit','transform','transform-origin',
    'vector-effect','xmlns','xmlns:xlink','aria-hidden','role','id','class','href','xlink:href','offset','stop-color',
    'stop-opacity','gradientunits','gradienttransform','patternunits','patterncontentunits','preserveaspectratio',
    'enable-background','filterunits','primitiveunits','result','in','in2','stddeviation','type','values','style',
    'display','visibility','color-interpolation-filters',
    // text and cut-out icons made by the Studio makers: <text text-anchor>, <mask maskUnits> + mask="url(#id)", outlined text
    'text-anchor','paint-order','mask','maskunits'
  ]);

  const tagPattern = /<\/?([a-zA-Z][\w:-]*)(?:\s+[^<>]*?)?\/?\s*>/g;
  const stack = [];
  let match;
  let count = 0;
  while ((match = tagPattern.exec(text))) {
    const tag = match[1].toLowerCase();
    const raw = match[0];
    if (!allowedTags.has(tag)) return false;
    if (raw.startsWith('</')) {
      if (stack.pop() !== tag) return false;
      continue;
    }
    count++;
    const attrs = raw.replace(/^<\s*[a-zA-Z][\w:-]*/, '').replace(/\/?\s*>$/, '');
    const attrPattern = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
    let a;
    let last = 0;
    while ((a = attrPattern.exec(attrs))) {
      if (attrs.slice(last, a.index).trim()) return false;
      last = attrPattern.lastIndex;
      const name = a[1].toLowerCase();
      const value = String(a[2] ?? a[3] ?? a[4] ?? '').trim();
      if (!allowedAttrs.has(name)) return false;
      if (!['xmlns', 'xmlns:xlink'].includes(name) && /^(?:javascript:|data:|https?:|\/\/)/i.test(value)) return false;
      if ((name === 'href' || name === 'xlink:href') && !/^#[\w:.-]+$/.test(value)) return false;
      if (name === 'style' && /(?:@import|javascript:|expression\s*\(|url\s*\(\s*(?:https?:|data:|\/\/))/i.test(value)) return false;
      if (/url\s*\(/i.test(value) && !/^url\(\s*#[-\w:.]+\s*\)$/i.test(value)) return false;
    }
    if (attrs.slice(last).trim()) return false;
    if (!raw.endsWith('/>') && !['path','circle','rect','ellipse','line','polyline','polygon','stop','use','fegaussianblur','feoffset','fecolormatrix'].includes(tag)) stack.push(tag);
  }
  return count > 0 && stack.length === 0;
}

function validSourcePath(rel) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*\.svg$/u.test(rel) &&
    !rel.split('/').some(x => x === '.' || x === '..' || x.endsWith('.'));
}

function validIconName(name) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/u.test(name);
}

function fallbackId(name, cleanSvg) {
  return 'dl_' + hash(`${name}\0${cleanSvg}`).slice(0, 20);
}

function fallbackTags(name) {
  return [...new Set(name.toLowerCase().split(/[_-]+/).filter(Boolean))];
}

// Metadata lives next to the artwork: <family folder>/<family>.json, shared by every style.
//   { "tags": [...], "categories": [...], "styles": { "normal": {"id": "dl_..."}, "bold": {...} } }
const familyMetaCache = new Map();
function loadFamilyFile(file) {
  if (!fs.existsSync(file)) return null;
  const label = path.relative(root, file).replaceAll(path.sep, '/');
  let value;
  try {
    value = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`Invalid metadata JSON ${label}: ${error.message}`);
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`Metadata ${label} must be a JSON object`);
  const allowed = new Set(['tags', 'categories', 'styles']);
  for (const key of Object.keys(value)) if (!allowed.has(key)) throw new Error(`Unsupported metadata field "${key}" in ${label}`);
  for (const key of ['tags', 'categories']) {
    if (value[key] !== undefined && (!Array.isArray(value[key]) || value[key].some(x => typeof x !== 'string' || !x.trim()))) {
      throw new Error(`Metadata ${key} in ${label} must be an array of non-empty strings`);
    }
  }
  const styles = {};
  if (value.styles !== undefined) {
    if (!value.styles || typeof value.styles !== 'object' || Array.isArray(value.styles)) throw new Error(`Metadata styles in ${label} must be an object`);
    for (const [style, entry] of Object.entries(value.styles)) {
      if (style !== 'normal' && !cfg.styles.includes(style)) throw new Error(`Unknown style "${style}" in ${label}. Styles are listed in general_suffix.txt`);
      if (!entry || typeof entry !== 'object' || (entry.id !== undefined && !/^dl_[a-f0-9]{20}$/i.test(String(entry.id)))) throw new Error(`Invalid Delluna ID for style "${style}" in ${label}`);
      styles[style] = { id: entry.id ? String(entry.id) : null };
    }
  }
  return {
    tags: [...new Set((value.tags || []).map(x => x.trim()).filter(Boolean))],
    categories: [...new Set((value.categories || []).map(x => x.trim()).filter(Boolean))],
    styles
  };
}

function readMetadata(file, name, family, style) {
  const metaFile = path.join(path.dirname(file), `${family}.json`);
  if (!familyMetaCache.has(metaFile)) familyMetaCache.set(metaFile, loadFamilyFile(metaFile));
  const meta = familyMetaCache.get(metaFile);
  if (!meta) return { exists: false, id: null, tags: fallbackTags(name), categories: [] };
  return { exists: true, id: meta.styles[style]?.id || null, tags: meta.tags, categories: meta.categories };
}

function shardKey(name) {
  const first = String(name || '').toLowerCase()[0];
  return /^[0-9a-z_-]$/.test(first || '') ? first : '_';
}

function writeJSON(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value) + '\n');
}

function sourceForFullBundle(raw) {
  return paint(String(raw).replace(/<!--[\s\S]*?-->/g, '').replace(/\sdata-delluna-id=["'][^"']*["']/gi, '').trim());
}

function generateFullRuntime(files, pointers) {
  const templatePath = path.join(root, 'runtime/delluna-full.js');
  const template = fs.readFileSync(templatePath, 'utf8');
  const empty = 'var ICONS_RAW = {};';
  const at = template.indexOf(empty);
  if (at < 0 || !template.includes('var POINTERS = {};') || !/var STYLE_SUFFIXES = \[[^\]]*\];/.test(template)) {
    throw new Error('runtime/delluna-full.js is missing the ICONS_RAW / POINTERS / STYLE_SUFFIXES template markers');
  }

  const embedded = {};
  for (const file of files) {
    const rel = path.relative(srcIcons, file).replaceAll(path.sep, '/');
    const name = path.basename(rel, '.svg');
    embedded[name] = sourceForFullBundle(fs.readFileSync(file, 'utf8'));
  }
  return template
    .replace(empty, () => 'var ICONS_RAW = ' + JSON.stringify(embedded) + ';')
    .replace('var POINTERS = {};', () => 'var POINTERS = ' + JSON.stringify(Object.fromEntries(pointers)) + ';');
}

/*
 * Build-time guard for the shipped runtime.
 *
 * Source runtime files are expected to already contain both fixes:
 *   1. shard fetch uses cache:'default' (not 'force-cache')
 *   2. parseSvg captures viewBox minX/minY and wraps content in a translate
 *      so Material Symbols (viewBox="0 -960 960 960") land in-frame.
 *
 * This function normalizes (1) if it ever regresses, and hard-fails on (2)
 * if it's missing — rather than trying to inject code through regex, which
 * is fragile. A regression surfaces as a failing build, not as broken icons.
 */
function transformRuntime(source, label) {
  let out = String(source);
  const log = [];

  // (0) Style suffixes come from general_suffix.txt, the single source of truth.
  const suffixPattern = /(const|var) STYLE_SUFFIXES = \[[^\]]*\];/;
  if (!suffixPattern.test(out)) throw new Error(`[${label}] runtime is missing the STYLE_SUFFIXES declaration`);
  out = out.replace(suffixPattern, (_m, kind) => `${kind} STYLE_SUFFIXES = ${JSON.stringify(cfg.styles)};`);
  log.push(`style suffixes: ${cfg.styles.join(',')}`);

  // (1) Cache policy: force-cache never revalidates; default defers to HTTP.
  const cachePattern = /cache\s*:\s*['"]force-cache['"]/g;
  const cacheMatches = out.match(cachePattern);
  if (cacheMatches) {
    out = out.replace(cachePattern, "cache:'default'");
    log.push(`cache: applied (${cacheMatches.length})`);
  } else {
    log.push('cache: clean');
  }

  // (2) parseSvg viewBox origin — verify only, do not inject.
  const originRegex = /Number\.isFinite\(parts\[0\]\)|isFinite\(parts\[0\]\)/;
  if (!originRegex.test(out)) {
    throw new Error(
      `[${label}] runtime is missing the parseSvg viewBox-origin fix. ` +
      `Material Symbols (viewBox="0 -960 960 960") would render off-screen. ` +
      `Add the fix to the runtime source directly.`
    );
  }
  log.push('parseSvg: origin fix present');

  // (3) Colour: the runtime must repaint black / unpainted icons itself, so it works without delluna.css.
  if (!out.includes('delluna-paint:v1')) {
    throw new Error(
      `[${label}] runtime is missing the delluna-paint:v1 colour fix (hard-coded black would ignore CSS color). ` +
      `Add paintCurrentColor() to the runtime source directly.`
    );
  }
  log.push('colour: paint present');

  console.log(`[build] runtime transform (${label}): ${log.join('; ')}`);
  return out;
}

const files = walk(srcIcons);
const seenNames = new Map();
const seenIds = new Set();
const icons = {};
const tagIndex = new Map();
const categoryIndex = new Map();
const folders = new Set();
const familyMap = new Map();
const duplicates = [];
const warnings = [];

for (const file of files) {
  const rel = path.relative(srcIcons, file).replaceAll(path.sep, '/');
  const name = path.basename(rel, '.svg');
  if (!validSourcePath(rel)) throw new Error(`Invalid icon path: ${rel}`);
  if (!validIconName(name)) throw new Error(`Invalid public icon name: ${name}`);
  if (seenNames.has(name)) throw new Error(`Duplicate icon name "${name}" in ${seenNames.get(name)} and ${rel}. Public icon names are filename-only.`);
  seenNames.set(name, rel);

  if (rel.includes('/')) {
    const parts = rel.split('/');
    for (let i = 1; i < parts.length; i++) folders.add(parts.slice(0, i).join('/'));
  }

  const source = fs.readFileSync(file, 'utf8');
  if (!isSafeSVG(source)) throw new Error(`Invalid or unsafe SVG: ${rel}`);
  // Every shipped icon follows the text colour; src/ stays exactly as it came from upstream.
  const raw = paint(source);
  if (!isSafeSVG(raw)) throw new Error(`Painting made the SVG unsafe: ${rel}`);
  const normalized = clean(raw);
  const h = hash(normalized);
  const parsedName = fam.parseName(name, cfg);
  const metadata = readMetadata(file, name, parsedName.family, parsedName.style);
  const embedded = raw.match(/data-delluna-id=["']([^"']+)["']/i)?.[1] || null;
  const id = metadata.id || embedded || fallbackId(name, normalized);

  if (seenIds.has(id)) throw new Error(`Duplicate Delluna ID ${id} in ${rel}`);
  seenIds.add(id);
  if (!metadata.exists && !embedded) warnings.push(`Missing metadata for ${name} (expected ${path.posix.dirname(rel)}/${parsedName.family}.json); using deterministic bootstrap ID. Run npm run organise to create it.`);
  if (metadata.exists && metadata.id && embedded && metadata.id !== embedded) throw new Error(`Metadata/source ID mismatch for ${name}`);

  const tags = metadata.tags;
  for (const tag of tags) {
    const key = tag.toLowerCase();
    if (!tagIndex.has(key)) tagIndex.set(key, []);
    tagIndex.get(key).push(name);
  }

  const categories = metadata.categories;
  for (const cat of categories) {
    const key = cat.toLowerCase();
    if (!categoryIndex.has(key)) categoryIndex.set(key, []);
    categoryIndex.get(key).push(name);
  }

  icons[name] = {
    id,
    path: rel,
    hash: h,
    tags,
    categories,
    family: parsedName.family,
    style: parsedName.style
  };

  if (!familyMap.has(parsedName.family)) familyMap.set(parsedName.family, { folder: path.posix.dirname(rel) === '.' ? '' : path.posix.dirname(rel), styles: {}, ids: {} });
  familyMap.get(parsedName.family).styles[parsedName.style] = name;
  familyMap.get(parsedName.family).ids[parsedName.style] = id;
}

const index = {
  version: VERSION,
  schemaVersion: 1,
  iconCount: files.length,
  icons: Object.keys(icons).sort().map(name => ({ name, id: icons[name].id, family: icons[name].family, style: icons[name].style, tags: icons[name].tags, categories: icons[name].categories, path: icons[name].path, hash: icons[name].hash }))
};

const shards = new Map();
for (const [name, item] of Object.entries(icons)) {
  const key = shardKey(name);
  if (!shards.has(key)) shards.set(key, {});
  shards.get(key)[name] = { id: item.id, path: item.path, hash: item.hash };
}

// Pointers (pointers.jsonl): many-to-one, one target per source. See tooling/lib/families.js.
const realNames = new Set(Object.keys(icons));
let pointers = fam.parsePointers(fs.existsSync(pointersFile) ? fs.readFileSync(pointersFile, 'utf8') : '');
{
  const normalized = fam.normalizePointers(pointers, n => realNames.has(n));
  normalized.notes.forEach(n => warnings.push(n));
  pointers = normalized.map;
}
const pointerCtx = { cfg, hasFile: n => realNames.has(n), hasFamily: n => familyMap.has(n), pointers };
for (const [source, target] of pointers) {
  if (!fam.targetExists(target, pointerCtx)) throw new Error(`pointers.jsonl: "${source}" points to "${target}", which does not exist. Point it to an existing icon.`);
  if (!validIconName(source)) throw new Error(`pointers.jsonl: invalid pointer source name "${source}"`);
}
const aliasShards = new Map();
for (const [source, target] of pointers) {
  const key = shardKey(source);
  if (!shards.has(key)) shards.set(key, {});
  if (!aliasShards.has(key)) aliasShards.set(key, {});
  aliasShards.get(key)[source] = target;
}

const familiesObject = {};
for (const name of [...familyMap.keys()].sort()) {
  const f = familyMap.get(name);
  familiesObject[name] = { folder: f.folder, styles: f.styles, ids: f.ids };
}

const tagIndexObject = {};
for (const [tag, names] of [...tagIndex.entries()].sort((a, b) => a[0].localeCompare(b[0]))) tagIndexObject[tag] = [...new Set(names)].sort();

const categoryIndexObject = {};
for (const [cat, names] of [...categoryIndex.entries()].sort((a, b) => a[0].localeCompare(b[0]))) categoryIndexObject[cat] = [...new Set(names)].sort();

const manifest = {
  version: VERSION,
  schemaVersion: 1,
  library: 'Delluna',
  variants: VARIANTS,
  motions: MOTIONS,
  iconCount: files.length,
  folderCount: folders.size,
  shardAlgorithm: 'name-prefix-v2',
  styleSuffixes: cfg.styles,
  styleFallback: Object.fromEntries(['normal', ...cfg.styles].map(s => [s, fam.styleOrder(s, cfg)])),
  familyCount: familyMap.size,
  pointerCount: pointers.size,
  shards: [...shards.keys()].sort(),
  files: {
    index: 'registry/index.json',
    tags: 'registry/tags.json',
    categories: 'registry/categories.json',
    families: 'registry/families.json',
    pointers: 'registry/pointers.json',
    shards: 'registry/shards/{first-normalized-char}.json'
  }
};

fs.rmSync(dist, { recursive: true, force: true });
fs.rmSync(registryDir, { recursive: true, force: true });
fs.rmSync(path.join(root, 'registry.json'), { force: true });
fs.mkdirSync(path.join(dist, 'icons'), { recursive: true });
fs.mkdirSync(path.join(dist, 'esm'), { recursive: true });
fs.mkdirSync(path.join(registryDir, 'shards'), { recursive: true });

for (const [key, shardIcons] of shards) {
  writeJSON(path.join(registryDir, 'shards', `${key}.json`), {
    version: VERSION,
    schemaVersion: 1,
    icons: shardIcons,
    ...(aliasShards.has(key) ? { aliases: aliasShards.get(key) } : {})
  });
}
writeJSON(path.join(registryDir, 'index.json'), index);
writeJSON(path.join(registryDir, 'families.json'), { version: VERSION, schemaVersion: 1, styleSuffixes: cfg.styles, families: familiesObject });
writeJSON(path.join(registryDir, 'pointers.json'), { version: VERSION, schemaVersion: 1, pointers: Object.fromEntries([...pointers].sort((a, b) => a[0].localeCompare(b[0]))) });
writeJSON(path.join(registryDir, 'tags.json'), {
  version: VERSION,
  schemaVersion: 1,
  tags: tagIndexObject
});
writeJSON(path.join(registryDir, 'categories.json'), {
  version: VERSION,
  schemaVersion: 1,
  categories: categoryIndexObject
});
writeJSON(path.join(registryDir, 'manifest.json'), {
  ...manifest
});

for (const file of files) {
  const rel = path.relative(srcIcons, file).replaceAll(path.sep, '/');
  const name = path.basename(rel, '.svg');
  const item = icons[name];
  const raw = paint(fs.readFileSync(file, 'utf8'));

  const out = path.join(dist, 'icons', rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const withId = /data-delluna-id=/i.test(raw) ? raw : raw.replace(/<svg(\s|>)/i, `<svg data-delluna-id="${item.id}"$1`);
  fs.writeFileSync(out, withId);

  // Public ESM entry points are flat because the filename is the public icon name.
  const esmPath = path.join(dist, 'esm', `${name}.mjs`);
  const relativeSvgUrl = `../icons/${rel.split('/').map(encodeURIComponent).join('/')}`;
  fs.writeFileSync(esmPath,
    `export const name=${JSON.stringify(name)};\n` +
    `export const id=${JSON.stringify(item.id)};\n` +
    `export const url=new URL(${JSON.stringify(relativeSvgUrl + `?v=${item.hash}`)},import.meta.url).href;\n` +
    `export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(\`Delluna icon fetch failed: HTTP \${r.status}\`);return r.text()})}\n` +
    `const icon={name,id,url,svg};\n` +
    `export default icon;\n`
  );
}

// Pointer stubs: import x from '@vkdatta/delluna/icons/gear' keeps working after gear was
// deleted, because the stub re-exports whatever gear now points to.
let stubCount = 0;
for (const source of pointers.keys()) {
  const sp = fam.parseName(source, cfg);
  const candidates = sp.style === 'normal' && !cfg.exceptions.has(source) ? [source, ...cfg.styles.map(x => `${source}-${x}`)] : [source];
  for (const candidate of candidates) {
    if (realNames.has(candidate) || !validIconName(candidate)) continue;
    const real = fam.resolveName(candidate, pointerCtx);
    if (!real || real === candidate) continue;
    fs.writeFileSync(path.join(dist, 'esm', `${candidate}.mjs`),
      `export * from ${JSON.stringify('./' + real + '.mjs')};\n` +
      `export { default } from ${JSON.stringify('./' + real + '.mjs')};\n`
    );
    stubCount++;
  }
}

fs.writeFileSync(path.join(dist, 'index.json'), JSON.stringify({ version: VERSION, iconCount: files.length, variants: VARIANTS, motions: MOTIONS }, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'duplicates.json'), JSON.stringify({ duplicates }, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'motion.json'), JSON.stringify({ version: 1, motions: MOTIONS }, null, 2) + '\n');

// Runtime outputs go through transformRuntime so any regression in the source
// is corrected at build time. On the current source this is a no-op.
fs.writeFileSync(
  path.join(dist, 'delluna.js'),
  transformRuntime(fs.readFileSync(path.join(root, 'runtime/delluna.js'), 'utf8'), 'delluna.js')
);
fs.writeFileSync(
  path.join(dist, 'delluna-full.js'),
  transformRuntime(generateFullRuntime(files, pointers), 'delluna-full.js')
);

fs.copyFileSync(path.join(root, 'runtime/delluna.css'), path.join(dist, 'delluna.css'));
fs.writeFileSync(path.join(dist, '_headers'), `/*\n  Access-Control-Allow-Origin: *\n  Access-Control-Allow-Methods: GET, HEAD, OPTIONS\n  Access-Control-Allow-Headers: *\n  Cache-Control: public, max-age=31536000, immutable\n\n/registry/*\n  Cache-Control: public, max-age=300, must-revalidate\n`);

if (warnings.length) {
  console.warn(`Delluna build warnings: ${warnings.length}. Run npm run organise to fix the metadata layout.`);
  if (warnings.length <= 20) warnings.forEach(w => console.warn(`  - ${w}`));
}
if (process.argv.includes('--check')) {
  console.log(`Validated ${files.length} source SVGs without modifying source files.`);
  process.exit(0);
}
console.log(`Delluna V10: ${files.length} source icons in ${familyMap.size} families, ${pointers.size} pointers (${stubCount} ESM stubs), ${seenIds.size} unique IDs, ${Object.keys(tagIndexObject).length} tags, ${Object.keys(categoryIndexObject).length} categories.`);