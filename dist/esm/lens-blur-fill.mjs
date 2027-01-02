export const name="lens-blur-fill";
export const id="dl_ba22a2cffc542cccb431";
export const url=new URL("../icons/media/image-editing/lens-blur/lens-blur-fill.svg?v=cd84de87c35a7cd24f99213306e25b1b0d2c66e8818c0ba34d594580c4f08666",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
