export const name="store-fill";
export const id="dl_c88fb11ed9d64db3c1ee";
export const url=new URL("../icons/maps-places/buildings/store/store-fill.svg?v=760af6d75a98baf455b23a6729b0f5ec591fcc7d962cfdf6ee2a592d29d5cf82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
