const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const { spawnSync } = require('child_process');
const fam = require('./lib/families');

const root = path.resolve(__dirname, '..');
function assert(ok, message) { if (!ok) throw new Error(message); }
const run = (temp, file, args = []) => spawnSync(process.execPath, [path.join(temp, 'tooling', file), ...args], { encoding: 'utf8', env: { ...process.env, DELLUNA_ROOT: temp } });
const out = r => `${r.stdout}\n${r.stderr}`;
const svg = d => `<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" d="${d}"/></svg>\n`;
const write = (temp, rel, text) => { fs.mkdirSync(path.dirname(path.join(temp, rel)), { recursive: true }); fs.writeFileSync(path.join(temp, rel), text); };
const exists = (temp, rel) => fs.existsSync(path.join(temp, rel));
const json = (temp, rel) => JSON.parse(fs.readFileSync(path.join(temp, rel), 'utf8'));

function newTree() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'delluna-v10-test-'));
  fs.mkdirSync(path.join(temp, 'tooling/lib'), { recursive: true });
  fs.mkdirSync(path.join(temp, 'runtime'), { recursive: true });
  for (const f of ['build.js', 'validate.js', 'organise.js', 'lib/families.js', 'lib/paint.js']) fs.copyFileSync(path.join(root, 'tooling', f), path.join(temp, 'tooling', f));
  for (const f of ['delluna.js', 'delluna-full.js', 'delluna.css']) fs.copyFileSync(path.join(root, 'runtime', f), path.join(temp, 'runtime', f));
  fs.copyFileSync(path.join(root, 'general_suffix.txt'), path.join(temp, 'general_suffix.txt'));
  return temp;
}

// Minimal browser stubs so the shipped runtimes can be executed in a vm.
function sandbox(extra = {}) {
  const win = {};
  const noop = () => {};
  const doc = { currentScript: null, readyState: 'loading', head: { appendChild: noop }, documentElement: { appendChild: noop }, body: null, createElement: () => ({ style: {}, setAttribute: noop }), getElementById: () => null, querySelectorAll: () => [], addEventListener: noop };
  const ctx = { window: win, document: doc, customElements: { get: () => undefined, define: noop }, MutationObserver: class { observe() {} }, HTMLElement: class {}, CustomEvent: class {}, console, URL, Promise, Map, Set, JSON, Object, Array, String, Number, Math, ...extra };
  ctx.globalThis = ctx;
  return vm.createContext(ctx);
}

