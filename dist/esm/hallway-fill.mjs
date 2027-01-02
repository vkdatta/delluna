export const name="hallway-fill";
export const id="dl_bd2b16214e24e84eb22e";
export const url=new URL("../icons/maps-places/buildings/hallway/hallway-fill.svg?v=be272759f127725ec13883b78fa86877e36ad5284c557e6c0978d7edda7afbbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
