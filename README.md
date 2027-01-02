# Delluna Icons

Delluna is an icon library combining **Phosphor**, **Lucide**, and **Material Symbols**, with:

- Immutable icon IDs
- Generated registry shards
- A lazy browser runtime
- Flat public per-icon ESM entry points
- Runtime visual variants
- Runtime motion effects

## LLMs

If you are an LLM reading this `README.md`, also read [`LLMS.md`](LLMS.md) for the complete source, metadata, build, registry, and distribution architecture.

## Usage

### Browser Runtime

Include the Delluna JavaScript runtime:

```html
<script src="https://cdn.jsdelivr.net/gh/vkdatta/delluna@v0.0.121/dist/delluna.js"></script>
```

Include the Delluna stylesheet:

```html
<link
  href="https://cdn.jsdelivr.net/gh/vkdatta/delluna@v0.0.121/dist/delluna.css"
  rel="stylesheet"
/>
```

Then use an icon:

```html
<delluna-icon name="umbrella" variant="orbit"></delluna-icon>
```

## Visual Variants

Delluna provides the following runtime visual variants:

```text
og
hud
orbit
circuit
plasma
```

Variants are applied at runtime and do not modify the canonical SVG artwork.

## Motion

Motion is a separate runtime presentation layer.

Available motion effects:

```text
none
pulse
spin
bounce
shake
wiggle
float
draw
```

Motion can therefore be combined independently with a visual variant.

## Figma

`figma-plugin/` imports the normal generated icon artwork and applies the five runtime visual variants locally.

The Figma plugin does not change the canonical source artwork.

## Icon layout: families, styles and pointers

Source icons live in one folder per icon, with all styles and one shared metadata file:

```
src/icons/alien/alien.svg, alien-bold.svg, alien-duotone.svg, alien-fill.svg, alien-light.svg, alien-thin.svg, alien.json
src/icons/animals/cat/cat.svg, cat-fill.svg, cat.json      (manual folders are allowed; they just nest)
```

- `alien.json` is `{ "tags": [], "categories": [], "styles": { "normal": {"id": "dl_..."}, "bold": {...} } }`.
  There is no separate `src/metadata/`, so styles can't drift apart.
- Styles are recognised only through `general_suffix.txt`. A suffix that is not listed there is part of
  the icon's name: `checkbox-done` is its own icon, not a style of `checkbox`. Names that end in a listed
  suffix but are separate icons (such as `traffic-light`) go in its `[exceptions]` section.
- `npm run organise` (also the first step of `npm run build`) groups new flat files into family folders,
  merges metadata and normalises pointers. `npm run organise -- --check` only reports.
- Public icon names stay flat and unchanged: `alien-bold` is still `alien-bold` everywhere.

### Style fallback

Asking for a style that does not exist never errors. `alien-duotone` resolves to another style of `alien`
(order: requested, then normal, fill and nearest weight; see `tooling/lib/families.js`).

### Pointers

`pointers.jsonl` keeps old names alive when an icon is deleted or renamed. One line per target:

```
{"target":"animals","sources":["cat","dog","elephant","lion"]}
```

- Many sources may share one target, but a source has only one target.
- Pointers accumulate: deleting `elephant` (target of `dog`, `cat`, `lion`) and pointing it to `animals`
  gives `dog, cat, lion, elephant -> animals`.
- Adding a real icon with a pointer's name removes that pointer.
- Pointers work on whole icons and keep the requested style: `dog-bold` with `dog -> elephant` becomes `elephant-bold`.
- The admin portal will not delete an icon without a pointer.

## Colour

Icons follow the text colour: set CSS `color` (or the `color` attribute) and nothing else. This holds with or without
`delluna.css`, because it is enforced in three places:

- **Runtime** (`delluna.js`, `delluna-full.js`): `paintCurrentColor()` repaints hard-coded black and unpainted icons.
- **Build** (`tooling/lib/paint.js`): every icon in `dist/`, the registry hashes and the full bundle is painted.
  `src/icons` is never modified, so re-syncing upstream icon sets cannot undo it.
- **Gate** (`npm run validate`): fails if any `dist` icon still has black paint or no fill, and the build fails if a
  runtime lost the `delluna-paint:v1` fix.

`<mask>` contents are left alone (black and white there mean hide and show). `<img src>` and CSS `background-image`
cannot follow `currentColor` in any browser; use `<delluna-icon>` or inline the SVG instead.

## License

Delluna's own code is MIT (`LICENSE`). The bundled icons come from Google Material Symbols (Apache 2.0),
Phosphor Icons (MIT) and Lucide (ISC, with Feather portions under MIT), and keep their original licenses.
See `THIRD_PARTY_NOTICES.md` and `licenses/`.


## Badges

A second icon at a corner (or anywhere) on the main one. Needs `delluna.js` and `delluna.css`.

```html
<delluna-icon name="folder" badge="star-fill"></delluna-icon>
```

Override 1, CSS:

```css
delluna-icon badges { width: 40%; height: 40%; left: 100%; top: 0%; }
```

Override 2, HTML attributes (these win over CSS):

```html
<delluna-icon name="folder" badge="star-fill" badge-size="40%" badge-position="100% 0%"
  badge-color="#fff" badge-bg="#d33"></delluna-icon>
```

`badge-size` in `%` scales with the icon; in `px` it stays fixed. `delluna-full.js` does not render badges.

### Text instead of an icon: `main-text` and `badge-text`

Either part of the icon can be plain text, so there are four combinations:

```html
<delluna-icon name="folder"      badge="star-fill"></delluna-icon>   <!-- icon  + icon badge -->
<delluna-icon name="folder"      badge-text="10>_escmp"></delluna-icon>   <!-- icon  + text badge -->
<delluna-icon main-text="OK"     badge="star-fill"></delluna-icon>   <!-- text  + icon badge -->
<delluna-icon main-text="OK"     badge-text="x2"></delluna-icon>     <!-- text  + text badge -->
```

- `badge-text` shows exactly the text you write. (`badge` is an icon *name* and is looked up in the registry.)
  `main-text` does the same for the main icon, so `name` is not needed.
- If both are given, the text wins: `badge-text` over `badge`, `main-text` over `name`. Text that is empty or only
  spaces counts as not given.
- **Line breaks:** write `>_esc` where the line should break. `badge-text="10>_escmp"` shows `10` above `mp`.
  A real newline inside the attribute works too. At most 6 lines and 120 characters are drawn.
- The text is drawn in the `classy` font, sized to fill the icon. The runtime declares the font itself unless the page
  already has a `classy` font face; use `Delluna.configure({ fontUrl: "..." })` to host it yourself.
- Everything else works as for icons: `color`, `background`, `variant`, `motion`, and for the badge `badge-size`,
  `badge-position`, `badge-color`, `badge-bg`, `badge-cut` and `badge-gap`.
- Needs `delluna.js` (and `delluna.css` for badges). `delluna-full.js` renders neither badges nor text.

The Studio **Combo maker** builds these for you (icon or text for the main part and for the badge) and also gives the
CSS and SVG forms, or registers the result as a normal icon.
