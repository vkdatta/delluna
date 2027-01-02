export const name="floor-lamp-fill";
export const id="dl_a2fd4f833f37d777c82b";
export const url=new URL("../icons/maps-places/buildings/floor-lamp/floor-lamp-fill.svg?v=1cc9501f3729826cc6b30a81afc41b9eda03a616a9f47ed973e65a360b560774",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
