export const name="auto-awesome-mosaic";
export const id="dl_3978bfd40ac3d34d5c27";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-mosaic/auto-awesome-mosaic.svg?v=29765d2fdbf161c18f1ee514fc23c761645983dab9917d3f2361047ec448fd08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