async function main() {
const temp = newTree();
try {
  // ------------------------------------------------------------------ organise
  write(temp, 'src/icons/umbrella.svg', svg('M3 12a9 9 0 0118 0H3z'));
  write(temp, 'src/icons/alien-bold.svg', svg('M1 1h2'));
  write(temp, 'src/icons/alien.svg', svg('M2 2h2'));
  write(temp, 'src/icons/alien-fill.svg', svg('M3 3h2'));
  write(temp, 'src/icons/mist-fill.svg', svg('M4 4h2'));
  write(temp, 'src/icons/checkbox.svg', svg('M5 5h2'));
  write(temp, 'src/icons/checkbox-done.svg', svg('M6 6h2'));
  write(temp, 'src/icons/traffic-light.svg', svg('M7 7h2'));
  write(temp, 'src/icons/animals/cat.svg', svg('M8 8h2'));
  write(temp, 'src/icons/animals/cat-thin.svg', svg('M9 9h2'));
  write(temp, 'src/metadata/umbrella.json', JSON.stringify({ id: 'dl_11111111111111111111', tags: ['weather', 'rain', 'protection'] }));
  write(temp, 'src/metadata/alien.json', JSON.stringify({ tags: ['alien', 'ufo'], categories: ['Symbols'] }));
  write(temp, 'src/metadata/alien-bold.json', JSON.stringify({ tags: ['alien bold', 'heavy'], categories: ['Other'] }));
  write(temp, 'src/metadata/mist-fill.json', JSON.stringify({ tags: ['mist'] }));
  write(temp, 'pointers.jsonl', JSON.stringify({ target: 'elephant', sources: ['dog', 'cat'] }) + '\n');
  // elephant does not exist yet: organise must refuse a dangling pointer target
  let r = run(temp, 'organise.js');
  assert(r.status !== 0 && /does not exist/.test(out(r)), 'Dangling pointer target was accepted');
  write(temp, 'src/icons/animals/elephant.svg', svg('M10 10h2'));

  r = run(temp, 'organise.js');
  assert(r.status === 0, `Organise failed:\n${out(r)}`);
  for (const f of ['umbrella/umbrella.svg', 'alien/alien.svg', 'alien/alien-bold.svg', 'alien/alien-fill.svg', 'mist/mist-fill.svg',
    'checkbox/checkbox.svg', 'checkbox-done/checkbox-done.svg', 'traffic/traffic-light.svg', 'animals/cat/cat.svg', 'animals/cat/cat-thin.svg', 'animals/elephant/elephant.svg']) {
    assert(exists(temp, 'src/icons/' + f), `Organise did not create src/icons/${f}`);
  }
  assert(!exists(temp, 'src/icons/checkbox/checkbox-done.svg'), 'checkbox-done must not be grouped into checkbox/');
  assert(!exists(temp, 'src/metadata'), 'src/metadata was not removed');
  const alien = json(temp, 'src/icons/alien/alien.json');
  assert(alien.tags.includes('ufo') && !alien.tags.includes('heavy'), 'Normal style metadata must win');
  assert(alien.categories[0] === 'Symbols', 'Normal style categories must win');
  assert(Object.keys(alien.styles).sort().join() === 'bold,fill,normal', 'Family json must list exactly the existing styles');
  assert(/^dl_[a-f0-9]{20}$/.test(alien.styles.normal.id), 'Family json must freeze style IDs');
  assert(json(temp, 'src/icons/umbrella/umbrella.json').styles.normal.id === 'dl_11111111111111111111', 'Legacy metadata ID was not preserved');
  assert(json(temp, 'src/icons/mist/mist.json').tags[0] === 'mist', 'Fill-only family metadata was lost');
  const snapshot = fs.readFileSync(path.join(temp, 'pointers.jsonl'), 'utf8');
  assert(!snapshot.includes('"cat"') || snapshot.includes('dog'), 'Pointer normalisation failed');
  // cat is a real icon now, so it must be dropped from the pointer sources
  assert(!JSON.parse(snapshot.trim()).sources.includes('cat'), 'A real icon must not stay a pointer source');
  r = run(temp, 'organise.js', ['--check']);
  assert(r.status === 0, `Organise is not idempotent:\n${out(r)}`);

  // exceptions: with traffic-light listed, it stays an icon of its own
  fs.appendFileSync(path.join(temp, 'general_suffix.txt'), 'traffic-light\n');
  r = run(temp, 'organise.js');
  assert(r.status === 0 && exists(temp, 'src/icons/traffic-light/traffic-light.svg'), `Exception list was ignored:\n${out(r)}`);
  assert(!exists(temp, 'src/icons/traffic'), 'Empty family folder was not removed');

  // ------------------------------------------------------------------ build
  r = run(temp, 'build.js');
  assert(r.status === 0, `Build failed:\n${out(r)}`);
  const manifest = json(temp, 'registry/manifest.json');
  const index = json(temp, 'registry/index.json');
  const tags = json(temp, 'registry/tags.json');
  const families = json(temp, 'registry/families.json').families;
  assert(manifest.version === 10, 'Version 10 registry was not generated');
  assert(manifest.styleSuffixes.join() === 'bold,duotone,fill,light,thin', 'Manifest is missing style suffixes');
  assert(index.iconCount === 11, `Registry index count is wrong: ${index.iconCount}`);
  assert(index.icons.some(x => x.name === 'umbrella' && x.id === 'dl_11111111111111111111' && x.family === 'umbrella' && x.style === 'normal'), 'Metadata ID/family was not preserved');
  assert(index.icons.some(x => x.name === 'alien-bold' && x.family === 'alien' && x.style === 'bold' && x.path === 'alien/alien-bold.svg'), 'Style entry is wrong');
  assert(tags.tags.weather.includes('umbrella'), 'Tag index was not generated');
  assert(families.alien.styles.fill === 'alien-fill' && !families.alien.styles.thin, 'families.json is wrong');
  assert(families['checkbox-done'] && !families.checkbox.styles.done, 'checkbox-done must be its own family');
  assert(fs.existsSync(path.join(temp, 'dist/esm/umbrella.mjs')), 'Flat public ESM entry was not generated');
  assert(fs.existsSync(path.join(temp, 'dist/esm/cat-thin.mjs')), 'Nested-source icon did not receive flat ESM entry');
  assert(fs.existsSync(path.join(temp, 'dist/icons/animals/cat/cat.svg')), 'Nested dist icon path is wrong');
  assert(!fs.existsSync(path.join(temp, 'dist/styles')), 'Style distributions were generated');

  const builtRuntime = fs.readFileSync(path.join(temp, 'dist/delluna.js'), 'utf8');
  assert(!builtRuntime.includes('force-cache'), 'Built dist/delluna.js still contains force-cache');
  assert(/cache\s*:\s*['"]default['"]/.test(builtRuntime), 'Built dist/delluna.js is missing cache default');
  assert(/Number\.isFinite\(parts\[0\]\)|isFinite\(parts\[0\]\)/.test(builtRuntime), 'Built dist/delluna.js is missing the parseSvg viewBox-origin fix');
  assert(builtRuntime.includes('translate('), 'Built dist/delluna.js is missing the translate wrapper');
  assert(builtRuntime.includes('const STYLE_SUFFIXES = ["bold","duotone","fill","light","thin"];'), 'Runtime style suffixes were not generated from general_suffix.txt');
  const builtFull = fs.readFileSync(path.join(temp, 'dist/delluna-full.js'), 'utf8');
  assert(!builtFull.includes('force-cache'), 'Built dist/delluna-full.js still contains force-cache');
  assert(/isFinite\(parts\[0\]\)/.test(builtFull), 'Built dist/delluna-full.js is missing the parseSvg viewBox-origin fix');
  assert(builtFull.includes('translate('), 'Built dist/delluna-full.js is missing the translate wrapper');
  assert(builtFull.includes('var ALIASES = {};'), 'Built full bundle lost its ALIASES declaration');

  r = run(temp, 'validate.js');
  assert(r.status === 0, `Validation failed:\n${out(r)}`);

  // ------------------------------------------------------------------ pointers + style fallback
  write(temp, 'pointers.jsonl',
    JSON.stringify({ target: 'elephant', sources: ['dog', 'gear', 'lion'] }) + '\n' + JSON.stringify({ target: 'alien', sources: ['ufo-bold'] }) + '\n');
  r = run(temp, 'organise.js');
  assert(r.status === 0, `Organise (pointers) failed:\n${out(r)}`);
  r = run(temp, 'build.js');
  assert(r.status === 0, `Build (pointers) failed:\n${out(r)}`);
  const shardD = json(temp, 'registry/shards/d.json');
  assert(shardD.aliases && shardD.aliases.dog === 'elephant', 'Pointer alias was not written to its shard');
  assert(fs.existsSync(path.join(temp, 'dist/esm/dog.mjs')) && /elephant\.mjs/.test(fs.readFileSync(path.join(temp, 'dist/esm/dog.mjs'), 'utf8')), 'Pointer ESM stub was not generated');
  assert(json(temp, 'registry/pointers.json').pointers.lion === 'elephant', 'registry/pointers.json is wrong');

  // Accumulating pointers: re-pointing the target keeps every source.
  // elephant is deleted in this scenario, so it is no longer a real icon
  const names = new Set(index.icons.map(x => x.name).filter(n => n !== 'elephant'));
  const cfg = fam.loadConfig(temp);
  const ptr = fam.parsePointers(fs.readFileSync(path.join(temp, 'pointers.jsonl'), 'utf8'));
  ptr.set('elephant', 'alien');
  const collapsed = fam.normalizePointers(ptr, n => names.has(n)).map;
  assert(collapsed.get('dog') === 'alien' && collapsed.get('lion') === 'alien' && collapsed.get('elephant') === 'alien', 'Pointers did not accumulate/collapse');
  let threw = false;
  try { fam.parsePointers(JSON.stringify({ target: 'a', sources: ['x'] }) + '\n' + JSON.stringify({ target: 'b', sources: ['x'] })); } catch { threw = true; }
  assert(threw, 'A source with two targets was accepted');

  // Same cases through every implementation: node lib, built full bundle, built async runtime.
  const files = new Set(index.icons.map(x => x.name));
  const nodeCtx = { cfg, hasFile: n => files.has(n), pointers: fam.parsePointers(fs.readFileSync(path.join(temp, 'pointers.jsonl'), 'utf8')) };
  const cases = ['alien', 'alien-thin', 'alien-duotone', 'cat-fill', 'cat-bold', 'mist', 'mist-thin', 'umbrella-fill', 'dog', 'dog-bold', 'gear-thin', 'ufo-bold', 'nope', 'nope-bold'];
  const expected = Object.fromEntries(cases.map(c => [c, fam.resolveName(c, nodeCtx)]));
  assert(expected['alien-thin'] === 'alien' && expected['alien-duotone'] === 'alien-fill', `Fallback order is wrong: ${JSON.stringify(expected)}`);
  assert(expected.mist === 'mist-fill' && expected['cat-fill'] === 'cat' && expected.dog === 'elephant' && expected['gear-thin'] === 'elephant' && expected['ufo-bold'] === 'alien-bold' && expected.nope === null, `Resolution is wrong: ${JSON.stringify(expected)}`);

  const builtFull2 = fs.readFileSync(path.join(temp, 'dist/delluna-full.js'), 'utf8');
  const builtRuntime2 = fs.readFileSync(path.join(temp, 'dist/delluna.js'), 'utf8');
  const fullCtx = sandbox();
  vm.runInContext(builtFull2, fullCtx);
  for (const c of cases) {
    const has = fullCtx.window.IC ? (c in fullCtx.window.IC) : false;
    assert(has === (expected[c] !== null), `Full bundle disagrees for ${c}`);
  }

  const shardFiles = Object.fromEntries(fs.readdirSync(path.join(temp, 'registry/shards')).map(f => [f.replace(/\.json$/, ''), json(temp, 'registry/shards/' + f)]));
  const asyncCtx = sandbox({
    fetch: async url => {
      const m = String(url).match(/registry\/shards\/([^/]+)\.json/);
      if (m && shardFiles[decodeURIComponent(m[1])]) return { ok: true, json: async () => shardFiles[decodeURIComponent(m[1])] };
      return { ok: false, status: 404 };
    }
  });
  vm.runInContext(builtRuntime2, asyncCtx);
  asyncCtx.window.Delluna.configure({ baseUrl: 'https://example.test/pkg' });
  for (const c of cases) {
    const item = await asyncCtx.window.Delluna.resolveItem(c);
    assert((item ? item.path.split('/').pop().replace(/\.svg$/, '') : null) === expected[c], `Async runtime disagrees for ${c}: ${item && item.path} vs ${expected[c]}`);
  }

  // ------------------------------------------------------------------ safety
  write(temp, 'src/icons/weather/umbrella.svg', svg('M0 0'));
  r = run(temp, 'organise.js');
  assert(r.status !== 0 && /Duplicate icon name/.test(out(r)), 'Duplicate public basenames were accepted by organise');
  fs.rmSync(path.join(temp, 'src/icons/weather'), { recursive: true });
  write(temp, 'src/icons/bad/bad.svg', '<svg onload="alert(1)" viewBox="0 0 24 24"><path d="M0 0"/></svg>\n');
  r = run(temp, 'organise.js');
  r = run(temp, 'build.js');
  assert(r.status !== 0 && /Invalid or unsafe SVG/.test(out(r)), 'Unsafe SVG was accepted');

  // Runtime source checks (source files, not the temp copy).
  const runtimeSource = fs.readFileSync(path.join(root, 'runtime/delluna.js'), 'utf8');
  assert(!runtimeSource.includes("styles:['single'"), 'Runtime still exposes style registry metadata');
  assert(!runtimeSource.includes('applyStyle('), 'Runtime still applies removed style transformations');
  assert(runtimeSource.includes('async function registry()'), 'Runtime registry() API is missing');
  assert(/new URL\(RUNTIME_SCRIPT\.src\)/.test(runtimeSource), 'Runtime does not derive its base from the script URL');
  assert(runtimeSource.includes('/dist/icons/'), 'Runtime does not map registry paths to /dist/icons');
  assert(!runtimeSource.includes('if(Delluna.baseUrl)'), 'Runtime getBase still references Delluna before initialization');
  assert(runtimeSource.includes('registry/shards/'), 'Runtime registry shard path is missing');

  // ------------------------------------------------------------------ text: main-text / badge-text / >_esc
  {
    const makeEl = attrs => {
      const a = { ...attrs };
      return { style: {}, _a: a, innerHTML: '', children: [], isConnected: true,
        getAttribute: k => (k in a ? a[k] : null), hasAttribute: k => k in a, setAttribute: (k, v) => { a[k] = String(v); }, removeAttribute: k => { delete a[k]; },
        querySelector: () => null, appendChild(n) { this.children.push(n); }, dispatchEvent() {}, remove() { const i = tags.indexOf(this); if (i >= 0) tags.splice(i, 1); } };
    };
    let els = [];
    const win = {};
    const canvas = { getContext: () => ({ measureText: s => ({ actualBoundingBoxLeft: s.length * 30, actualBoundingBoxRight: s.length * 30, actualBoundingBoxAscent: 70, actualBoundingBoxDescent: /[gpqyj]/.test(s) ? 25 : 0 }) }) };
    const tags = [];
    const doc = { currentScript: null, head: { appendChild: n => tags.push(n) }, documentElement: { appendChild: n => tags.push(n) }, getElementById: id => tags.find(t => t.id === id) || null,
      createElement: t => (t === 'canvas' ? canvas : makeEl({})), querySelectorAll: () => els, addEventListener() {}, fonts: { load: async () => [], [Symbol.iterator]: function* () {} } };
    const icon = '<svg viewBox="0 0 24 24"><path d="M1 1h2"/></svg>';
    const ctx = vm.createContext({ window: win, document: doc, customElements: { get: () => undefined, define() {} }, MutationObserver: class { observe() {} }, HTMLElement: class {}, CustomEvent: class {},
      console: { ...console, error() {} }, URL, Promise, Map, Set, JSON, Object, Array, String, Number, Math,
      fetch: async u => (/shards/.test(String(u)) ? { ok: true, json: async () => ({ icons: { folder: { file: 'folder.svg' }, star: { file: 'star.svg' } }, aliases: {} }) } : { ok: true, text: async () => icon }) });
    vm.runInContext(fs.readFileSync(path.join(root, 'runtime/delluna.js'), 'utf8'), ctx);
    const D = win.Delluna;
    D.configure({ baseUrl: 'https://example.test/pkg' });

    assert(D.unescapeText('10>_escmp') === '10\nmp' && D.unescapeText('a>_esc>_escb') === 'a\n\nb' && D.unescapeText('plain') === 'plain', '>_esc is not turned into a line break');
    const one = await D.renderText('10mp'), two = await D.renderText('10>_escmp');
    assert((one.match(/<text /g) || []).length === 1 && (two.match(/<text /g) || []).length === 2, 'Text lines are wrong');
    assert(/font-family="classy[^"]*"/.test(one) && /text-anchor="middle"/.test(one), 'Text is not drawn in classy');
    assert(await D.renderText('  ') === null && await D.renderText('>_esc') === null, 'Blank text must draw nothing');
    assert(/a&lt;b&amp;&quot;c&quot;/.test(await D.renderText('a<b&"c"')), 'Text is not XML-escaped');
    assert((await D.renderText('1>_esc2>_esc3>_esc4>_esc5>_esc6>_esc7')).match(/<text /g).length === 6, 'More than 6 lines were drawn');
    assert(tags.some(t => t.id === 'delluna-text-font' && /classy/.test(t.textContent)), 'The classy font was not declared');
    D.configure({ fontUrl: 'https://fonts.test/own.woff2' });
    await D.renderText('x');
    assert(tags.some(t => t.id === 'delluna-text-font' && /fonts\.test\/own\.woff2/.test(t.textContent)), 'fontUrl was not used for the classy font');

    const paintOf = async attrs => { const el = makeEl(attrs); els = [el]; D.configure({}); await new Promise(r => setTimeout(r, 20)); return el; };
    const kind = h => (/<text/.test(h) ? 'text' : /<path/.test(h) ? 'icon' : 'none');
    const combos = [
      [{ name: 'folder', badge: 'star' }, 'icon', 'icon'],
      [{ name: 'folder', 'badge-text': '10>_escmp' }, 'icon', 'text'],
      [{ 'main-text': 'AB', badge: 'star' }, 'text', 'icon'],
      [{ 'main-text': 'A>_escB', 'badge-text': 'x' }, 'text', 'text'],
      [{ name: 'folder', badge: 'star', 'badge-text': 'hi' }, 'icon', 'text'],   // badge-text wins over badge
      [{ name: 'folder', 'main-text': 'hi' }, 'text', 'none'],                    // main-text wins over name
      [{ name: 'folder', 'main-text': ' >_esc ' }, 'icon', 'none'],               // blank text falls back to name
      [{ 'main-text': ' ' }, 'none', 'none']
    ];
    for (const [attrs, main, badge] of combos) {
      const el = await paintOf(attrs);
      const b = el.children[0];
      assert(kind(el.innerHTML) === main && (b ? kind(b.innerHTML) : 'none') === badge, `Combo ${JSON.stringify(attrs)} drew main=${kind(el.innerHTML)} badge=${b ? kind(b.innerHTML) : 'none'}, wanted ${main}/${badge}`);
    }
    const lined = await paintOf({ name: 'folder', 'badge-text': '10>_escmp' });
    assert((lined.children[0].innerHTML.match(/<text /g) || []).length === 2, 'badge-text did not break the line at >_esc');
    const src = fs.readFileSync(path.join(root, 'runtime/delluna.js'), 'utf8');
    for (const a of ["'main-text'", "'badge-text'"]) assert(src.includes(a), `${a} is not an observed attribute`);
  }

  // ------------------------------------------------------------------ colour: every icon follows currentColor
  {
    const { paint, needsPaint } = require('./lib/paint');
    const noMask = t => t.replace(/<mask\b[\s\S]*?<\/mask>/gi, '');
    const blackLeft = t => /\b(?:fill|stroke)\s*[=:]\s*["']?\s*(?:#000000|#000|black|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\))/i.test(noMask(t));

    // lib/paint.js
    assert(/^<svg fill="currentColor"/.test(paint('<svg viewBox="0 0 24 24"><path d="M1 1"/></svg>')), 'A root with no fill was not given currentColor');
    const blackG = paint('<svg viewBox="0 0 24 24" fill="none"><g fill="#000000" stroke="black" style="fill:#000;stroke: rgb(0, 0, 0)"><path d="M1 1"/></g></svg>');
    assert(!blackLeft(blackG) && (blackG.match(/currentColor/g) || []).length === 4 && /<svg viewBox="0 0 24 24" fill="none">/.test(blackG), `Hard-coded black was not repainted: ${blackG}`);
    const keep = '<svg fill="none" viewBox="0 0 24 24"><path data-fill="#000" fill-opacity="0" stroke="#7c818a" d="M1 1"/></svg>';
    assert(paint(keep) === keep, 'Non-black paint, data-* attributes or fill-opacity were touched');
    const masked = paint('<svg viewBox="0 0 24 24"><mask id="m"><rect fill="#fff" width="24" height="24"/><path fill="#000" d="M1 1"/></mask><path mask="url(#m)" d="M2 2"/></svg>');
    assert(/<mask fill="#000" id="m"><rect fill="#fff"[^>]*\/><path fill="#000" d="M1 1"\/><\/mask>/.test(masked) && /^<svg fill="currentColor"/.test(masked), `Mask contents were changed: ${masked}`);
    assert(paint(masked) === masked && !needsPaint(masked) && needsPaint('<svg><path d="M1 1"/></svg>'), 'paint() is not idempotent');

    // both runtimes repaint on their own (no delluna.css, no build step)
    const rawBlot = '<svg viewBox="0 0 24 24"><g fill="#000"><path d="M1 1h2"/></g><mask id="m"><rect width="24" height="24" fill="#fff"/><path d="M2 2h2" fill="#000"/></mask></svg>';
    const shard = { ok: true, json: async () => ({ icons: { blot: { file: 'blot.svg' } }, aliases: {} }) };
    const rt = sandbox({ fetch: async u => (/shards/.test(String(u)) ? shard : { ok: true, text: async () => rawBlot }) });
    vm.runInContext(fs.readFileSync(path.join(root, 'runtime/delluna.js'), 'utf8'), rt);
    rt.window.Delluna.configure({ baseUrl: 'https://example.test/pkg' });
    const viaAsync = await rt.window.Delluna.render('blot');
    assert(!blackLeft(viaAsync) && (viaAsync.match(/<svg[^>]*fill="currentColor"/g) || []).length === 1 && (viaAsync.match(/<svg\b[^>]*fill=/g) || []).length === 1, `Async runtime left black paint or doubled the root fill: ${viaAsync}`);
    assert(/<mask fill="#000"[^>]*><rect[^>]*fill="#fff"[^>]*\/><path[^>]*fill="#000"[^>]*\/><\/mask>/.test(viaAsync), `Async runtime changed mask contents: ${viaAsync}`);

    const css = fs.readFileSync(path.join(root, 'runtime/delluna.css'), 'utf8');
    assert(css.includes(':not(mask):not(mask *)'), 'delluna.css must not recolour <mask> contents');

    // build: dist icons and the full bundle ship painted, src stays as it came, validate gates dist
    const t2 = newTree();
    try {
      write(t2, 'src/icons/blot.svg', rawBlot + '\n');
      write(t2, 'src/icons/plain.svg', '<svg viewBox="0 0 24 24"><path d="M3 3h2"/></svg>\n');
      r = run(t2, 'organise.js');
      assert(r.status === 0, `Organise (colour) failed:\n${out(r)}`);
      r = run(t2, 'build.js');
      assert(r.status === 0, `Build (colour) failed:\n${out(r)}`);
      const srcBlot = fs.readFileSync(path.join(t2, 'src/icons/blot/blot.svg'), 'utf8');
      assert(srcBlot.includes('fill="#000"') && !/fill="currentColor"/.test(srcBlot.replace(/<mask[\s\S]*<\/mask>/, '')), 'The build must not modify src/icons');
      const distBlot = fs.readFileSync(path.join(t2, 'dist/icons/blot/blot.svg'), 'utf8');
      const distPlain = fs.readFileSync(path.join(t2, 'dist/icons/plain/plain.svg'), 'utf8');
      assert(!blackLeft(distBlot) && /<svg[^>]*fill="currentColor"/.test(distBlot) && !needsPaint(distBlot), `dist icon is not painted: ${distBlot}`);
      assert(/<svg[^>]*fill="currentColor"/.test(distPlain), `dist icon without a fill is not painted: ${distPlain}`);
      r = run(t2, 'validate.js');
      assert(r.status === 0, `Validate (colour) failed:\n${out(r)}`);

      const fullCtx2 = sandbox();
      vm.runInContext(fs.readFileSync(path.join(t2, 'dist/delluna-full.js'), 'utf8'), fullCtx2);
      const viaFull = fullCtx2.window.IC.blot;
      assert(!blackLeft(viaFull) && (viaFull.match(/<svg\b[^>]*fill=/g) || []).length === 1 && /<mask[^>]*><rect[^>]*fill="#fff"[^>]*\/><path[^>]*fill="#000"[^>]*\/><\/mask>/.test(viaFull), `Full bundle left black paint: ${viaFull}`);

      // the gate: an unpainted icon in dist must fail validation
      fs.writeFileSync(path.join(t2, 'dist/icons/plain/plain.svg'), '<svg viewBox="0 0 24 24"><path d="M3 3h2"/></svg>\n');
      r = run(t2, 'validate.js');
      assert(r.status !== 0 && /Unpainted icon in dist/.test(out(r)), `Validate accepted an unpainted dist icon:\n${out(r)}`);

      // the runtime guard: a runtime without the colour fix must fail the build
      fs.writeFileSync(path.join(t2, 'runtime/delluna.js'), fs.readFileSync(path.join(t2, 'runtime/delluna.js'), 'utf8').replaceAll('delluna-paint:v1', 'removed'));
      r = run(t2, 'build.js');
      assert(r.status !== 0 && /delluna-paint:v1/.test(out(r)), `Build accepted a runtime without the colour fix:\n${out(r)}`);
    } finally {
      fs.rmSync(t2, { recursive: true, force: true });
    }
  }

  const figma = fs.readFileSync(path.join(root, 'figma-plugin/code.js'), 'utf8');
  const figmaUi = fs.readFileSync(path.join(root, 'figma-plugin/ui.html'), 'utf8');
  assert(!figma.includes('styles/'), 'Figma plugin still depends on style distributions');
  assert(!figmaUi.includes('id="style"'), 'Figma UI still exposes removed styles');
  assert(figmaUi.includes('/registry/index.json'), 'Figma UI does not use the generated compact index');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}

console.log('Delluna V10 tests passed: organise (family folders, merged metadata, exceptions, nested folders, idempotency), source-first metadata, filename-only public names, family/pointer registry, ESM stubs, style fallback + pointer resolution across node/full/async runtimes, SVG safety, duplicate-name protection, runtime cache normalization, parseSvg viewBox-origin handling for Material Symbols, colour (hard-coded black and unpainted icons repainted to currentColor in both runtimes and in the build, masks preserved, dist gate, runtime guard), and main-text / badge-text (>_esc line breaks, precedence, all four icon/text combos).');
}

main().catch(error => { console.error(error); process.exit(1); });
