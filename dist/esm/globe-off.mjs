export const name="globe-off";
export const id="dl_5c54e6568ea8446e8193";
export const url=new URL("../icons/maps-places/globes-world/globe-off/globe-off.svg?v=d77500de2a2c32e06e5a477ebd43cf46f9427ef9f00dd11380ca0c08fdf06be4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
