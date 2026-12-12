# Third-Party Notices

Delluna's own code is MIT licensed (see `LICENSE`). The icon artwork bundled in
`src/icons/` is **not** all Delluna's own work. Most of it comes from the open-source
icon sets below. Each set stays under its original license and copyright; Delluna's MIT
license does not replace or relicense it. Full license texts are in `licenses/`.

Attribution is given here once for the whole package. You do not need to credit
individual icons in an application's UI, but you must keep these notices and the
license texts when you redistribute the icon files (for example when you copy `dist/` or
`src/` into your own project or package).

## Google Material Symbols

- Copyright Google LLC
- License: Apache License 2.0 (`licenses/Material-Symbols-Apache-2.0.txt`)
- Source: https://github.com/google/material-design-icons
- Requirements: keep the license and copyright notices; state changes made to files (see
  "Modifications" below). Apache 2.0 grants no trademark rights.

## Phosphor Icons

- Copyright (c) Phosphor Icons
- License: MIT (`licenses/Phosphor-MIT.txt`)
- Source: https://github.com/phosphor-icons/core
- Requirements: keep the copyright and permission notice in all copies or substantial
  portions. Covers the bold, duotone, fill, light, thin and regular weights.

## Lucide

- Copyright (c) Lucide Contributors; portions Copyright (c) Cole Bemis (Feather)
- License: ISC (`licenses/Lucide-ISC.txt`), which also contains the Feather MIT notice
- Source: https://github.com/lucide-icons/lucide
- Requirements: keep the copyright and permission notice in all copies. Some Lucide icons
  are derived from Feather Icons (https://github.com/feathericons/feather, MIT, Copyright
  (c) Cole Bemis).

## Where each set appears

The repository does not store a per-icon source field. As a guide, the source can be told
apart by the SVG `viewBox`, counted over the current `src/icons` (16,919 files):

| viewBox | Source | Files |
| --- | --- | --- |
| `0 0 256 256` | Phosphor Icons | 8,814 |
| `0 -960 960 960` | Google Material Symbols | 6,179 |
| `0 0 24 24` | Lucide | 1,912 |
| anything else | Delluna's own icons, brand logos and unclassified files | 14 |

This is a heuristic, not a legal record. Any icon you cannot trace to one of these three
sets should be treated as having unknown provenance until you confirm it.

## Brand logos and trademarks

Some icons depict third-party brands (for example AI products, `spotify-logo`, social
networks). Those logos are trademarks of their owners and are not covered by the licenses
above, which cover the icon sets' own artwork only. Use them only as the brand's guidelines
allow (for example to refer to the product), and remove any you do not have the right to
distribute.

## Modifications

Delluna processes the SVG files it redistributes. They may have been renamed, regrouped into
family folders, given a `data-delluna-id` attribute, or had whitespace and metadata
normalised. At display time the Delluna runtime can additionally restyle icons (variants,
motion, weight). These changes were made by Delluna and not by the original authors, who do
not endorse Delluna.

## Delluna's own work

The MIT license in `LICENSE` covers Delluna's runtime, tooling, registry, admin portal,
studio, Figma plugin, and any icon artwork that Delluna created itself.

*This file is a good-faith summary, not legal advice.*
