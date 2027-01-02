#!/usr/bin/env node
/*
 * Optional maintenance tool. The build already paints every icon it ships (see tooling/lib/paint.js), so this is
 * only for rewriting src/icons in place if you want the source files themselves to be painted.
 *   node tooling/paint.js          fix src/icons in place (safe to run again and again)
 *   node tooling/paint.js --check  change nothing, exit 1 if any source icon would change
 */
const fs = require('fs');
const path = require('path');
const { paint } = require('./lib/paint');

const dir = path.join(__dirname, '..', 'src', 'icons');
const check = process.argv.includes('--check');
let total = 0;
const changed = [];
(function walk(folder) {
  for (const e of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, e.name);
    if (e.isDirectory()) { walk(file); continue; }
    if (!file.endsWith('.svg')) continue;
    total++;
    const before = fs.readFileSync(file, 'utf8');
    const after = paint(before);
    if (after === before) continue;
    changed.push(file);
    if (!check) fs.writeFileSync(file, after);
  }
})(dir);

console.log(`[paint] ${total} icons, ${changed.length} ${check ? 'would change' : 'fixed'}`);
if (check && changed.length) { changed.slice(0, 10).forEach(f => console.log('  ' + path.relative(dir, f))); process.exit(1); }
