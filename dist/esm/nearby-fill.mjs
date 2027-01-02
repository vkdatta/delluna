export const name="nearby-fill";
export const id="dl_b28702e27b15fec49c6c";
export const url=new URL("../icons/maps-places/locations-pins/nearby/nearby-fill.svg?v=e060231d5c371440e8fc2e7f3236fc3ddd763c28708c545bb39d944d4cebef59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
