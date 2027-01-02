'use strict';
/*
 * The one definition of "an icon that follows the text colour".
 *
 * SVG paints black when nothing says otherwise, and a hard-coded #000 / black ignores CSS `color`. An icon is
 * "painted" when every shape inherits from currentColor:
 *   - hard-coded black fill / stroke (attribute or style) becomes currentColor
 *   - a root <svg> with no fill of its own gets fill="currentColor"
 *   - <mask> contents are left alone: black and white there mean "hide" and "show", not a colour
 *
 * Used by build.js (writes painted icons to dist/ and into the full bundle) and validate.js (refuses unpainted
 * icons). runtime/delluna.js and runtime/delluna-full.js carry a copy of the same logic (marker delluna-paint:v1)
 * because the browser cannot require this file; test.js checks that all three agree.
 */
const BLACK = /(^|[^\w-])(fill|stroke)(\s*=\s*["']\s*|\s*:\s*)(?:#000000|#000|black|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\))(?=\s*["';}])/gi;

function paint(svg) {
  const masks = [];
  let out = String(svg).replace(/<mask\b[\s\S]*?<\/mask>/gi, m => `\u0000${masks.push(m) - 1}\u0000`);
  out = out.replace(BLACK, '$1$2$3currentColor');
  const addRootFill = /<svg\b(?![^>]*\sfill\s*=)[^>]*>/i.test(out);
  if (addRootFill) out = out.replace(/<svg\b/i, '<svg fill="currentColor"');
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => {
    const mask = masks[i];
    // keep a mask's default (black) from inheriting the new root fill
    return addRootFill && !/^<mask\b[^>]*\sfill\s*=/i.test(mask) ? mask.replace(/^<mask\b/i, '<mask fill="#000"') : mask;
  });
}

const needsPaint = svg => paint(svg) !== String(svg);

module.exports = { paint, needsPaint, BLACK };
