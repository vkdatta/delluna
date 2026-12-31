export const name="glyphs-fill";
export const id="dl_dfc479b3f81beeb6b6c2";
export const url=new URL("../icons/text-editing/headings-fonts/glyphs/glyphs-fill.svg?v=07fde9d0d96fa96484675255873b2f2d34198ecf08818e905e7fe9724f96b602",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
