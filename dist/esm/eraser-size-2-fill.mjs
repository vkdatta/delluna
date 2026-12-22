export const name="eraser-size-2-fill";
export const id="dl_21d299a180edf2276cc9";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-2/eraser-size-2-fill.svg?v=afb0405d3c65db0fdcbe68181ec179d4f4d8a0c24869ce31b7f55384d5aacc18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
