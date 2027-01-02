export const name="tenancy";
export const id="dl_fd88ac684f96f5d8363e";
export const url=new URL("../icons/maps-places/buildings/tenancy/tenancy.svg?v=9d5e9d6a7f4847898e313eb6627badbe8ab977f4b81bf84c215022f7f9d7e9ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
