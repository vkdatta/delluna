export const name="globe_location_pin-fill";
export const id="dl_5d8e5d04acc97b70cf11";
export const url=new URL("../icons/maps-places/globes-world/globe_location_pin/globe_location_pin-fill.svg?v=0028ea05e306f2234f173d3fff97b4229690280b070c58b50ed1ae49ada09ff3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
