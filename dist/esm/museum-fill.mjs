export const name="museum-fill";
export const id="dl_6b955e35da0d487c63a7";
export const url=new URL("../icons/maps-places/buildings/museum/museum-fill.svg?v=25563307148cf66d96b0475eb1cbca86d893a3ebc3fae41ae15950dc898e0a47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
