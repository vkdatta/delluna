export const name="lighthouse-fill";
export const id="dl_9a5074ec8c5841c98e42";
export const url=new URL("../icons/maps-places/buildings/lighthouse/lighthouse-fill.svg?v=8bd0acda1e530a8b2dcf248f1a01f8a7bddb3e111de1ce34b11d0bd70ac51d53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
